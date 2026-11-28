/* Pro: saved clients ("Bill to" details you can reuse in one click). */
import { $ } from "../lib/dom.js";
import { KEYS, load, save } from "../lib/storage.js";
import { uid } from "../lib/format.js";
import { toast } from "../ui/toast.js";
import { openUpgrade } from "../ui/modals.js";
import { state, reload } from "./state.js";

export function renderClients() {
  const clients = load(KEYS.clients, []);
  const select = $("#clientPick");
  select.replaceChildren(new Option(clients.length ? "Choose a saved client…" : "No saved clients yet", ""));
  for (const c of clients) select.add(new Option(c.name, c.id));
}

function saveClient() {
  if (!state.pro) return openUpgrade();
  if (!state.inv.to.name) return toast("Add a client name first");
  const clients = load(KEYS.clients, []);
  const existing = clients.find(c => c.name.toLowerCase() === state.inv.to.name.toLowerCase());
  if (existing) Object.assign(existing, state.inv.to);
  else clients.push({ id: uid(), ...state.inv.to });
  clients.sort((a, b) => a.name.localeCompare(b.name));
  save(KEYS.clients, clients);
  renderClients();
  toast(existing ? "Client updated" : "Client saved");
}

function pickClient(e) {
  const client = load(KEYS.clients, []).find(x => x.id === e.target.value);
  if (!client) return;
  state.inv.to = { name: client.name, email: client.email || "", address: client.address || "" };
  reload();
  e.target.value = "";
}

export function initClients() {
  $("#saveClientBtn").addEventListener("click", saveClient);
  $("#clientPick").addEventListener("change", pickClient);
}
