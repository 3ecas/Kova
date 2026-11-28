// Invoice templates by profession (trades, creative work, services).
// Fields are documented in ./index.mjs.

export default [
{
  slug: "freelance-invoice-template",
  name: "Freelancer",
  title: "Free Freelance Invoice Template: Create & Download a PDF | Kova",
  description: "Free freelance invoice template. Add your work, rate and payment details, preview live and download a professional PDF in under a minute. No sign-up.",
  h1: "Free freelance invoice template",
  lede: "Bill clients for project work or hours in under a minute. Fill in the template, check the live preview and download a polished PDF. Free and no sign-up.",
  cta: "Create a freelance invoice",
  blurb: "For any freelancer billing by project or by the hour.",
  preset: {
    currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 14, notes: "Thank you for your business! Payment is due within 14 days.",
    items: [
      ["Project work: website copy for product launch", 1, 1500],
      ["Revisions (hourly)", 3, 75],
    ],
  },
  sections: [
    ["What to include on a freelance invoice", `
        <p>A good freelance invoice answers every question your client's accounts team might have, so it gets approved and paid without back-and-forth. Include:</p>
        <ul>
          <li><b>Your details:</b> your name or business name, email and address. Add your tax or VAT number if you're registered.</li>
          <li><b>Your client's details:</b> the company name and the person or department that pays invoices.</li>
          <li><b>A unique invoice number</b>, e.g. <code>INV-0001</code>. Numbers should be sequential and never reused.</li>
          <li><b>Issue date and due date.</b> A clear due date gets you paid faster than "payment on receipt".</li>
          <li><b>A clear description of the work</b>, with the project name, deliverables or dates, so the client recognises it immediately.</li>
          <li><b>Quantity and rate</b>: hours × hourly rate, or 1 × project fee.</li>
          <li><b>Subtotal, tax (if you charge it) and total.</b></li>
          <li><b>How to pay you:</b> bank details, PayPal, or a payment link.</li>
        </ul>`],
    ["Hourly vs. project pricing on your invoice", `
        <p><b>Hourly work:</b> list hours as the quantity and your hourly rate as the rate. For long projects, group hours by week or task ("Design revisions, 4.5 hours") rather than listing every session. If the client wants detail, attach a timesheet.</p>
        <p><b>Fixed-price work:</b> use a quantity of 1 and the agreed fee. Name the deliverable exactly as it was described in your proposal so it matches the client's purchase order.</p>
        <p><b>Extras:</b> put anything outside the original scope (extra revisions, rush fees, expenses) on its own line so it's clearly visible and easy to approve.</p>`],
    ["Five ways to get paid faster", `
        <ol>
          <li><b>Invoice the day you deliver.</b> The longer you wait, the less urgent it feels to the client.</li>
          <li><b>Use short, specific terms</b>, e.g. "Due in 14 days", with a real date, not just "Net 30".</li>
          <li><b>Make paying effortless.</b> Put your bank or payment details on the invoice itself.</li>
          <li><b>Include the client's reference.</b> If they gave you a PO number, add it in the Reference field. Many companies can't pay invoices without one.</li>
          <li><b>Follow up politely the day after the due date</b>, with the PDF attached again.</li>
        </ol>`],
  ],
  faq: [
    ["Do freelancers need to charge tax on invoices?",
     "It depends on where you live and whether you're registered. In the UK, EU and Australia you only add VAT or GST once you're registered for it. In the US, sales tax rarely applies to most freelance services, but rules vary by state. If you're not registered, don't add tax."],
    ["What number should my first invoice have?",
     "Any number you like, as long as every invoice number is unique and they go up in order. INV-0001 or 2026-001 are common. Kova numbers your invoices automatically."],
    ["Can I ask for payment before I finish the work?",
     "Yes. Many freelancers invoice a 30–50% deposit before starting, especially with new clients, then send a final invoice for the balance on delivery."],
    ["Is this freelance invoice template really free?",
     "Yes. You can create and download unlimited invoices for free without an account. Saved clients, invoice history and brand colours are free too, and your invoices never show Kova branding."],
  ],
},
{
  slug: "graphic-design-invoice-template",
  name: "Graphic designer",
  title: "Graphic Design Invoice Template: Free PDF Download | Kova",
  description: "Free graphic design invoice template. Itemise concepts, revisions and deliverables, add your logo and download a professional PDF. No sign-up needed.",
  h1: "Graphic design invoice template",
  lede: "An invoice that looks as considered as your design work. Itemise concepts, revisions and deliverables, add your own logo and brand colour, and download a crisp PDF.",
  cta: "Create a design invoice",
  blurb: "Itemise concepts, revision rounds and deliverables.",
  preset: {
    currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 14, notes: "Thank you! Full usage rights for the final logo transfer to the client on receipt of full payment.",
    items: [
      ["Logo design: 3 initial concepts + 2 revision rounds", 1, 900],
      ["Brand guidelines (PDF, 12 pages)", 1, 600],
      ["Additional revision rounds", 2, 80],
    ],
  },
  sections: [
    ["What to include on a design invoice", `
        <ul>
          <li><b>The project name</b> the client uses internally ("Spring campaign", "Rebrand 2026").</li>
          <li><b>Each deliverable on its own line</b>: logo, brand guidelines, social templates, print files.</li>
          <li><b>Revision rounds</b>: what was included and any extra rounds billed separately.</li>
          <li><b>Usage rights / licence terms</b>: a short note saying what the client may use the work for, and when rights transfer.</li>
          <li><b>Deposit already paid</b>, if any, so the balance is clear.</li>
          <li>Your payment details and a clear due date.</li>
        </ul>
        <p>Your invoice is part of your client experience. With Kova you can add your logo and set your own brand colour so it matches the rest of your work.</p>`],
    ["Show revisions clearly to avoid disputes", `
        <p>Scope creep is the biggest source of unpaid design hours. List the revision rounds included in the fee as part of the main line ("…+ 2 revision rounds"), then bill extra rounds on a separate line at your agreed rate. Clients rarely dispute extras that were agreed in writing and shown clearly.</p>`],
    ["Usage rights and source files", `
        <p>A common approach is to state on the invoice that <b>usage rights transfer on receipt of full payment</b>. This gives the client a good reason to pay on time. If you charge separately for editable source files or extended licences (e.g. resale or broadcast use), list them as their own line items.</p>
        <div class="callout">This isn't legal advice. Your contract or proposal should define rights in detail. The invoice should simply reflect what was agreed.</div>`],
  ],
  faq: [
    ["Should I charge a deposit for design work?",
     "Many designers take 30–50% upfront before starting, especially for branding projects. Send a deposit invoice first, then a final invoice that shows the deposit was already paid."],
    ["How should I bill extra revisions?",
     "Put them on a separate line, e.g. 'Additional revision round × 2', at the rate agreed in your proposal."],
    ["Can I add my own logo to the invoice?",
     "Yes. Upload a PNG, JPG or SVG in the editor and it appears on every invoice. Kova remembers it for next time."],
  ],
},
{
  slug: "photography-invoice-template",
  name: "Photographer",
  title: "Photography Invoice Template: Free & Printable PDF | Kova",
  description: "Free photography invoice template for shoots, editing, licensing and travel. Add your logo and download a professional PDF instantly. No account needed.",
  h1: "Photography invoice template",
  lede: "Invoice for shoots, editing, licensing and travel in one clean, professional document. Fill it in, preview it live, and download a PDF to send straight to your client.",
  cta: "Create a photography invoice",
  blurb: "Shoots, editing, image licensing and travel costs.",
  preset: {
    currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 14, notes: "Thank you for choosing me for your shoot! Images are licensed for the client's website and social media use.",
    items: [
      ["Half-day shoot (4 hours), 12 June, client office", 1, 850],
      ["Editing & retouching (40 final images)", 1, 400],
      ["Travel (miles)", 60, 0.7],
    ],
  },
  sections: [
    ["What to include on a photography invoice", `
        <ul>
          <li><b>Shoot date and location</b>, so the client instantly knows which job it is.</li>
          <li><b>Session fee</b>: hourly, half-day or full-day rate.</li>
          <li><b>Post-production</b>: editing, retouching and the number of final images delivered.</li>
          <li><b>Licensing / usage</b>: where and how the client may use the images (web, social, print, advertising) and for how long.</li>
          <li><b>Expenses</b>: travel, props, studio hire, assistants, each on its own line.</li>
          <li><b>Booking fee or deposit</b> already received, so the balance due is clear.</li>
        </ul>`],
    ["Booking fees and deposits", `
        <p>Most photographers take a booking fee (often 25–50%) to secure the date, especially for weddings and events. Send a separate invoice for the booking fee when the client confirms. After the shoot, invoice the balance and add a note such as "Booking fee of $500 received on 2 May".</p>`],
    ["Bill expenses separately", `
        <p>Keeping travel and other costs on separate lines makes your session rate look like what it is and makes expenses easy for business clients to approve. For mileage, use the miles as the quantity and your per-mile rate as the rate.</p>`],
  ],
  faq: [
    ["Should licensing be on the invoice?",
     "A short summary is useful, e.g. 'Licensed for web and social use, 2 years'. The full terms belong in your contract, but the invoice should match it."],
    ["When should I send a photography invoice?",
     "Send the booking-fee invoice when the client confirms, and the final invoice when you deliver the gallery. Some photographers require final payment before releasing full-resolution files."],
    ["Can I invoice in a different currency?",
     "Yes. Kova supports 26 currencies, so you can bill international clients in their own currency."],
  ],
},
{
  slug: "web-development-invoice-template",
  name: "Web developer",
  title: "Web Development Invoice Template: Free PDF Generator | Kova",
  description: "Free web development invoice template for milestones, hourly work, maintenance retainers and hosting costs. Download a professional PDF instantly.",
  h1: "Web development invoice template",
  lede: "Invoice for milestones, hourly development, maintenance retainers and third-party costs in one clear, professional document. Free, private and ready in a minute.",
  cta: "Create a web dev invoice",
  blurb: "Milestones, hourly dev work, retainers and hosting.",
  preset: {
    currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 14, notes: "Thank you for your business! Payment is due within 14 days.",
    items: [
      ["Website design & build: milestone 2 of 3 (development)", 1, 2500],
      ["CMS setup & client training session", 1, 400],
      ["Hosting & domain, 12 months (reimbursable)", 1, 180],
    ],
  },
  sections: [
    ["Milestone billing for website projects", `
        <p>For fixed-price builds, splitting the fee into milestones protects your cash flow and keeps the client engaged. A common split:</p>
        <table><thead><tr><th>Milestone</th><th>Typical share</th><th>When to invoice</th></tr></thead><tbody>
          <tr><td>Deposit / kick-off</td><td>30–50%</td><td>Before work starts</td></tr>
          <tr><td>Design approved / development</td><td>25–40%</td><td>On sign-off or mid-build</td></tr>
          <tr><td>Launch</td><td>20–30%</td><td>When the site goes live</td></tr>
        </tbody></table>
        <p>Name each invoice line after the milestone ("milestone 2 of 3") so the client can match it to the contract.</p>`],
    ["Hourly work and maintenance retainers", `
        <p>For hourly work, group hours by feature or ticket ("Checkout bug fixes, 6.5 hours") and keep a time log you can share if asked. For ongoing maintenance, invoice a fixed monthly retainer on the same date every month and bill hours above the retainer on a separate line.</p>`],
    ["Third-party costs: hosting, domains, plugins", `
        <p>If you pay for hosting, domains, premium plugins or fonts on the client's behalf, list them separately and mark them as reimbursable. Better still, set the accounts up in the client's name so they own them. That avoids handover headaches later.</p>`],
  ],
  faq: [
    ["Should I charge a deposit for a website?",
     "Yes, it's standard practice. A 30–50% deposit before starting is common, and it filters out clients who aren't committed."],
    ["How do I invoice a monthly maintenance plan?",
     "Send an invoice with a single line such as 'Website care plan: June 2026' on the same date each month. With Kova you can duplicate last month's invoice from your history in one click."],
    ["Should hosting costs include a markup?",
     "That's your choice. Some developers pass costs on at cost, others add a small management fee. Whatever you do, keep it consistent with your contract."],
  ],
},
{
  slug: "consulting-invoice-template",
  name: "Consultant",
  title: "Consulting Invoice Template: Free Professional PDF | Kova",
  description: "Free consulting invoice template for hourly advice, day rates, workshops, retainers and expenses. Add PO numbers and download a polished PDF.",
  h1: "Consulting invoice template",
  lede: "A clean, corporate-ready invoice for hourly advice, day rates, workshops and retainers. Add the client's PO number and download a PDF their finance team will approve.",
  cta: "Create a consulting invoice",
  blurb: "Hourly advice, day rates, workshops and retainers.",
  preset: {
    currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 30, notes: "Thank you for the opportunity to work together. Payment terms: Net 30.",
    items: [
      ["Strategy consulting (hours), May 2026", 12, 150],
      ["Leadership workshop facilitation (full day)", 1, 1800],
      ["Travel expenses (receipts attached)", 1, 245],
    ],
  },
  sections: [
    ["What corporate clients expect on an invoice", `
        <p>Larger companies process invoices through accounts-payable systems. Invoices that don't match what the system expects get delayed. Make sure yours has:</p>
        <ul>
          <li><b>The purchase order (PO) number.</b> Use the "Reference / PO" field. Many companies can't pay without one.</li>
          <li><b>The legal entity name</b> exactly as it appears on your contract, plus the billing address.</li>
          <li><b>The period covered</b>, e.g. "Strategy consulting, May 2026".</li>
          <li><b>Your tax or VAT number</b> if you're registered.</li>
          <li><b>Expenses itemised separately</b>, with receipts attached if your contract requires them.</li>
        </ul>`],
    ["Hourly, day rate or retainer?", `
        <p><b>Hourly:</b> hours as quantity, rate as rate. Summarise the work in one line per workstream. <b>Day rate:</b> number of days × day rate. <b>Retainer:</b> a fixed monthly fee invoiced in advance at the start of each month, with any agreed overage billed separately.</p>`],
  ],
  faq: [
    ["What payment terms do consultants usually use?",
     "Net 30 is common with larger companies, and some insist on Net 45 or 60. For smaller clients, Net 14 is reasonable. Agree terms in your contract and show the due date on every invoice."],
    ["Where do I put the PO number?",
     "In the 'Reference / PO' field. It appears in the invoice header next to the invoice number and dates."],
    ["Should I attach a timesheet?",
     "If you bill hourly, it's good practice. It answers questions before they're asked and speeds up approval."],
  ],
},
{
  slug: "writer-invoice-template",
  name: "Writer & copywriter",
  title: "Freelance Writer Invoice Template: Free PDF | Kova",
  description: "Free invoice template for freelance writers and copywriters. Bill per article, per word or per hour, and download a professional PDF in seconds.",
  h1: "Invoice template for writers & copywriters",
  lede: "Bill per article, per word or per hour. List each piece by title, add your payment details and download a professional PDF ready to send to your editor or client.",
  cta: "Create a writing invoice",
  blurb: "Per-article, per-word or hourly writing work.",
  preset: {
    currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 30, notes: "Thank you! Payment due within 30 days of the invoice date.",
    items: [
      ["Blog article (1,500 words): “How to choose a CRM”", 1, 350],
      ["Blog article (1,500 words): “10 onboarding emails that convert”", 1, 350],
      ["Website copy: homepage & about page", 1, 900],
    ],
  },
  sections: [
    ["How to list writing work on an invoice", `
        <ul>
          <li><b>One line per piece</b>, with the title or working title and word count, so editors can match it to their commissioning records.</li>
          <li><b>Per-word pricing:</b> use the word count as the quantity and your per-word rate (e.g. 0.20) as the rate.</li>
          <li><b>Hourly work</b> such as editing or research: hours × hourly rate.</li>
          <li><b>Publication or client reference</b> in the Reference field, if they gave you one.</li>
        </ul>`],
    ["Kill fees and rights", `
        <p>If a commissioned piece is cancelled after you've started, your contract may entitle you to a <b>kill fee</b> (often 25–50% of the agreed fee). Invoice it as its own line: "Kill fee: [title], 50% of $400". If your agreement covers rights (e.g. first serial rights, or full copyright assignment on payment), you can summarise them in the notes.</p>`],
  ],
  faq: [
    ["When should a writer send an invoice?",
     "Usually on delivery or acceptance of the piece. Check your publication's policy, since some pay on publication. For regular clients, a monthly invoice covering all pieces works well."],
    ["How do I invoice per word?",
     "Enter the word count as the quantity and your per-word rate as the rate, e.g. 1,500 × $0.20 = $300."],
    ["Can I include multiple articles on one invoice?",
     "Yes. Add a line for each piece. Kova calculates the total automatically."],
  ],
},
{
  slug: "cleaning-invoice-template",
  name: "Cleaning business",
  title: "Cleaning Invoice Template: Free for Cleaning Services | Kova",
  description: "Free cleaning services invoice template for regular cleans, deep cleans and supplies. Create and download a professional PDF invoice in a minute.",
  h1: "Cleaning services invoice template",
  lede: "Invoice regular and one-off cleans in a minute. List visits and extras, add your payment details, and send a professional PDF that helps you get paid on time.",
  cta: "Create a cleaning invoice",
  blurb: "Regular and one-off cleans, extras and supplies.",
  preset: {
    currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 7, notes: "Thank you for choosing us! Payment is due within 7 days.",
    items: [
      ["Regular home clean, 3 hours (weekly visits: 2, 9, 16, 23 June)", 4, 90],
      ["Deep clean: kitchen & oven", 1, 120],
      ["Cleaning supplies", 1, 25],
    ],
  },
  sections: [
    ["What to include on a cleaning invoice", `
        <ul>
          <li><b>The service address</b>, especially if it's different from the billing address.</li>
          <li><b>Visit dates</b>, so the client can check the invoice against their calendar.</li>
          <li><b>Hours or a flat rate per visit</b>, and the number of visits.</li>
          <li><b>Extras</b> on separate lines: oven cleaning, windows, carpets, end-of-tenancy work.</li>
          <li><b>Supplies</b>, if you charge for them.</li>
          <li><b>Payment details</b> and a short due date (7 days is common).</li>
        </ul>`],
    ["Invoicing regular clients", `
        <p>For weekly or fortnightly clients, send one invoice at the end of each month listing every visit. Your clients get one payment to make, and you spend less time on admin. With Kova you can save regular clients and duplicate last month's invoice in one click. Then you just change the dates.</p>`],
  ],
  faq: [
    ["Should I invoice after each clean or monthly?",
     "For one-off jobs, invoice right away. For regular clients, a single monthly invoice listing each visit is usually easier for both of you."],
    ["How do I charge for cleaning supplies?",
     "Either include them in your rate or add a separate 'Cleaning supplies' line. Be consistent and mention it in your quote."],
    ["What payment terms should a cleaner use?",
     "Short terms work best for small service businesses. 'Due within 7 days' or 'Due on receipt' are common."],
  ],
},
{
  slug: "contractor-invoice-template",
  name: "Contractor & trades",
  title: "Contractor Invoice Template: Labour & Materials | Free PDF | Kova",
  description: "Free contractor invoice template for builders and tradespeople. Separate labour and materials, add progress payments and download a professional PDF.",
  h1: "Contractor invoice template",
  lede: "For builders, renovators and tradespeople. Separate labour and materials, bill progress payments and download a professional PDF invoice on the spot.",
  cta: "Create a contractor invoice",
  blurb: "Labour, materials and progress payments.",
  preset: {
    currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 14, notes: "Thank you for your business. Payment due within 14 days of completion.",
    items: [
      ["Labour: bathroom renovation (hours)", 32, 55],
      ["Materials: tiles, adhesive, grout, sealant", 1, 1240],
      ["Waste removal (skip hire)", 1, 280],
    ],
  },
  sections: [
    ["Labour and materials on separate lines", `
        <p>Clients want to see what they're paying for. Splitting labour from materials makes your invoice more transparent and easier to approve. In some places, labour and materials are also taxed differently.</p>
        <ul>
          <li><b>Labour:</b> hours × hourly rate, or a fixed price per task.</li>
          <li><b>Materials:</b> one line per major item, or grouped ("Plumbing fittings & pipe").</li>
          <li><b>Equipment and disposal:</b> skip hire, scaffolding, tool rental.</li>
          <li><b>Job address</b> and a short description of the work completed.</li>
        </ul>`],
    ["Deposits and progress payments", `
        <p>On larger jobs, don't fund materials out of your own pocket. Common practice is a deposit to cover materials, progress invoices at agreed stages (e.g. first fix, second fix) and a final invoice on completion. Reference the stage on each invoice: "Progress payment 2 of 3: first fix complete".</p>`],
    ["Variations and change orders", `
        <p>When a client asks for extra work mid-job, get it agreed in writing, then bill it on its own line ("Variation: additional socket in kitchen"). Clear variations are the best protection against payment disputes at the end of a job.</p>`],
  ],
  faq: [
    ["Can I add a markup to materials?",
     "Yes, many contractors add a handling markup to materials. Whatever you do, it should match what you quoted."],
    ["Should I invoice before the job is finished?",
     "For bigger jobs, yes: a deposit plus progress payments at agreed stages is standard and protects your cash flow."],
    ["Do I need to show tax separately?",
     "If you're registered for sales tax, VAT or GST where you work, show it as a separate line. Kova lets you set the tax label and rate."],
  ],
},
{
  slug: "electrician-invoice-template",
  name: "Electrician",
  title: "Electrician Invoice Template: Free Labour & Parts PDF | Kova",
  description: "Free electrician invoice template. Bill call-out fees, labour and parts, add certificates and job details, and download a professional PDF on site.",
  h1: "Electrician invoice template",
  lede: "Bill call-out fees, labour and parts clearly, straight from the job. Fill it in on your phone, download a PDF and send it before you leave the site.",
  cta: "Create an electrician invoice",
  blurb: "Call-outs, labour, parts and certification.",
  preset: {
    currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 14, notes: "Thank you for your business! Payment is due within 14 days.",
    items: [
      ["Call-out fee", 1, 85],
      ["Labour: install 6 LED downlights & dimmer (hours)", 3.5, 70],
      ["Parts: LED downlights ×6, dimmer switch, cable", 1, 214],
      ["Electrical installation certificate", 1, 60],
    ],
  },
  sections: [
    ["What to include on an electrician's invoice", `
        <ul>
          <li><b>Job address and date</b> of the work, plus a one-line summary ("Kitchen lighting upgrade").</li>
          <li><b>Call-out or minimum charge</b> on its own line, if you charge one.</li>
          <li><b>Labour</b> as hours × rate, or a fixed price per task.</li>
          <li><b>Parts and materials</b>, itemised or grouped, so the customer can see what was fitted.</li>
          <li><b>Certificates or test reports</b> issued, e.g. an installation or safety certificate, where your country requires them.</li>
          <li>Your <b>licence or registration number</b>, if your trade body or local rules require it on paperwork.</li>
        </ul>`],
    ["Get paid on the day", `
        <p>Domestic customers pay fastest when the invoice arrives while you're still on site. Keep Kova open on your phone, enter the job as you finish, and email the PDF before you pack up. Put your bank details or payment link on the invoice and set short terms (7–14 days). For larger jobs, take a deposit to cover materials before you order them.</p>`],
  ],
  faq: [
    ["Should parts and labour be on separate lines?",
     "Yes. It's more transparent, it helps customers compare against your quote, and in some places parts and labour are taxed differently."],
    ["Can I add a call-out fee?",
     "Yes. Add it as its own line item, e.g. 'Call-out fee (first 30 minutes included)'."],
    ["Can I create invoices on my phone?",
     "Yes. Kova works in any mobile browser with no app to install, and you can download the PDF straight to your phone."],
  ],
},
{
  slug: "plumber-invoice-template",
  name: "Plumber",
  title: "Plumbing Invoice Template: Free PDF for Plumbers | Kova",
  description: "Free plumbing invoice template for call-outs, emergency rates, labour and parts. Create and download a professional plumber invoice PDF in a minute.",
  h1: "Plumbing invoice template",
  lede: "Invoice call-outs, emergency work, labour and parts in a clean, professional format. Create it on your phone and send it before you leave the job.",
  cta: "Create a plumbing invoice",
  blurb: "Call-outs, emergency rates, labour and parts.",
  preset: {
    currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 7, notes: "Thank you for your business! Payment is due within 7 days.",
    items: [
      ["Emergency call-out (evening rate)", 1, 120],
      ["Labour: replace leaking kitchen mixer tap (hours)", 1.5, 75],
      ["Parts: mixer tap, flexible hoses, isolation valves", 1, 138],
    ],
  },
  sections: [
    ["What to include on a plumbing invoice", `
        <ul>
          <li><b>Job address</b> and the date and time of the visit, which matters for emergency and out-of-hours rates.</li>
          <li><b>Call-out fee</b> and whether a standard or emergency rate applied.</li>
          <li><b>Labour</b> in hours (or a fixed price), with a short description of the fix.</li>
          <li><b>Parts</b> fitted, so the customer has a record for warranty claims.</li>
          <li><b>Guarantee</b> on your workmanship, if you offer one, in the notes.</li>
        </ul>`],
    ["Emergency and out-of-hours work", `
        <p>If you charge higher rates for evenings, weekends or emergencies, say so on the invoice line ("Emergency call-out, Saturday 21:30") so there's no surprise. Make sure the same rates appear on your website or quote, since customers are far less likely to dispute charges they were told about upfront.</p>`],
    ["Insurance and landlord jobs", `
        <p>When an insurer, landlord or letting agent is paying, ask whose name and address go on the invoice and whether they need a claim or job reference. Put it in the <b>Reference / PO</b> field. Invoices without it are often sent back.</p>`],
  ],
  faq: [
    ["Should I itemise every part?",
     "List major parts individually and group small consumables ('fittings & sundries'). Customers mainly want to see what was installed."],
    ["Can I invoice a landlord instead of the tenant?",
     "Yes. Put the landlord or agent in 'Bill to' and include the property address and their job reference in the invoice."],
    ["What payment terms suit plumbers?",
     "Short terms work best: due on completion, or within 7 days. For commercial clients, 14–30 days is common."],
  ],
},
{
  slug: "handyman-invoice-template",
  name: "Handyman",
  title: "Handyman Invoice Template: Free & Printable PDF | Kova",
  description: "Free handyman invoice template for small repairs, odd jobs, hourly labour and materials. Create a professional PDF invoice on your phone in a minute.",
  h1: "Handyman invoice template",
  lede: "Turn a list of odd jobs into a clear, professional invoice. Bill by the hour or by the task, add materials, and send a PDF from your phone.",
  cta: "Create a handyman invoice",
  blurb: "Odd jobs, hourly labour and materials.",
  preset: {
    currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 7, notes: "Thank you for your business! Payment is due within 7 days.",
    items: [
      ["Labour (hours): mount TV, hang 4 shelves, fix sticking door", 3, 55],
      ["Materials: wall anchors, brackets, hinges", 1, 46],
      ["Disposal of old fixtures", 1, 25],
    ],
  },
  sections: [
    ["How to list odd jobs on one invoice", `
        <p>Handyman visits often cover several small tasks. Two approaches work well:</p>
        <ul>
          <li><b>Hourly:</b> one labour line ("3 hours: TV mounting, shelves, door repair") plus materials.</li>
          <li><b>Per task:</b> one line per job with a fixed price. Customers like this because they know each job's cost.</li>
        </ul>
        <p>Either way, list materials separately and add any minimum charge or trip fee as its own line.</p>`],
    ["Tips for small-job invoicing", `
        <ul>
          <li>Set a <b>minimum charge</b> (e.g. one hour) so short jobs are still worth the trip.</li>
          <li>Keep receipts for materials. Some customers ask to see them.</li>
          <li>Ask for payment on completion. Small jobs rarely justify long payment terms.</li>
        </ul>`],
  ],
  faq: [
    ["Should I charge hourly or per job?",
     "Per-job pricing is easier for customers to accept; hourly protects you on unpredictable work. Many handymen quote per job for common tasks and hourly for everything else."],
    ["Can I add a trip charge?",
     "Yes. Add it as a separate line, e.g. 'Travel / trip charge'."],
    ["Do I need to charge tax?",
     "Only if you're registered for sales tax, VAT or GST where you work. Set your tax rate in the editor, or leave it empty."],
  ],
},
{
  slug: "landscaping-invoice-template",
  name: "Landscaping & lawn care",
  title: "Landscaping & Lawn Care Invoice Template: Free PDF | Kova",
  description: "Free landscaping and lawn care invoice template. Bill recurring mowing, garden maintenance, plants and materials. Download a professional PDF instantly.",
  h1: "Landscaping & lawn care invoice template",
  lede: "Bill recurring mowing, seasonal clean-ups and landscaping projects with plants and materials listed clearly. Monthly invoices for regulars in a minute.",
  cta: "Create a landscaping invoice",
  blurb: "Recurring mowing, clean-ups, plants and materials.",
  preset: {
    currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 14, notes: "Thank you for your business! Payment is due within 14 days.",
    items: [
      ["Lawn mowing & edging: weekly visits (4 in May)", 4, 45],
      ["Hedge trimming & green-waste removal", 1, 120],
      ["Plants: 12 × perennials, mulch (3 bags)", 1, 96],
    ],
  },
  sections: [
    ["Invoicing recurring garden maintenance", `
        <p>For weekly or fortnightly customers, send <b>one invoice per month</b> listing the number of visits ("Lawn mowing, 4 visits in May"). It's less admin for you and one payment for the customer. With Kova, duplicate last month's invoice from your history and just change the dates.</p>`],
    ["Landscaping projects", `
        <ul>
          <li>Split <b>labour, plants, materials</b> (soil, gravel, paving) and <b>equipment hire</b> into separate lines.</li>
          <li>Take a <b>deposit</b> before buying plants and materials for big projects.</li>
          <li>Note any <b>plant guarantee</b> or aftercare advice in the notes.</li>
        </ul>`],
  ],
  faq: [
    ["Should I invoice after every mow?",
     "For regular customers, monthly invoicing is easier for everyone. Invoice one-off jobs immediately."],
    ["How do I charge for green-waste removal?",
     "Add it as its own line, either a fixed fee or by the load."],
    ["Can I invoice seasonal packages?",
     "Yes. Add a line such as 'Spring maintenance package' at your package price."],
  ],
},
{
  slug: "painting-invoice-template",
  name: "Painter & decorator",
  title: "Painting Invoice Template: Free for Painters & Decorators | Kova",
  description: "Free painting and decorating invoice template. Bill labour by room or by hour, paint and materials, and prep work. Download a professional PDF.",
  h1: "Painting & decorating invoice template",
  lede: "Bill by the room, by the hour or by the job, with paint, materials and prep work shown clearly. Create a professional PDF in under a minute.",
  cta: "Create a painting invoice",
  blurb: "Rooms, prep work, paint and materials.",
  preset: {
    currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 7, notes: "Thank you for your business! Payment is due within 7 days.",
    items: [
      ["Prep: fill, sand & mask, living room and hallway", 1, 280],
      ["Painting: living room (walls & ceiling, 2 coats)", 1, 650],
      ["Painting: hallway & stairs", 1, 520],
      ["Paint & materials", 1, 210],
    ],
  },
  sections: [
    ["How to break down a painting invoice", `
        <ul>
          <li><b>By room or area</b> is easiest for homeowners to understand ("Living room: walls & ceiling, 2 coats").</li>
          <li><b>Prep work</b> (filling, sanding, masking, wallpaper removal) on its own line shows the value of work customers don't see.</li>
          <li><b>Paint and materials</b>, including brand and colour if useful for future touch-ups.</li>
          <li><b>Extras</b> agreed during the job, such as a feature wall or extra coat, as separate lines.</li>
        </ul>`],
    ["Deposits and staged payments", `
        <p>For bigger jobs, many decorators take a deposit to cover paint and materials, then invoice the balance on completion. On multi-week jobs, invoice weekly so cash keeps flowing.</p>`],
  ],
  faq: [
    ["Should I include the paint colours on the invoice?",
     "It's a nice touch. Customers can then buy matching paint for future touch-ups. Add them in the notes or item descriptions."],
    ["Can I invoice per room?",
     "Yes. Add one line per room with a fixed price, then add materials separately."],
    ["When should I take a deposit?",
     "On larger jobs, before buying materials. A deposit invoice in Kova takes a minute."],
  ],
},
{
  slug: "tutoring-invoice-template",
  name: "Tutor",
  title: "Tutoring Invoice Template: Free for Private Tutors | Kova",
  description: "Free tutoring invoice template for private tutors. Bill lessons by the hour or in packages, list session dates and download a professional PDF.",
  h1: "Tutoring invoice template",
  lede: "Bill parents or students for lessons and packages with every session date listed. Professional, clear and ready to send in under a minute.",
  cta: "Create a tutoring invoice",
  blurb: "Lessons, packages and session dates.",
  preset: {
    currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 7, notes: "Thank you! Payment is due within 7 days. Lessons cancelled with less than 24 hours' notice are charged in full.",
    items: [
      ["Maths tutoring, GCSE/high school (hours): 3, 10, 17, 24 May", 4, 40],
      ["Exam practice materials", 1, 15],
    ],
  },
  sections: [
    ["What to include on a tutoring invoice", `
        <ul>
          <li>The <b>student's name</b> and subject, especially if you bill parents for more than one child.</li>
          <li><b>Session dates</b> and length, so parents can check against their calendar.</li>
          <li><b>Rate per hour or per lesson</b>, or the package price.</li>
          <li>Any <b>materials</b>, exam papers or online platform fees.</li>
          <li>Your <b>cancellation policy</b> in the notes.</li>
        </ul>`],
    ["Monthly invoices and lesson packages", `
        <p>Most tutors invoice monthly for regular students, either in arrears (after the lessons) or in advance (for the coming month). Packages ("10 lessons for $360") paid upfront improve cash flow and commitment. Invoice them as one line, and track the lessons used in your notes.</p>`],
  ],
  faq: [
    ["Should I invoice in advance or after lessons?",
     "Both are common. Invoicing in advance for the month or package reduces late cancellations and unpaid lessons."],
    ["How do I handle late cancellations?",
     "State your policy on the invoice (e.g. 'Cancellations under 24 hours are charged in full') and add any chargeable cancelled lessons as a line."],
    ["Can I bill two children on one invoice?",
     "Yes. Add a line per child, e.g. 'Maths: Emma (4 × 1 hr)' and 'English: Leo (4 × 1 hr)'."],
  ],
},
{
  slug: "personal-trainer-invoice-template",
  name: "Personal trainer",
  title: "Personal Trainer Invoice Template: Free PDF | Kova",
  description: "Free personal trainer invoice template. Bill sessions, packages, online coaching and nutrition plans, and download a professional PDF in a minute.",
  h1: "Personal trainer invoice template",
  lede: "Invoice sessions, training packages, online coaching and nutrition plans with a clean, professional PDF that matches the service you deliver.",
  cta: "Create a PT invoice",
  blurb: "Sessions, packages and online coaching.",
  preset: {
    currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 7, notes: "Thank you for training with me! Sessions cancelled with less than 24 hours' notice are charged in full.",
    items: [
      ["Personal training package: 10 × 60-min sessions", 1, 550],
      ["Personalised nutrition plan", 1, 90],
    ],
  },
  sections: [
    ["Packages vs. pay-as-you-go", `
        <p><b>Packages</b> (e.g. 10 sessions paid upfront) are the most common model for trainers, since they lock in commitment and smooth out your income. Invoice the package as one line before the first session. <b>Pay-as-you-go</b> clients can get a weekly or monthly invoice listing session dates.</p>`],
    ["What to include", `
        <ul>
          <li>Client name and the package or number of sessions</li>
          <li>Session dates (for pay-as-you-go) or package validity period</li>
          <li>Add-ons such as nutrition plans, assessments or online programming</li>
          <li>Your cancellation and package expiry policy, in the notes</li>
        </ul>`],
  ],
  faq: [
    ["Should packages have an expiry date?",
     "Many trainers set one (e.g. 10 sessions within 3 months) to keep clients consistent. Mention it on the invoice."],
    ["How do I invoice online coaching?",
     "As a monthly line item, e.g. 'Online coaching: June 2026', invoiced at the start of each month."],
    ["Can I add my logo?",
     "Yes. Upload your logo in the editor and it appears on every invoice."],
  ],
},
{
  slug: "music-teacher-invoice-template",
  name: "Music teacher",
  title: "Music Lesson Invoice Template: Free for Music Teachers | Kova",
  description: "Free music lesson invoice template for piano, guitar, voice and other teachers. Bill termly or monthly lessons and download a professional PDF.",
  h1: "Music lesson invoice template",
  lede: "Bill piano, guitar, voice or any instrument lessons by the month or by the term, with every lesson date listed. Simple for parents, quick for you.",
  cta: "Create a music lesson invoice",
  blurb: "Monthly or termly instrument lessons.",
  preset: {
    currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 7, notes: "Thank you! Term fees are payable in advance. Missed lessons can't be refunded but may be rescheduled with 24 hours' notice.",
    items: [
      ["Piano lessons, 30 min: Spring term (10 lessons)", 10, 28],
      ["Exam entry fee (Grade 3)", 1, 62],
      ["Sheet music & theory book", 1, 18],
    ],
  },
  sections: [
    ["Termly vs. monthly billing", `
        <p>Many music teachers bill <b>per term in advance</b>, listing the number of lessons in the term. Others bill monthly. Whichever you choose, list the number of lessons and the dates so parents can see exactly what they're paying for, especially around holidays.</p>`],
    ["Extras to bill separately", `
        <ul>
          <li>Exam entry fees and accompanist fees</li>
          <li>Books, sheet music and instrument hire</li>
          <li>Recital or concert participation fees</li>
        </ul>`],
  ],
  faq: [
    ["Should I charge for missed lessons?",
     "Most teachers do, with a clear policy, since the time is reserved. Put your policy in the invoice notes."],
    ["Can I bill siblings on one invoice?",
     "Yes. Add one line per student, e.g. 'Piano, Mia (10 × 30 min)'."],
    ["How do I bill exam fees?",
     "Add them as a separate line, at cost or with an admin fee, as you prefer."],
  ],
},
{
  slug: "videography-invoice-template",
  name: "Videographer",
  title: "Videography Invoice Template: Free PDF for Video Production | Kova",
  description: "Free videography invoice template for shoot days, editing, crew, equipment and licensing. Create and download a professional video production invoice.",
  h1: "Videography invoice template",
  lede: "Invoice shoot days, editing, crew, equipment and music licensing in one clear document, from wedding films to corporate video productions.",
  cta: "Create a video invoice",
  blurb: "Shoot days, editing, crew and licensing.",
  preset: {
    currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 14, notes: "Thank you for your business! Payment is due within 14 days.",
    items: [
      ["Filming: full shoot day (10 hours), 2-camera setup", 1, 1400],
      ["Editing & colour grading: 3-min brand film + 3 social cut-downs", 1, 1100],
      ["Music licensing (commercial, 1 year)", 1, 120],
      ["Drone footage", 1, 250],
    ],
  },
  sections: [
    ["How to break down a video production invoice", `
        <ul>
          <li><b>Pre-production</b>: planning, scripting, storyboards, location scouting.</li>
          <li><b>Production</b>: shoot days or half-days, crew (second shooter, sound) and equipment.</li>
          <li><b>Post-production</b>: editing, colour grading, motion graphics, revisions.</li>
          <li><b>Licensing</b>: music and stock footage, plus the client's usage rights.</li>
          <li><b>Expenses</b>: travel, accommodation, permits.</li>
        </ul>`],
    ["Deposits and revisions", `
        <p>A 50% booking deposit is standard for weddings and common for commercial work. Include the number of revision rounds in your edit line, and bill extra rounds separately at an agreed rate.</p>`],
  ],
  faq: [
    ["Should I charge for raw footage?",
     "Many videographers do, either as an add-on or not at all. If you offer it, list it as a separate line item."],
    ["How do I invoice music licensing?",
     "Add a line for each licence, ideally at cost plus any admin fee, and note what the licence covers."],
    ["When should the final payment be due?",
     "Commonly before or on delivery of the final files."],
  ],
},
{
  slug: "translation-invoice-template",
  name: "Translator",
  title: "Translation Invoice Template: Free for Translators | Kova",
  description: "Free translation invoice template. Bill per word, per page or per hour, add language pairs and rush fees, and invoice clients worldwide in 26 currencies.",
  h1: "Translation invoice template",
  lede: "Bill per word, per page or per hour, with language pairs and rush fees listed clearly. Invoice agencies and direct clients worldwide in their currency.",
  cta: "Create a translation invoice",
  blurb: "Per-word pricing, language pairs, rush fees.",
  preset: {
    currency: "EUR", taxLabel: "VAT", taxRate: "", dueDays: 30, notes: "Thank you! Payment due within 30 days of the invoice date.",
    items: [
      ["Translation PT > EN: product catalogue (words)", 4200, 0.09],
      ["Proofreading EN: website copy (hours)", 3, 35],
      ["Rush fee (48-hour turnaround), 25%", 1, 94.5],
    ],
  },
  sections: [
    ["What to include on a translation invoice", `
        <ul>
          <li>The <b>language pair</b> (e.g. PT > EN) and document or project name</li>
          <li>The <b>word count</b> (source or target, as agreed) and your <b>rate per word</b></li>
          <li>Separate lines for <b>proofreading, editing, certification or DTP</b></li>
          <li><b>Rush or weekend fees</b>, if agreed</li>
          <li>The agency's <b>PO or job number</b> in the Reference field, since agencies usually require it</li>
        </ul>`],
    ["Invoicing international clients", `
        <p>Translators often work across borders. Invoice in the client's currency (Kova supports 26), and check whether VAT rules such as the EU reverse charge apply. See our <a href="../eu-vat-invoice-template/">EU VAT invoice guide</a> and <a href="../international-invoicing/">guide to invoicing international clients</a>.</p>`],
  ],
  faq: [
    ["How do I invoice per word?",
     "Enter the word count as the quantity and your per-word rate (e.g. 0.09) as the rate. Kova calculates the total."],
    ["Do I need a PO number for agencies?",
     "Usually yes. Most agencies won't process invoices without their job or PO number, so put it in the Reference field."],
    ["Should I charge a minimum fee?",
     "Many translators set a minimum charge for short texts. Add it as a line such as 'Minimum charge'."],
  ],
},
{
  slug: "virtual-assistant-invoice-template",
  name: "Virtual assistant",
  title: "Virtual Assistant Invoice Template: Free PDF | Kova",
  description: "Free virtual assistant invoice template. Bill hourly work, monthly retainers and task packages, and send a professional PDF to clients anywhere.",
  h1: "Virtual assistant invoice template",
  lede: "Bill hourly tasks, monthly retainers and packages with a polished PDF your clients can approve in seconds, wherever in the world they are.",
  cta: "Create a VA invoice",
  blurb: "Hourly tasks, retainers and packages.",
  preset: {
    currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 7, notes: "Thank you! Retainer hours are invoiced in advance; additional hours are billed at the end of the month.",
    items: [
      ["Monthly retainer: 20 hours (June 2026)", 1, 600],
      ["Additional hours (May overage)", 3.5, 32],
    ],
  },
  sections: [
    ["Retainers, hourly work and overage", `
        <p>Most VAs work on a <b>monthly retainer</b>: a block of hours billed in advance. Hours beyond the retainer are billed as <b>overage</b> on the next invoice. Keep these as two separate lines so clients can see both at a glance. For hourly-only clients, group tasks by category ("Inbox & calendar management, 6 hrs").</p>`],
    ["Tips for VA invoicing", `
        <ul>
          <li>Share a brief task log or time report with each invoice.</li>
          <li>Invoice retainers on the same date each month.</li>
          <li>Invoice in the client's currency to avoid conversion friction.</li>
          <li>In Kova, duplicate last month's invoice and save each client's details.</li>
        </ul>`],
  ],
  faq: [
    ["Should retainers be paid in advance?",
     "Yes, that's standard. It secures your time for the client and protects your income."],
    ["Do unused retainer hours roll over?",
     "That's your policy to set. State it on your contract and in the invoice notes."],
    ["Can I invoice clients in other countries?",
     "Yes. Choose any of 26 currencies. See our guide to invoicing international clients for tax tips."],
  ],
},
{
  slug: "social-media-manager-invoice-template",
  name: "Social media manager",
  title: "Social Media Manager Invoice Template: Free PDF | Kova",
  description: "Free social media manager invoice template. Bill monthly management packages, content creation and ad spend, and download a professional PDF.",
  h1: "Social media manager invoice template",
  lede: "Invoice monthly management packages, content creation and ad management, with ad spend kept clearly separate from your fees.",
  cta: "Create a social media invoice",
  blurb: "Monthly packages, content and ad spend.",
  preset: {
    currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 14, notes: "Thank you for your business! Payment is due within 14 days.",
    items: [
      ["Social media management: Instagram & LinkedIn (June 2026)", 1, 900],
      ["Content creation: 12 graphics + 4 short videos", 1, 600],
      ["Paid ads management fee", 1, 250],
      ["Ad spend (reimbursed at cost, receipts attached)", 1, 500],
    ],
  },
  sections: [
    ["Keep ad spend separate from your fees", `
        <p>If you pay for ads on the client's behalf, always show <b>ad spend on its own line</b>, marked "at cost" or with your agreed management percentage. Mixing it with your fee makes your service look expensive and causes disputes. Better still, connect the client's own card to their ad account.</p>`],
    ["Typical line items", `
        <ul>
          <li>Monthly management package (platforms covered, posts per week)</li>
          <li>Content creation (graphics, reels, copywriting)</li>
          <li>Community management, reporting and strategy calls</li>
          <li>Ads management fee, plus ad spend if reimbursed</li>
        </ul>`],
  ],
  faq: [
    ["Should I invoice monthly in advance?",
     "Most social media managers do, since it secures the month's work before it starts."],
    ["How do I charge for ad management?",
     "Either a flat monthly fee or a percentage of ad spend (often 10–20%). Show it separately from the spend itself."],
    ["Can I reuse last month's invoice?",
     "Yes. Open your invoice history, duplicate any past invoice and just update the month."],
  ],
},
{
  slug: "marketing-agency-invoice-template",
  name: "Marketing agency",
  title: "Marketing Agency Invoice Template: Free Professional PDF | Kova",
  description: "Free marketing agency invoice template for retainers, campaigns, SEO, PPC management and third-party costs. Add your brand and download a PDF.",
  h1: "Marketing agency invoice template",
  lede: "A polished invoice for retainers, campaigns and project work, with third-party costs separated and your agency's branding front and centre.",
  cta: "Create an agency invoice",
  blurb: "Retainers, campaigns and third-party costs.",
  preset: {
    currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 30, notes: "Thank you for your partnership. Payment terms: Net 30.",
    items: [
      ["Monthly marketing retainer: June 2026", 1, 4500],
      ["SEO content: 4 long-form articles", 4, 400],
      ["PPC management (15% of $6,000 spend)", 1, 900],
      ["Stock imagery licences (at cost)", 1, 120],
    ],
  },
  sections: [
    ["Structure your agency invoice", `
        <ul>
          <li><b>Retainer</b> as one line with the month covered.</li>
          <li><b>Project work</b> outside the retainer as separate lines, each matching an approved estimate.</li>
          <li><b>Media and third-party costs</b> (ad spend, printing, stock, software) clearly marked as pass-through costs.</li>
          <li>The client's <b>PO number</b> in the Reference field.</li>
        </ul>`],
    ["Look like the agency you are", `
        <p>Your invoice is one of the most-read documents you send. Add your logo and your brand colour. Your invoices carry only your branding, never ours. Save each client once and duplicate monthly retainer invoices in one click.</p>`],
  ],
  faq: [
    ["What payment terms do agencies use?",
     "Net 30 is typical for retainers; some agencies bill retainers in advance and projects 50% upfront."],
    ["Should I mark up third-party costs?",
     "Many agencies add a handling fee (often 10–15%). Whatever you do, agree it in your contract."],
    ["Do my invoices show Kova branding?",
     "No. Your invoices show only your business, your logo and your brand colour."],
  ],
},
{
  slug: "dj-invoice-template",
  name: "DJ",
  title: "DJ Invoice Template: Free PDF for Mobile DJs & Events | Kova",
  description: "Free DJ invoice template for weddings, parties and club events. Bill performance fees, equipment, lighting and travel, and track your booking deposit.",
  h1: "DJ invoice template",
  lede: "Invoice weddings, parties and events with performance fees, equipment and travel clearly listed, and your booking deposit already accounted for.",
  cta: "Create a DJ invoice",
  blurb: "Performance fees, equipment and deposits.",
  preset: {
    currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 7, notes: "Thank you for booking! Booking deposit of $300 received. Balance due 7 days before the event.",
    items: [
      ["DJ performance: wedding reception, 6 hours (14 June)", 1, 1100],
      ["Lighting package & dance-floor uplighting", 1, 250],
      ["Ceremony PA & wireless microphones", 1, 150],
      ["Booking deposit received", 1, -300],
    ],
  },
  sections: [
    ["What to include on a DJ invoice", `
        <ul>
          <li><b>Event date, venue and set times</b></li>
          <li><b>Performance fee</b> for the agreed hours, and the rate for overtime</li>
          <li><b>Equipment and add-ons</b>: lighting, ceremony sound, microphones, photo booth</li>
          <li><b>Travel</b> and accommodation for distant venues</li>
          <li><b>Deposit received</b> as a negative line, so the balance is clear</li>
        </ul>`],
    ["Deposits and final balance", `
        <p>Most DJs take a non-refundable booking deposit to secure the date, then collect the balance before the event. In Kova you can show the deposit as a negative line item ("Booking deposit received: −300"), so the invoice total is exactly what's still owed.</p>`],
  ],
  faq: [
    ["When should a DJ get paid?",
     "Commonly a deposit at booking and the balance 7–14 days before the event, so you're never chasing payment afterwards."],
    ["How do I show a deposit already paid?",
     "Add a line 'Deposit received' with a negative rate, e.g. −300. The total updates automatically."],
    ["How do I bill overtime?",
     "Add an 'Additional hour' line after the event and send a short follow-up invoice."],
  ],
},
{
  slug: "makeup-artist-invoice-template",
  name: "Makeup artist",
  title: "Makeup Artist Invoice Template: Free PDF for MUAs | Kova",
  description: "Free makeup artist invoice template for bridal parties, events and shoots. Bill per person, trials, travel and early-start fees. Download a PDF.",
  h1: "Makeup artist invoice template",
  lede: "Invoice bridal parties, events and photo shoots with per-person pricing, trials, travel and early-start fees, in a beautiful, professional PDF.",
  cta: "Create a makeup invoice",
  blurb: "Bridal parties, trials, travel and early starts.",
  preset: {
    currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 7, notes: "Thank you for booking! Retainer of $150 received. Balance due on the day.",
    items: [
      ["Bridal makeup (incl. lashes)", 1, 220],
      ["Bridesmaid makeup", 4, 85],
      ["Bridal trial (12 April)", 1, 90],
      ["Early start fee (before 7am)", 1, 50],
      ["Travel to venue", 1, 40],
    ],
  },
  sections: [
    ["What to include", `
        <ul>
          <li><b>Event date, venue and start time</b></li>
          <li><b>Per-person services</b>: bride, bridesmaids, mothers, with quantity × rate</li>
          <li><b>Trials</b>, lashes, touch-up kits and on-site stay</li>
          <li><b>Travel and early-start fees</b></li>
          <li><b>Retainer</b> received and balance due</li>
        </ul>`],
    ["Retainers and group bookings", `
        <p>Take a non-refundable retainer to secure the date, and invoice the balance before or on the day. For bridal parties, bill one invoice to the person paying. Use the quantity column for the number of bridesmaids so changes are easy to update.</p>`],
  ],
  faq: [
    ["Should I charge for trials separately?",
     "Most MUAs do, since a trial is a full appointment. Add it as its own line."],
    ["How do I bill several people?",
     "Use the quantity: e.g. 'Bridesmaid makeup × 4' at your per-person rate."],
    ["Can I add my logo and colours?",
     "Yes. Add your logo and pick your own brand colour, all free. Invoices never show Kova branding."],
  ],
},
{
  slug: "event-planner-invoice-template",
  name: "Event planner",
  title: "Event Planner Invoice Template: Free PDF | Kova",
  description: "Free event planner invoice template for weddings, corporate events and parties. Bill planning fees, vendor costs and payment instalments clearly.",
  h1: "Event planner invoice template",
  lede: "Invoice planning fees, vendor costs and staged payments for weddings, corporate events and parties, all in one clear, professional document.",
  cta: "Create an event invoice",
  blurb: "Planning fees, vendors and instalments.",
  preset: {
    currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 14, notes: "Thank you! This is instalment 2 of 3. Final instalment due 30 days before the event.",
    items: [
      ["Full event planning & coordination: instalment 2 of 3", 1, 2000],
      ["On-the-day coordination team (2 assistants)", 1, 600],
      ["Décor & florals (vendor invoice attached, at cost)", 1, 3400],
    ],
  },
  sections: [
    ["Planning fees vs. vendor costs", `
        <p>Keep <b>your fee</b> and <b>vendor costs</b> on separate lines. If clients pay vendors through you, attach vendor invoices and mark costs as "at cost" or show your agreed commission. Transparency builds the trust that wins referrals.</p>`],
    ["Instalment schedules", `
        <p>Large events are usually paid in instalments, e.g. 30% to book, 40% midway, 30% a month before the event. Name each invoice clearly ("Instalment 2 of 3") and give every instalment its own invoice number.</p>`],
  ],
  faq: [
    ["How should event planners charge?",
     "A flat fee, a percentage of the event budget (often 10–20%), or hourly for partial planning. Your invoice should match the model in your contract."],
    ["Should final payment be due before the event?",
     "Yes. Most planners require full payment before the event date."],
    ["Can I attach vendor invoices?",
     "Send them alongside your Kova PDF in the same email."],
  ],
},
{
  slug: "interior-design-invoice-template",
  name: "Interior designer",
  title: "Interior Design Invoice Template: Free PDF | Kova",
  description: "Free interior design invoice template. Bill design fees, hourly consultations, furniture and procurement with markup, and download a professional PDF.",
  h1: "Interior design invoice template",
  lede: "Bill design fees, consultations and procurement in a document as polished as your projects, with furniture and markups clearly itemised.",
  cta: "Create a design invoice",
  blurb: "Design fees, consultations and procurement.",
  preset: {
    currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 14, notes: "Thank you for your business! Payment is due within 14 days.",
    items: [
      ["Design fee: living & dining room concept (phase 2 of 3)", 1, 2400],
      ["Site visits & consultations (hours)", 6, 120],
      ["Procurement: sofa, 2 armchairs, rug (incl. 15% handling)", 1, 6210],
    ],
  },
  sections: [
    ["Typical interior design billing", `
        <ul>
          <li><b>Design fee</b>: flat per room or project phase (concept, development, installation).</li>
          <li><b>Hourly</b> consultations, site visits and project management.</li>
          <li><b>Procurement</b>: furniture, lighting and accessories purchased for the client, at cost plus a handling or design markup.</li>
          <li><b>Trade contractors</b> you coordinate, if billed through you.</li>
        </ul>`],
    ["Procurement deposits", `
        <p>Furniture orders are often large and non-refundable. Invoice the client for procurement <b>before</b> placing orders, so you never carry the cost. List each item or room, and state the delivery terms in the notes.</p>`],
  ],
  faq: [
    ["Should I show my markup?",
     "That depends on your contract. Some designers show cost plus a handling fee; others quote a single retail price. Be consistent."],
    ["When should I invoice for furniture?",
     "Before you order. Ask for full payment for procurement upfront."],
    ["Can I invoice by project phase?",
     "Yes. Label each line by phase, e.g. 'Design fee: phase 2 of 3'."],
  ],
},
{
  slug: "bookkeeping-invoice-template",
  name: "Bookkeeper & accountant",
  title: "Bookkeeping & Accounting Invoice Template: Free PDF | Kova",
  description: "Free invoice template for bookkeepers and accountants. Bill monthly packages, payroll, tax returns and extra hours. Download a professional PDF.",
  h1: "Bookkeeping & accounting invoice template",
  lede: "Invoice monthly bookkeeping packages, payroll, year-end work and tax returns with a clean, professional PDF your clients will trust.",
  cta: "Create a bookkeeping invoice",
  blurb: "Monthly packages, payroll and tax returns.",
  preset: {
    currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 14, notes: "Thank you for your business! Payment is due within 14 days.",
    items: [
      ["Monthly bookkeeping package: May 2026 (up to 150 transactions)", 1, 350],
      ["Payroll: 6 employees", 6, 12],
      ["Catch-up bookkeeping (hours)", 4, 55],
    ],
  },
  sections: [
    ["Fixed packages work best", `
        <p>Most bookkeepers have moved to <b>fixed monthly packages</b> based on transaction volume or complexity, with extras billed separately. It's predictable for clients and rewards your efficiency. Show the package and what it covers in one line, then list extras such as payroll, catch-up work or advisory calls.</p>`],
    ["Typical line items", `
        <ul>
          <li>Monthly bookkeeping package (with transaction limit)</li>
          <li>Payroll per employee per run</li>
          <li>VAT/GST/sales tax returns</li>
          <li>Year-end accounts and tax returns</li>
          <li>Catch-up or clean-up work (hourly)</li>
        </ul>`],
  ],
  faq: [
    ["Should I bill monthly in advance?",
     "Many firms bill packages at the start of the month, often via direct debit. Extras are billed in arrears."],
    ["How do I price payroll?",
     "Per employee per pay run is common, so use the quantity column for the number of employees."],
    ["Can I save my regular clients?",
     "Yes. Save clients once, then duplicate last month's invoice from your history in one click."],
  ],
},
{
  slug: "it-services-invoice-template",
  name: "IT support",
  title: "IT Services Invoice Template: Free for IT Support & MSPs | Kova",
  description: "Free IT services invoice template for support contracts, hourly call-outs, hardware and software licences. Download a professional PDF invoice.",
  h1: "IT services invoice template",
  lede: "Invoice support contracts, call-outs, hardware and software licences with every item clear, for freelance IT technicians and small managed service providers.",
  cta: "Create an IT invoice",
  blurb: "Support contracts, hardware and licences.",
  preset: {
    currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 14, notes: "Thank you for your business! Payment is due within 14 days.",
    items: [
      ["Managed IT support: June 2026 (12 users)", 12, 45],
      ["On-site call-out: network outage, 3 June (hours)", 2.5, 95],
      ["Hardware: business Wi-Fi access point", 1, 189],
      ["Microsoft 365 Business licences (monthly)", 12, 12.5],
    ],
  },
  sections: [
    ["Structure an IT invoice clients understand", `
        <ul>
          <li><b>Contracts</b> billed per user or per device per month.</li>
          <li><b>Ad-hoc work</b> with date, ticket number and hours.</li>
          <li><b>Hardware</b> with model names, plus warranty info in the notes.</li>
          <li><b>Software licences and subscriptions</b> with quantities and billing period.</li>
        </ul>
        <p>Clear itemisation reduces "what is this charge?" emails, especially for recurring licences clients forget about.</p>`],
    ["Recurring billing", `
        <p>Invoice support contracts and licences on the same day each month. In Kova, duplicate last month's invoice, update the user count, and you're done.</p>`],
  ],
  faq: [
    ["Should I bill per user or per device?",
     "Both are common for managed IT. Per user is simpler for most small businesses."],
    ["Should I mark up hardware?",
     "Most IT providers do, typically 10–20%. It covers sourcing, setup time and warranty handling."],
    ["Can I add ticket numbers?",
     "Yes. Include them in the line description, e.g. 'Ticket #4821: email migration'."],
  ],
},
{
  slug: "pet-sitting-invoice-template",
  name: "Pet sitter & dog walker",
  title: "Pet Sitting & Dog Walking Invoice Template: Free PDF | Kova",
  description: "Free pet sitting and dog walking invoice template. Bill walks, visits, overnight stays and holiday rates, and download a professional PDF in a minute.",
  h1: "Pet sitting & dog walking invoice template",
  lede: "Bill walks, drop-in visits and overnight stays with dates and pets listed clearly. Weekly or monthly invoices for regulars in seconds.",
  cta: "Create a pet care invoice",
  blurb: "Walks, visits, overnight stays.",
  preset: {
    currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 7, notes: "Thank you for trusting me with Bella & Max!",
    items: [
      ["Dog walks, 30 min: weekdays 3–14 June (Bella & Max)", 10, 22],
      ["Overnight pet sitting: 7–9 June", 2, 75],
      ["Holiday surcharge", 1, 20],
    ],
  },
  sections: [
    ["What to include", `
        <ul>
          <li>The <b>pets' names</b> and the owner's details</li>
          <li><b>Dates</b> of walks, visits or stays</li>
          <li><b>Service type and duration</b> (30-min walk, drop-in visit, overnight)</li>
          <li><b>Extras</b>: additional pets, medication, holiday or weekend surcharges, key collection</li>
        </ul>`],
    ["Weekly billing for regular clients", `
        <p>For regular walks, invoice weekly or monthly with the number of walks as the quantity. For holiday sitting, many sitters ask for payment upfront or a deposit when the booking is made.</p>`],
  ],
  faq: [
    ["Should I charge extra for holidays?",
     "Many sitters add a holiday surcharge on public holidays. Show it as its own line."],
    ["How do I bill for a second pet?",
     "Add an 'Additional pet' line, or include both pets in the walk description at a combined rate."],
    ["Do clients pay before or after?",
     "Regular walks are usually billed weekly or monthly after; holiday stays are often paid in advance."],
  ],
},
];
