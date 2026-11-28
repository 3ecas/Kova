// A tiny Mustache-style template engine (no dependencies).
//
//   {{name}}           text, HTML-escaped        {{page.title}}  dotted paths work
//   {{{name}}}         raw HTML (trusted content only)
//   {{#name}}…{{/name}} repeat for each item of an array, or show once if truthy
//   {{^name}}…{{/name}} show if falsy / empty array
//   {{> partial}}      include src/partials/partial.html (same data)
//   {{.}}              the current item inside a loop
//   {{! comment }}     ignored

const TAG = /\{\{\{\s*([\w.]+)\s*\}\}\}|\{\{([#^/>!]?)\s*([^}]*?)\s*\}\}/g;

export const escapeHtml = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function parse(source, name) {
  const root = { children: [] };
  const stack = [root];
  let last = 0, m;
  TAG.lastIndex = 0;
  while ((m = TAG.exec(source))) {
    const parent = stack[stack.length - 1];
    if (m.index > last) parent.children.push({ type: "text", value: source.slice(last, m.index) });
    last = TAG.lastIndex;
    if (m[1]) { parent.children.push({ type: "raw", key: m[1] }); continue; }
    const [sigil, key] = [m[2], m[3]];
    if (sigil === "!") continue;
    if (sigil === ">") parent.children.push({ type: "partial", key });
    else if (sigil === "#" || sigil === "^") {
      const node = { type: sigil === "#" ? "section" : "inverted", key, children: [] };
      parent.children.push(node);
      stack.push(node);
    } else if (sigil === "/") {
      const open = stack.pop();
      if (!open.key || open.key !== key) throw new Error(`${name}: {{/${key}}} closes {{#${open.key}}}`);
    } else parent.children.push({ type: "var", key });
  }
  if (stack.length > 1) throw new Error(`${name}: {{#${stack[stack.length - 1].key}}} is never closed`);
  if (last < source.length) root.children.push({ type: "text", value: source.slice(last) });
  return root.children;
}

function lookup(contexts, key) {
  if (key === ".") return contexts[contexts.length - 1];
  const [head, ...rest] = key.split(".");
  for (let i = contexts.length - 1; i >= 0; i--) {
    const ctx = contexts[i];
    if (ctx != null && typeof ctx === "object" && head in ctx) return rest.reduce((v, k) => (v == null ? v : v[k]), ctx[head]);
  }
  return undefined;
}

const isEmpty = v => v == null || v === false || v === "" || (Array.isArray(v) && v.length === 0);

/** partials: { name: templateSource } */
export function createRenderer(partials = {}) {
  const cache = new Map();
  const compile = (source, name) => {
    if (!cache.has(source)) cache.set(source, parse(source, name));
    return cache.get(source);
  };

  function renderNodes(nodes, contexts, name) {
    let out = "";
    for (const node of nodes) {
      switch (node.type) {
        case "text": out += node.value; break;
        case "var": { const v = lookup(contexts, node.key); if (v != null) out += escapeHtml(v); break; }
        case "raw": { const v = lookup(contexts, node.key); if (v != null) out += v; break; }
        case "partial": {
          if (!(node.key in partials)) throw new Error(`${name}: unknown partial "${node.key}"`);
          out += renderNodes(compile(partials[node.key], node.key), contexts, node.key);
          break;
        }
        case "section": {
          const v = lookup(contexts, node.key);
          if (isEmpty(v)) break;
          if (Array.isArray(v)) for (const item of v) out += renderNodes(node.children, [...contexts, item], name);
          else out += renderNodes(node.children, typeof v === "object" ? [...contexts, v] : contexts, name);
          break;
        }
        case "inverted": if (isEmpty(lookup(contexts, node.key))) out += renderNodes(node.children, contexts, name); break;
      }
    }
    return out;
  }

  return (source, data, name = "template") => renderNodes(compile(source, name), [data], name);
}
