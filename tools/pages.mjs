// Content for the SEO template / guide pages.
// Add a page: copy an entry, change the fields, run `node tools/build-pages.mjs`.
//
// slug      -> URL: /<slug>/
// group     -> "profession" | "country" | "guide"
// name      -> short label used in cards, links and the editor toast
// preset    -> what the editor is pre-filled with ("Create" button)
//              items: [description, quantity, rate]
// sections  -> [heading, html] pairs for the article body
// faq       -> [question, answer] pairs (also emitted as FAQPage schema)

import { professions2 } from "./pages-professions-2.mjs";
import { batch2 } from "./pages-batch-2.mjs";

const PAY_NOTE = "Thank you for your business! Payment is due within 14 days.";

const batch1 = [
  // ───────────────────────────── PROFESSIONS ─────────────────────────────
  {
    slug: "freelance-invoice-template",
    group: "profession",
    name: "Freelancer",
    title: "Free Freelance Invoice Template: Create & Download a PDF | Kova",
    description: "Free freelance invoice template. Add your work, rate and payment details, preview live and download a professional PDF in under a minute. No sign-up.",
    h1: "Free freelance invoice template",
    lede: "Bill clients for project work or hours in under a minute. Fill in the template, check the live preview and download a polished PDF. Free and no sign-up.",
    cta: "Create a freelance invoice",
    blurb: "For any freelancer billing by project or by the hour.",
    preset: { currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 14, notes: PAY_NOTE,
      items: [["Project work: website copy for product launch", 1, 1500], ["Revisions (hourly)", 3, 75]] },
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
      ["Do freelancers need to charge tax on invoices?", "It depends on where you live and whether you're registered. In the UK, EU and Australia you only add VAT or GST once you're registered for it. In the US, sales tax rarely applies to most freelance services, but rules vary by state. If you're not registered, don't add tax."],
      ["What number should my first invoice have?", "Any number you like, as long as every invoice number is unique and they go up in order. INV-0001 or 2026-001 are common. Kova numbers your invoices automatically."],
      ["Can I ask for payment before I finish the work?", "Yes. Many freelancers invoice a 30–50% deposit before starting, especially with new clients, then send a final invoice for the balance on delivery."],
      ["Is this freelance invoice template really free?", "Yes. You can create and download unlimited invoices for free without an account. Kova Pro is an optional upgrade that removes branding and adds saved clients and invoice history."],
    ],
  },
  {
    slug: "graphic-design-invoice-template",
    group: "profession",
    name: "Graphic designer",
    title: "Graphic Design Invoice Template: Free PDF Download | Kova",
    description: "Free graphic design invoice template. Itemise concepts, revisions and deliverables, add your logo and download a professional PDF. No sign-up needed.",
    h1: "Graphic design invoice template",
    lede: "An invoice that looks as considered as your design work. Itemise concepts, revisions and deliverables, add your own logo and brand colour, and download a crisp PDF.",
    cta: "Create a design invoice",
    blurb: "Itemise concepts, revision rounds and deliverables.",
    preset: { currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 14,
      notes: "Thank you! Full usage rights for the final logo transfer to the client on receipt of full payment.",
      items: [["Logo design: 3 initial concepts + 2 revision rounds", 1, 900], ["Brand guidelines (PDF, 12 pages)", 1, 600], ["Additional revision rounds", 2, 80]] },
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
        <p>Your invoice is part of your client experience. With Kova you can add your logo, and with Pro, set your own brand colour so it matches the rest of your work.</p>`],
      ["Show revisions clearly to avoid disputes", `
        <p>Scope creep is the biggest source of unpaid design hours. List the revision rounds included in the fee as part of the main line ("…+ 2 revision rounds"), then bill extra rounds on a separate line at your agreed rate. Clients rarely dispute extras that were agreed in writing and shown clearly.</p>`],
      ["Usage rights and source files", `
        <p>A common approach is to state on the invoice that <b>usage rights transfer on receipt of full payment</b>. This gives the client a good reason to pay on time. If you charge separately for editable source files or extended licences (e.g. resale or broadcast use), list them as their own line items.</p>
        <div class="callout">This isn't legal advice. Your contract or proposal should define rights in detail. The invoice should simply reflect what was agreed.</div>`],
    ],
    faq: [
      ["Should I charge a deposit for design work?", "Many designers take 30–50% upfront before starting, especially for branding projects. Send a deposit invoice first, then a final invoice that shows the deposit was already paid."],
      ["How should I bill extra revisions?", "Put them on a separate line, e.g. 'Additional revision round × 2', at the rate agreed in your proposal."],
      ["Can I add my own logo to the invoice?", "Yes. Upload a PNG, JPG or SVG in the editor and it appears on every invoice. Kova remembers it for next time."],
    ],
  },
  {
    slug: "photography-invoice-template",
    group: "profession",
    name: "Photographer",
    title: "Photography Invoice Template: Free & Printable PDF | Kova",
    description: "Free photography invoice template for shoots, editing, licensing and travel. Add your logo and download a professional PDF instantly. No account needed.",
    h1: "Photography invoice template",
    lede: "Invoice for shoots, editing, licensing and travel in one clean, professional document. Fill it in, preview it live, and download a PDF to send straight to your client.",
    cta: "Create a photography invoice",
    blurb: "Shoots, editing, image licensing and travel costs.",
    preset: { currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 14,
      notes: "Thank you for choosing me for your shoot! Images are licensed for the client's website and social media use.",
      items: [["Half-day shoot (4 hours), 12 June, client office", 1, 850], ["Editing & retouching (40 final images)", 1, 400], ["Travel (miles)", 60, 0.7]] },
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
      ["Should licensing be on the invoice?", "A short summary is useful, e.g. 'Licensed for web and social use, 2 years'. The full terms belong in your contract, but the invoice should match it."],
      ["When should I send a photography invoice?", "Send the booking-fee invoice when the client confirms, and the final invoice when you deliver the gallery. Some photographers require final payment before releasing full-resolution files."],
      ["Can I invoice in a different currency?", "Yes. Kova supports 26 currencies, so you can bill international clients in their own currency."],
    ],
  },
  {
    slug: "web-development-invoice-template",
    group: "profession",
    name: "Web developer",
    title: "Web Development Invoice Template: Free PDF Generator | Kova",
    description: "Free web development invoice template for milestones, hourly work, maintenance retainers and hosting costs. Download a professional PDF instantly.",
    h1: "Web development invoice template",
    lede: "Invoice for milestones, hourly development, maintenance retainers and third-party costs in one clear, professional document. Free, private and ready in a minute.",
    cta: "Create a web dev invoice",
    blurb: "Milestones, hourly dev work, retainers and hosting.",
    preset: { currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 14, notes: PAY_NOTE,
      items: [["Website design & build: milestone 2 of 3 (development)", 1, 2500], ["CMS setup & client training session", 1, 400], ["Hosting & domain, 12 months (reimbursable)", 1, 180]] },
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
      ["Should I charge a deposit for a website?", "Yes, it's standard practice. A 30–50% deposit before starting is common, and it filters out clients who aren't committed."],
      ["How do I invoice a monthly maintenance plan?", "Send an invoice with a single line such as 'Website care plan: June 2026' on the same date each month. With Kova Pro you can duplicate last month's invoice in one click."],
      ["Should hosting costs include a markup?", "That's your choice. Some developers pass costs on at cost, others add a small management fee. Whatever you do, keep it consistent with your contract."],
    ],
  },
  {
    slug: "consulting-invoice-template",
    group: "profession",
    name: "Consultant",
    title: "Consulting Invoice Template: Free Professional PDF | Kova",
    description: "Free consulting invoice template for hourly advice, day rates, workshops, retainers and expenses. Add PO numbers and download a polished PDF.",
    h1: "Consulting invoice template",
    lede: "A clean, corporate-ready invoice for hourly advice, day rates, workshops and retainers. Add the client's PO number and download a PDF their finance team will approve.",
    cta: "Create a consulting invoice",
    blurb: "Hourly advice, day rates, workshops and retainers.",
    preset: { currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 30,
      notes: "Thank you for the opportunity to work together. Payment terms: Net 30.",
      items: [["Strategy consulting (hours), May 2026", 12, 150], ["Leadership workshop facilitation (full day)", 1, 1800], ["Travel expenses (receipts attached)", 1, 245]] },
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
      ["What payment terms do consultants usually use?", "Net 30 is common with larger companies, and some insist on Net 45 or 60. For smaller clients, Net 14 is reasonable. Agree terms in your contract and show the due date on every invoice."],
      ["Where do I put the PO number?", "In the 'Reference / PO' field. It appears in the invoice header next to the invoice number and dates."],
      ["Should I attach a timesheet?", "If you bill hourly, it's good practice. It answers questions before they're asked and speeds up approval."],
    ],
  },
  {
    slug: "writer-invoice-template",
    group: "profession",
    name: "Writer & copywriter",
    title: "Freelance Writer Invoice Template: Free PDF | Kova",
    description: "Free invoice template for freelance writers and copywriters. Bill per article, per word or per hour, and download a professional PDF in seconds.",
    h1: "Invoice template for writers & copywriters",
    lede: "Bill per article, per word or per hour. List each piece by title, add your payment details and download a professional PDF ready to send to your editor or client.",
    cta: "Create a writing invoice",
    blurb: "Per-article, per-word or hourly writing work.",
    preset: { currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 30, notes: "Thank you! Payment due within 30 days of the invoice date.",
      items: [["Blog article (1,500 words): “How to choose a CRM”", 1, 350], ["Blog article (1,500 words): “10 onboarding emails that convert”", 1, 350], ["Website copy: homepage & about page", 1, 900]] },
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
      ["When should a writer send an invoice?", "Usually on delivery or acceptance of the piece. Check your publication's policy, since some pay on publication. For regular clients, a monthly invoice covering all pieces works well."],
      ["How do I invoice per word?", "Enter the word count as the quantity and your per-word rate as the rate, e.g. 1,500 × $0.20 = $300."],
      ["Can I include multiple articles on one invoice?", "Yes. Add a line for each piece. Kova calculates the total automatically."],
    ],
  },
  {
    slug: "cleaning-invoice-template",
    group: "profession",
    name: "Cleaning business",
    title: "Cleaning Invoice Template: Free for Cleaning Services | Kova",
    description: "Free cleaning services invoice template for regular cleans, deep cleans and supplies. Create and download a professional PDF invoice in a minute.",
    h1: "Cleaning services invoice template",
    lede: "Invoice regular and one-off cleans in a minute. List visits and extras, add your payment details, and send a professional PDF that helps you get paid on time.",
    cta: "Create a cleaning invoice",
    blurb: "Regular and one-off cleans, extras and supplies.",
    preset: { currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 7, notes: "Thank you for choosing us! Payment is due within 7 days.",
      items: [["Regular home clean, 3 hours (weekly visits: 2, 9, 16, 23 June)", 4, 90], ["Deep clean: kitchen & oven", 1, 120], ["Cleaning supplies", 1, 25]] },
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
        <p>For weekly or fortnightly clients, send one invoice at the end of each month listing every visit. Your clients get one payment to make, and you spend less time on admin. With Kova Pro you can save regular clients and duplicate last month's invoice in one click. Then you just change the dates.</p>`],
    ],
    faq: [
      ["Should I invoice after each clean or monthly?", "For one-off jobs, invoice right away. For regular clients, a single monthly invoice listing each visit is usually easier for both of you."],
      ["How do I charge for cleaning supplies?", "Either include them in your rate or add a separate 'Cleaning supplies' line. Be consistent and mention it in your quote."],
      ["What payment terms should a cleaner use?", "Short terms work best for small service businesses. 'Due within 7 days' or 'Due on receipt' are common."],
    ],
  },
  {
    slug: "contractor-invoice-template",
    group: "profession",
    name: "Contractor & trades",
    title: "Contractor Invoice Template: Labour & Materials | Free PDF | Kova",
    description: "Free contractor invoice template for builders and tradespeople. Separate labour and materials, add progress payments and download a professional PDF.",
    h1: "Contractor invoice template",
    lede: "For builders, renovators and tradespeople. Separate labour and materials, bill progress payments and download a professional PDF invoice on the spot.",
    cta: "Create a contractor invoice",
    blurb: "Labour, materials and progress payments.",
    preset: { currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 14, notes: "Thank you for your business. Payment due within 14 days of completion.",
      items: [["Labour: bathroom renovation (hours)", 32, 55], ["Materials: tiles, adhesive, grout, sealant", 1, 1240], ["Waste removal (skip hire)", 1, 280]] },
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
      ["Can I add a markup to materials?", "Yes, many contractors add a handling markup to materials. Whatever you do, it should match what you quoted."],
      ["Should I invoice before the job is finished?", "For bigger jobs, yes: a deposit plus progress payments at agreed stages is standard and protects your cash flow."],
      ["Do I need to show tax separately?", "If you're registered for sales tax, VAT or GST where you work, show it as a separate line. Kova lets you set the tax label and rate."],
    ],
  },

  // ───────────────────────────── COUNTRY / TAX ─────────────────────────────
  {
    slug: "uk-vat-invoice-template",
    group: "country",
    name: "UK VAT invoice",
    title: "UK VAT Invoice Template: HMRC-Ready Free PDF | Kova",
    description: "Free UK VAT invoice template with 20% VAT, VAT number and all the details HMRC requires. Create and download a professional PDF in pounds sterling.",
    h1: "UK VAT invoice template",
    lede: "Create a VAT invoice with all the details HMRC expects: VAT number, rates and totals in pounds sterling. Fill it in, check the preview and download a PDF.",
    cta: "Create a UK VAT invoice",
    blurb: "20% VAT, VAT number and HMRC-required details.",
    preset: { currency: "GBP", taxLabel: "VAT", taxRate: 20, dueDays: 30, notes: "Thank you for your business. Payment terms: 30 days.",
      payment: "Bank: \nSort code: \nAccount number: ",
      items: [["Consultancy services, May 2026 (hours)", 10, 95], ["Report preparation", 1, 450]] },
    sections: [
      ["What a full UK VAT invoice must include", `
        <p>If you're VAT-registered and sell to other VAT-registered businesses, HMRC requires a valid VAT invoice. A full VAT invoice must show:</p>
        <ul>
          <li>A <b>unique, sequential invoice number</b></li>
          <li>Your <b>business name and address</b></li>
          <li>Your <b>VAT registration number</b> (add it in the "Tax / VAT number" field)</li>
          <li>The <b>invoice date</b>, and the time of supply (tax point) if it's different</li>
          <li>The <b>customer's name or trading name and address</b></li>
          <li>A <b>description</b> of the goods or services</li>
          <li>For each item: the <b>quantity, unit price excluding VAT, the VAT rate</b> and the amount</li>
          <li>The <b>total excluding VAT</b>, the <b>total VAT</b>, and any discount</li>
        </ul>
        <p>Kova lays all of this out for you. Add your VAT number in "Your business" and set the VAT rate in the Items section.</p>`],
      ["UK VAT rates", `
        <table><thead><tr><th>Rate</th><th>%</th><th>Applies to (examples)</th></tr></thead><tbody>
          <tr><td>Standard</td><td>20%</td><td>Most goods and services</td></tr>
          <tr><td>Reduced</td><td>5%</td><td>e.g. domestic energy, children's car seats</td></tr>
          <tr><td>Zero</td><td>0%</td><td>e.g. most food, books, children's clothes</td></tr>
        </tbody></table>
        <p>If one invoice contains items at different VAT rates, create separate invoices per rate in Kova, or check HMRC guidance on showing mixed rates.</p>`],
      ["Simplified invoices and not being VAT-registered", `
        <p>For retail sales of <b>£250 or less</b> (including VAT), you can issue a simplified VAT invoice with fewer details. If you're <b>not VAT-registered</b>, you must not charge VAT or show a VAT number. Just issue a normal invoice with no VAT line, and leave the tax rate empty in Kova.</p>
        <div class="callout">Rules change, and this page is a summary, not tax advice. Always check the latest guidance on <a href="https://www.gov.uk/invoicing-and-taking-payment-from-customers/invoices-what-they-must-include" rel="noopener">GOV.UK</a>.</div>`],
    ],
    faq: [
      ["When do I have to register for VAT in the UK?", "You must register if your VAT-taxable turnover goes over the threshold (£90,000 in a rolling 12-month period, as of 2024), or if you expect it to within the next 30 days. You can also register voluntarily below the threshold."],
      ["Can I charge VAT if I'm not registered?", "No. Only VAT-registered businesses can charge VAT. If you're not registered, issue an invoice without VAT."],
      ["Can I issue a UK VAT invoice in a foreign currency?", "Yes, but HMRC requires the total VAT to also be shown in pounds sterling. Add the sterling VAT amount in the notes if you invoice in another currency."],
      ["How long must I keep VAT invoices?", "HMRC generally requires VAT records to be kept for at least 6 years. Kova stores invoices in your browser, so always keep the PDFs you send."],
    ],
  },
  {
    slug: "eu-vat-invoice-template",
    group: "country",
    name: "EU VAT & reverse charge",
    title: "EU VAT Invoice Template with Reverse Charge: Free PDF | Kova",
    description: "Free EU VAT invoice template for cross-border B2B services, including reverse charge wording, VAT numbers and euro amounts. Download a PDF in seconds.",
    h1: "EU VAT invoice template (with reverse charge)",
    lede: "Invoice business clients across the EU correctly, with both VAT numbers, reverse charge wording and euro totals. Built for freelancers and agencies selling cross-border.",
    cta: "Create an EU VAT invoice",
    blurb: "Cross-border B2B services with reverse charge.",
    preset: { currency: "EUR", taxLabel: "VAT", taxRate: 0, dueDays: 30,
      notes: "Reverse charge: VAT to be accounted for by the recipient (Article 196, Council Directive 2006/112/EC).\nCustomer VAT number: ",
      items: [["Software development services, May 2026 (days)", 8, 550], ["UX audit & recommendations report", 1, 1200]] },
    sections: [
      ["What an EU VAT invoice must include", `
        <p>The EU VAT Directive (Article 226) sets out what a VAT invoice must contain in every member state. The main items:</p>
        <ul>
          <li>Date of issue and a <b>unique sequential number</b></li>
          <li>Your <b>VAT identification number</b></li>
          <li>The <b>customer's VAT number</b> where they're liable for the VAT (e.g. reverse charge)</li>
          <li>Full <b>names and addresses</b> of you and your customer</li>
          <li>The quantity and nature of goods, or the extent and nature of services</li>
          <li>The date of supply, if different from the invoice date</li>
          <li>Taxable amount per rate, unit price excluding VAT, any discounts</li>
          <li>The <b>VAT rate and amount</b>, or the reason no VAT is charged (e.g. "Reverse charge")</li>
        </ul>`],
      ["Reverse charge for cross-border B2B services", `
        <p>When a VAT-registered business in one EU country sells most services to a VAT-registered business in another EU country, the customer usually accounts for the VAT in their own country. This is the <b>reverse charge</b>. Your invoice then:</p>
        <ol>
          <li>shows <b>no VAT</b> (0%),</li>
          <li>includes <b>both your VAT number and your customer's</b>, and</li>
          <li>states <b>"Reverse charge"</b>. Kova's template adds standard wording referencing Article 196 of the VAT Directive.</li>
        </ol>
        <p>Check your customer's VAT number on the European Commission's free <a href="https://ec.europa.eu/taxation_customs/vies/" rel="noopener">VIES</a> service before invoicing. You'll usually also report these sales in an EC Sales List (recapitulative statement).</p>`],
      ["Domestic invoices and national e-invoicing rules", `
        <p>Standard VAT rates range from 17% (Luxembourg) to 27% (Hungary). For domestic sales, set the rate that applies in your country.</p>
        <div class="callout warn">A growing number of EU countries require domestic invoices to be issued through certified software or a government e-invoicing system, for example <b>Portugal</b> (AT-certified software), <b>Italy</b> (SdI), <b>Poland</b> (KSeF) and <b>Belgium</b> (structured B2B e-invoices). Kova is best suited to cross-border invoices and to countries without such mandates. Check your local rules or ask an accountant.</div>`],
    ],
    faq: [
      ["What does 'reverse charge' mean on an invoice?", "It means you don't charge VAT, and your business customer accounts for it in their own country instead. It typically applies to B2B services sold between EU member states."],
      ["Do I need my customer's VAT number?", "Yes. For a reverse-charge invoice you need a valid VAT number for your customer. Check it on the EU's VIES service first."],
      ["Does reverse charge apply to consumers?", "No. If your customer isn't VAT-registered (a consumer), different rules apply, and for many services you'll charge VAT. Special rules (e.g. OSS) apply to digital services sold to consumers."],
      ["Can I use this template for invoices inside Portugal or Italy?", "Usually not for official domestic invoices. Those countries require certified invoicing software or national e-invoicing. Kova is ideal for cross-border work and for countries without such mandates."],
    ],
  },
  {
    slug: "australia-tax-invoice-template",
    group: "country",
    name: "Australian tax invoice",
    title: "Australian Tax Invoice Template (GST): Free PDF | Kova",
    description: "Free Australian tax invoice template with 10% GST, ABN and everything the ATO requires. Create and download a professional PDF in Australian dollars.",
    h1: "Australian tax invoice template (GST)",
    lede: "Create a tax invoice with your ABN and 10% GST shown the way the ATO expects. Fill it in, preview it live and download a professional PDF in Australian dollars.",
    cta: "Create an Australian tax invoice",
    blurb: "10% GST, ABN and ATO requirements.",
    preset: { currency: "AUD", docTitle: "Tax Invoice", taxLabel: "GST", taxRate: 10, dueDays: 14, notes: "Thank you for your business! Payment due within 14 days.",
      payment: "Account name: \nBSB: \nAccount number: ",
      items: [["Bookkeeping services, May 2026 (hours)", 8, 85], ["BAS preparation", 1, 350]] },
    sections: [
      ["What an Australian tax invoice must include", `
        <p>If you're registered for GST, your customers need a <b>tax invoice</b> to claim GST credits. According to the ATO, a tax invoice must show:</p>
        <ul>
          <li>That it's intended to be a <b>tax invoice</b>. Kova's template is titled "Tax Invoice".</li>
          <li>The <b>seller's identity</b> and <b>ABN</b> (add your ABN in the "Tax / VAT number" field)</li>
          <li>The <b>date</b> of issue</li>
          <li>A <b>brief description</b> of the items sold, including quantity and price</li>
          <li>The <b>GST amount</b> payable (if any)</li>
          <li>The extent to which each sale is taxable</li>
          <li>For sales of <b>$1,000 or more</b>: the buyer's identity or ABN</li>
        </ul>`],
      ["When you need to issue one", `
        <p>If a customer asks for a tax invoice on a taxable sale of more than $82.50 (including GST), you must give them one within 28 days. Many businesses simply issue tax invoices for every sale.</p>
        <p>You must register for GST once your GST turnover reaches <b>$75,000</b> or more ($150,000 for non-profits). Taxi and ride-share drivers must register regardless of turnover.</p>`],
      ["Not registered for GST?", `
        <p>If you're not registered, you can't charge GST and shouldn't call your document a "tax invoice". Change the document type to "Invoice", leave the tax rate empty, and include your ABN.</p>
        <div class="callout">This page is a summary, not tax advice. See the <a href="https://www.ato.gov.au/businesses-and-organisations/gst-excise-and-indirect-taxes/gst/tax-invoices" rel="noopener">ATO's tax invoice guidance</a> for full details.</div>`],
    ],
    faq: [
      ["What's the difference between an invoice and a tax invoice in Australia?", "A tax invoice is issued by a GST-registered business and contains the details the ATO requires so the buyer can claim GST credits. If you're not GST-registered, you issue a regular invoice."],
      ["What GST rate do I use?", "The standard GST rate in Australia is 10%. Some items are GST-free (e.g. most basic food and some health and education services)."],
      ["Do I need the customer's ABN on the invoice?", "Only for tax invoices of $1,000 or more, where you must show the buyer's identity or ABN."],
    ],
  },
  {
    slug: "us-invoice-template",
    group: "country",
    name: "US invoice & sales tax",
    title: "US Invoice Template with Sales Tax: Free PDF | Kova",
    description: "Free US invoice template for freelancers and small businesses. Add sales tax if it applies, set Net 30 terms and download a professional PDF in dollars.",
    h1: "US invoice template with sales tax",
    lede: "A clean invoice in US dollars for freelancers, contractors and small businesses. Add state sales tax only if it applies, set your terms, and download a professional PDF.",
    cta: "Create a US invoice",
    blurb: "USD invoices with optional state sales tax.",
    preset: { currency: "USD", taxLabel: "Sales tax", taxRate: "", dueDays: 30, notes: "Thank you for your business! Payment terms: Net 30.",
      payment: "ACH / wire: \nRouting number: \nAccount number: ",
      items: [["Marketing consulting, May 2026 (hours)", 15, 120], ["Campaign landing page design", 1, 950]] },
    sections: [
      ["Sales tax in the US: does it apply to you?", `
        <p>The US has no national VAT. Instead, <b>sales tax is set by each state</b> (and often by cities and counties too). Five states have no statewide sales tax: <b>Alaska, Delaware, Montana, New Hampshire and Oregon</b>, although some Alaskan localities do charge one.</p>
        <p>Many states don't tax most <b>services</b>, so many freelancers and consultants don't charge sales tax at all. Physical goods and some services (and, in many states, digital products) are taxable. If you're unsure, check your state's department of revenue.</p>
        <p>If sales tax doesn't apply, leave the tax rate empty in Kova and no tax line is shown.</p>`],
      ["What to include on a US invoice", `
        <ul>
          <li>Your business name, address and contact details</li>
          <li>Your client's name and billing address</li>
          <li>A unique invoice number, invoice date and due date</li>
          <li>Itemised products or services with quantities and rates</li>
          <li>Sales tax as a separate line, if you collect it</li>
          <li>Payment terms (e.g. Net 30) and how to pay: ACH, check, card or PayPal</li>
        </ul>`],
      ["Tax forms freelancers should know about", `
        <p>Business clients often ask independent contractors for a <b>Form W-9</b> so they can report what they paid you to the IRS. You don't put your Social Security number on the invoice itself. Many freelancers use an EIN instead to keep their SSN private.</p>
        <div class="callout">This is general information, not tax advice. Consult a tax professional about your situation.</div>`],
    ],
    faq: [
      ["Do I need to charge sales tax on services?", "Often not, since many states exempt most services, but it varies. Check your state's department of revenue rules for your specific service."],
      ["What does Net 30 mean?", "Payment is due 30 days after the invoice date. Kova sets the due date automatically and shows it on the invoice."],
      ["Should I put my SSN on an invoice?", "No. Never put your Social Security number on an invoice. If a client needs a taxpayer ID for their records, provide it on a W-9, or get a free EIN from the IRS to use instead."],
    ],
  },

  // ───────────────────────────── GUIDES ─────────────────────────────
  {
    slug: "how-to-write-an-invoice",
    group: "guide",
    name: "How to write an invoice",
    title: "How to Write an Invoice: Step-by-Step Guide + Free Template | Kova",
    description: "Learn how to write an invoice step by step: what to include, how to number it, payment terms and how to send it. Plus a free invoice template.",
    h1: "How to write an invoice (step by step)",
    lede: "Everything a professional invoice needs, in nine simple steps, plus a free template that does the formatting and maths for you.",
    cta: "Open the free template",
    blurb: "A 9-step guide to writing a professional invoice.",
    preset: { currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 14, notes: PAY_NOTE,
      items: [["Describe the product or service you provided", 1, 500]] },
    sections: [
      ["The 9 steps", `
        <ol>
          <li><b>Add your business details.</b> Your name or business name, address, email and phone. Add your logo to look established.</li>
          <li><b>Add your client's details.</b> Their company name, the contact who handles payment, and their billing address.</li>
          <li><b>Give it a unique invoice number.</b> Use a sequential format such as INV-0001, INV-0002. Never reuse a number.</li>
          <li><b>Set the invoice date and due date.</b> The due date should reflect your payment terms (e.g. 14 or 30 days).</li>
          <li><b>Add the client's reference.</b> If they gave you a purchase order (PO) number, include it.</li>
          <li><b>List what you're charging for.</b> One line per product, service or milestone, with a clear description, quantity and rate.</li>
          <li><b>Add tax and discounts.</b> Show VAT, GST or sales tax as a separate line, only if you're registered to charge it.</li>
          <li><b>Explain how to pay.</b> Bank details, a payment link, PayPal, whatever's easiest for your client.</li>
          <li><b>Add a short note and send it.</b> Thank the client, save it as a PDF, and email it with a short, friendly message.</li>
        </ol>`],
      ["Common invoice mistakes", `
        <ul>
          <li><b>No due date</b>, which makes the invoice easy to put off.</li>
          <li><b>Vague descriptions</b> such as "Services", which trigger questions and delay approval.</li>
          <li><b>Missing PO numbers</b>, which mean many companies can't process the invoice.</li>
          <li><b>Charging tax you're not registered for</b>, which you're not allowed to do in most countries.</li>
          <li><b>Duplicate invoice numbers</b>, which confuse both your records and the client's.</li>
        </ul>`],
      ["How to email an invoice", `
        <p>Keep the email short: "Hi Sam, please find attached invoice INV-0042 for the May consulting work, due on 14 June. Payment details are on the invoice. Thanks!" Use the invoice number in the subject line so it's easy to find later.</p>`],
    ],
    faq: [
      ["What is the minimum an invoice must contain?", "At minimum: your details, your client's details, a unique invoice number, the date, a description of what you're charging for, the amount due, and how to pay. Some countries require extra details, such as VAT numbers."],
      ["Can I write an invoice in Word or Excel?", "You can, but you'll have to handle the formatting, numbering and calculations yourself. A generator like Kova does that automatically and produces a clean PDF."],
      ["Should invoices be sent as PDFs?", "Yes. PDFs look the same on every device, can't be accidentally edited, and are what most accounts teams expect."],
    ],
  },
  {
    slug: "proforma-invoice-template",
    group: "guide",
    name: "Proforma invoice",
    title: "Proforma Invoice Template: Free PDF + What It Is | Kova",
    description: "Free proforma invoice template. Learn what a proforma invoice is, when to use one, and how it differs from a regular or commercial invoice. Download a PDF.",
    h1: "Proforma invoice template",
    lede: "Send clients a clear preview of what they'll be charged before the work is done or the goods are shipped. Create and download a proforma invoice in a minute.",
    cta: "Create a proforma invoice",
    blurb: "A preliminary bill before work or delivery.",
    preset: { currency: "USD", docTitle: "Proforma Invoice", taxLabel: "Tax", taxRate: "", dueDays: 7,
      notes: "This is a proforma invoice and not a demand for payment or a tax invoice. A final invoice will be issued on delivery.",
      items: [["Handmade ceramic mugs (set of 6)", 20, 48], ["Packaging & palletising", 1, 85], ["Shipping (estimated)", 1, 240]] },
    sections: [
      ["What is a proforma invoice?", `
        <p>A <b>proforma invoice</b> is a preliminary bill sent <b>before</b> goods are delivered or work is completed. It tells the buyer exactly what they'll be charged, so they can approve the purchase, arrange payment in advance, or apply for an import licence or letter of credit.</p>
        <p>It is <b>not</b> a demand for payment and not a tax invoice, so it isn't recorded as a sale in your accounts. Once the goods ship or the work is done, you issue a normal (final) invoice.</p>`],
      ["When to use one", `
        <ul>
          <li>The client needs a document to get <b>internal approval</b> or a purchase order.</li>
          <li>You require <b>payment in advance</b> before starting or shipping.</li>
          <li>An international buyer needs it for <b>import paperwork</b> or financing.</li>
          <li>Prices or quantities may still change and you want to <b>confirm the details</b> first.</li>
        </ul>`],
      ["Proforma vs. quote vs. final invoice", `
        <table><thead><tr><th>Document</th><th>Purpose</th><th>Legally binding demand for payment?</th></tr></thead><tbody>
          <tr><td>Quote / estimate</td><td>Offer a price before the client agrees</td><td>No</td></tr>
          <tr><td>Proforma invoice</td><td>Confirm the agreed sale before delivery</td><td>No</td></tr>
          <tr><td>Invoice</td><td>Request payment after delivery</td><td>Yes</td></tr>
        </tbody></table>
        <p>In Kova, set <b>Document type → Proforma Invoice</b>. When the deal completes, change it back to "Invoice" and give it a final invoice number.</p>`],
    ],
    faq: [
      ["Is a proforma invoice legally binding?", "Generally no. It's a good-faith estimate of the final invoice and not a demand for payment. Terms agreed in your contract or purchase order are what bind both sides."],
      ["Can I claim VAT on a proforma invoice?", "No. A proforma invoice isn't a VAT or tax invoice. The buyer needs the final invoice to reclaim tax."],
      ["Should a proforma invoice have an invoice number?", "It can have a reference number, but many businesses use a separate sequence (e.g. PF-001) so it doesn't break the numbering of their real invoices."],
    ],
  },
  {
    slug: "invoice-payment-terms",
    group: "guide",
    name: "Payment terms (Net 30)",
    title: "Invoice Payment Terms Explained: Net 30, Net 15, Due on Receipt | Kova",
    description: "What do Net 30, Net 15, 2/10 Net 30 and due on receipt mean? A plain-English guide to invoice payment terms, late fees and how to get paid faster.",
    h1: "Invoice payment terms explained",
    lede: "Net 30, 2/10 Net 30, due on receipt: what each term means, which to choose, and how to word late payment terms so you get paid on time.",
    cta: "Create an invoice with Net 30",
    blurb: "Net 30, Net 15, due on receipt and late fees.",
    preset: { currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 30, notes: "Payment terms: Net 30. Payment is due within 30 days of the invoice date.",
      items: [["Services rendered, May 2026", 1, 2000]] },
    sections: [
      ["Common payment terms", `
        <table><thead><tr><th>Term</th><th>Meaning</th></tr></thead><tbody>
          <tr><td><b>Due on receipt</b></td><td>Pay as soon as the invoice arrives</td></tr>
          <tr><td><b>Net 7 / 14 / 15</b></td><td>Pay within 7, 14 or 15 days of the invoice date</td></tr>
          <tr><td><b>Net 30</b></td><td>Pay within 30 days of the invoice date (the most common B2B term)</td></tr>
          <tr><td><b>Net 60 / 90</b></td><td>Pay within 60 or 90 days, often demanded by large companies</td></tr>
          <tr><td><b>2/10 Net 30</b></td><td>2% discount if paid within 10 days, otherwise the full amount within 30</td></tr>
          <tr><td><b>EOM</b></td><td>Due at the end of the month the invoice is issued</td></tr>
          <tr><td><b>CIA / CWO</b></td><td>Cash in advance / cash with order: pay before work starts</td></tr>
        </tbody></table>`],
      ["Which terms should you choose?", `
        <p>Shorter terms get you paid sooner, but large clients may only accept their standard terms. A good rule of thumb:</p>
        <ul>
          <li><b>Individuals and small clients:</b> due on receipt, or 7–14 days.</li>
          <li><b>Businesses:</b> Net 14 or Net 30.</li>
          <li><b>Large corporations:</b> expect Net 30–60, and negotiate before you start, not after you invoice.</li>
        </ul>
        <p>Always write the actual <b>due date</b> on the invoice, not just "Net 30". Kova does this automatically.</p>`],
      ["Late fees and your legal rights", `
        <p>State any late fee in your contract <i>and</i> on the invoice, e.g. "Late payments incur interest of 1.5% per month." Some countries give businesses rights by law:</p>
        <ul>
          <li><b>UK:</b> for B2B debts, you can claim statutory interest of 8% above the Bank of England base rate, plus fixed compensation of £40–£100 per invoice, under the Late Payment of Commercial Debts (Interest) Act.</li>
          <li><b>EU:</b> under the Late Payment Directive, B2B payment terms generally may not exceed 60 days unless expressly agreed and not grossly unfair. Statutory interest of at least 8 percentage points above the ECB reference rate applies, plus a minimum of €40 compensation.</li>
        </ul>
        <div class="callout">This is a general summary, not legal advice. Check the rules in your country.</div>`],
    ],
    faq: [
      ["Does Net 30 include weekends?", "Yes. Net 30 means 30 calendar days from the invoice date, not 30 business days."],
      ["Does Net 30 start from the invoice date or delivery date?", "Usually from the invoice date, unless your contract says otherwise. That's why it's best to invoice as soon as you deliver."],
      ["What does 2/10 Net 30 mean?", "The client can take a 2% discount if they pay within 10 days. Otherwise, the full amount is due within 30 days."],
      ["How do I set payment terms in Kova?", "Set the due date in 'Invoice details' and add your terms to the notes. Opening this template pre-fills Net 30 for you."],
    ],
  },
];

// Order here = order on the /templates/ hub.
export const pages = [...batch1, ...professions2, ...batch2];

export const groups = {
  profession: "Invoice templates by profession",
  country: "Invoice templates by country & tax",
  document: "Receipts, quotes & other documents",
  guide: "Invoicing guides",
};
