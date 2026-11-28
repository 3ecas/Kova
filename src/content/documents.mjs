// Other document types: receipts, quotes, estimates, proforma, commercial and deposit invoices.
// Fields are documented in ./index.mjs.

export default [
{
  slug: "proforma-invoice-template",
  name: "Proforma invoice",
  title: "Proforma Invoice Template: Free PDF + What It Is | Kova",
  description: "Free proforma invoice template. Learn what a proforma invoice is, when to use one, and how it differs from a regular or commercial invoice. Download a PDF.",
  h1: "Proforma invoice template",
  lede: "Send clients a clear preview of what they'll be charged before the work is done or the goods are shipped. Create and download a proforma invoice in a minute.",
  cta: "Create a proforma invoice",
  blurb: "A preliminary bill before work or delivery.",
  preset: {
    currency: "USD", docTitle: "Proforma Invoice", taxLabel: "Tax", taxRate: "", dueDays: 7, notes: "This is a proforma invoice and not a demand for payment or a tax invoice. A final invoice will be issued on delivery.",
    items: [
      ["Handmade ceramic mugs (set of 6)", 20, 48],
      ["Packaging & palletising", 1, 85],
      ["Shipping (estimated)", 1, 240],
    ],
  },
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
    ["Is a proforma invoice legally binding?",
     "Generally no. It's a good-faith estimate of the final invoice and not a demand for payment. Terms agreed in your contract or purchase order are what bind both sides."],
    ["Can I claim VAT on a proforma invoice?",
     "No. A proforma invoice isn't a VAT or tax invoice. The buyer needs the final invoice to reclaim tax."],
    ["Should a proforma invoice have an invoice number?",
     "It can have a reference number, but many businesses use a separate sequence (e.g. PF-001) so it doesn't break the numbering of their real invoices."],
  ],
},
{
  slug: "receipt-template",
  name: "Receipt",
  title: "Free Receipt Template: Create a Payment Receipt PDF | Kova",
  description: "Free receipt template. Create a professional payment receipt with your logo, items, tax and payment method, and download a PDF in seconds. No sign-up.",
  h1: "Free receipt template",
  lede: "Give customers proof of payment in seconds. Create a clean, professional receipt with your logo, what they bought and how they paid, and download it as a PDF.",
  cta: "Create a receipt",
  blurb: "Proof of payment with items and method.",
  preset: {
    currency: "USD", docTitle: "Receipt", taxLabel: "Tax", taxRate: "", dueDays: 0, notes: "Paid in full by card. Thank you!",
    items: [
      ["Yoga class pass: 10 classes", 1, 120],
      ["Mat rental", 1, 10],
    ],
  },
  sections: [
    ["What to include on a receipt", `
        <ul>
          <li>Your <b>business name and contact details</b></li>
          <li>A <b>receipt number</b> and the <b>date paid</b></li>
          <li>The <b>customer's name</b> (optional for small retail sales)</li>
          <li>What was bought: <b>items, quantities and prices</b></li>
          <li><b>Tax</b> charged, if any</li>
          <li><b>Payment method</b>: cash, card, bank transfer, PayPal</li>
          <li>The <b>total paid</b></li>
        </ul>
        <p>In Kova, choose <b>Document type → Receipt</b>. The due date is hidden and the total is labelled "Amount paid".</p>`],
    ["Receipts for invoices that were paid", `
        <p>If you already sent an invoice, you can send a receipt once it's paid, referencing the invoice number (e.g. "Payment for invoice INV-0042"). With Kova Pro, you can also mark an invoice as <b>Paid</b> in your history, which adds a "PAID" stamp to the PDF.</p>
        <p>Not sure which document you need? Read <a href="../invoice-vs-receipt/">invoice vs. receipt</a>.</p>`],
  ],
  faq: [
    ["Is a receipt the same as an invoice?",
     "No. An invoice requests payment; a receipt confirms payment was received."],
    ["Do I need to give customers a receipt?",
     "Customers often need one for expenses or warranties, and some countries require receipts for certain sales. It's good practice either way."],
    ["Can I make a receipt for a cash payment?",
     "Yes. Set the payment method to cash in the notes."],
  ],
},
{
  slug: "quote-template",
  name: "Quote",
  title: "Free Quote Template: Create a Professional Price Quote PDF | Kova",
  description: "Free quote template. Send customers a professional price quote with items, tax, validity date and terms, and turn it into an invoice when accepted.",
  h1: "Free quote template",
  lede: "Win more jobs with a professional, itemised quote. Set a validity date, add your terms, and turn it into an invoice in seconds once the customer says yes.",
  cta: "Create a quote",
  blurb: "Fixed-price quotes with a validity date.",
  preset: {
    currency: "USD", docTitle: "Quote", taxLabel: "Tax", taxRate: "", dueDays: 30, notes: "This quote is valid for 30 days. A 30% deposit is required to schedule the work. Prices include all labour and materials listed.",
    items: [
      ["Kitchen renovation: labour (est. 8 days)", 1, 4800],
      ["Cabinets & worktops (supplied & fitted)", 1, 6200],
      ["Electrical & plumbing alterations", 1, 1350],
    ],
  },
  sections: [
    ["What to include in a quote", `
        <ul>
          <li>A <b>quote number</b> and date</li>
          <li><b>Itemised prices</b> for labour, materials and anything else included</li>
          <li><b>What's not included</b>, to avoid scope disputes later</li>
          <li>A <b>validity date</b> ("Valid until"), since prices for materials change</li>
          <li><b>Payment terms</b>: deposit, staged payments, final balance</li>
          <li>How the customer can <b>accept</b> (reply by email, sign and return)</li>
        </ul>
        <p>In Kova, choose <b>Document type → Quote</b>. The due date becomes "Valid until".</p>`],
    ["From quote to invoice", `
        <p>When the customer accepts, change the document type to <b>Invoice</b>, update the dates, and send it. With Kova Pro, duplicate the quote from your history so you keep both versions on file.</p>
        <p>Not sure whether to send a quote or an estimate? A quote is a <b>fixed price</b>; an <a href="../estimate-template/">estimate</a> is an <b>approximate</b> one.</p>`],
  ],
  faq: [
    ["Is a quote legally binding?",
     "Once the customer accepts it, a quote can form part of a contract, so make sure it's accurate. This isn't legal advice."],
    ["How long should a quote be valid?",
     "14–30 days is common. Shorter if material prices are volatile."],
    ["Can I convert a quote into an invoice?",
     "Yes. Change the document type to 'Invoice' in Kova and update the dates."],
  ],
},
{
  slug: "estimate-template",
  name: "Estimate",
  title: "Free Estimate Template: Job & Project Estimate PDF | Kova",
  description: "Free estimate template for contractors, freelancers and agencies. Give customers an itemised cost estimate and download a professional PDF instantly.",
  h1: "Free estimate template",
  lede: "Give customers an itemised, approximate price before you start, then invoice the actual cost when the job is done. Professional and ready in a minute.",
  cta: "Create an estimate",
  blurb: "Approximate pricing before work starts.",
  preset: {
    currency: "USD", docTitle: "Estimate", taxLabel: "Tax", taxRate: "", dueDays: 30, notes: "This is an estimate based on the information available. The final price may vary by up to 10%. Any additional work will be agreed with you first.",
    items: [
      ["Garden landscaping: labour (est. 5 days)", 5, 380],
      ["Materials: paving, gravel, edging (est.)", 1, 1650],
      ["Plants & turf (est.)", 1, 720],
    ],
  },
  sections: [
    ["Estimate vs. quote", `
        <table><thead><tr><th></th><th>Estimate</th><th>Quote</th></tr></thead><tbody>
          <tr><td>Price</td><td>Approximate</td><td>Fixed</td></tr>
          <tr><td>Best for</td><td>Uncertain scope (repairs, renovations)</td><td>Well-defined jobs</td></tr>
          <tr><td>Final invoice</td><td>May differ (within a stated range)</td><td>Should match the quote</td></tr>
        </tbody></table>`],
    ["Writing an estimate customers trust", `
        <ul>
          <li>Mark uncertain items as estimates ("est.") and explain what could change.</li>
          <li>State a <b>range or tolerance</b>, e.g. "final price may vary by up to 10%".</li>
          <li>Promise to <b>agree extra work before doing it</b>.</li>
          <li>Set a validity date, since material prices change.</li>
        </ul>
        <p>In Kova, choose <b>Document type → Estimate</b>. When the job is finished, change it to <b>Invoice</b> with the actual amounts.</p>`],
  ],
  faq: [
    ["Can the final invoice be higher than the estimate?",
     "It can, which is why a stated range helps. Agree any significant increase with the customer before doing the extra work."],
    ["Should I charge for estimates?",
     "Most businesses provide them free; some charge for complex surveys and deduct the fee if the customer goes ahead."],
    ["How do I turn an estimate into an invoice?",
     "Change the document type to 'Invoice', update quantities and prices to the actuals, and send."],
  ],
},
{
  slug: "commercial-invoice-template",
  name: "Commercial invoice",
  title: "Commercial Invoice Template for Export & Customs: Free PDF | Kova",
  description: "Free commercial invoice template for international shipping and customs. Add HS codes, country of origin, Incoterms and weights. Download a PDF.",
  h1: "Commercial invoice template",
  lede: "Ship internationally with the details customs needs: HS codes, country of origin, Incoterms and package weights, on a clear, professional PDF.",
  cta: "Create a commercial invoice",
  blurb: "Export & customs: HS codes, origin, Incoterms.",
  preset: {
    currency: "USD", docTitle: "Commercial Invoice", taxLabel: "Tax", taxRate: "", dueDays: 30, notes: `Incoterms: DAP New York
Reason for export: Sale
Country of origin: Portugal
Packages: 2 cartons, gross weight 18 kg
I declare that the information on this invoice is true and correct.`,
    items: [
      ["Handmade cork wallets, HS 4602.19, origin PT", 50, 24],
      ["Ceramic serving bowls, HS 6912.00, origin PT", 20, 38],
    ],
  },
  sections: [
    ["What is a commercial invoice?", `
        <p>A <b>commercial invoice</b> is the main document customs authorities use to clear goods and calculate duties and taxes when shipping internationally. It's both a bill to the buyer and a declaration of the shipment's contents and value. Couriers usually require one for any non-document international shipment.</p>`],
    ["What to include", `
        <ul>
          <li><b>Exporter (seller)</b> and <b>importer/consignee</b> names, addresses and contact details, plus tax/EORI numbers where required</li>
          <li><b>Invoice number and date</b></li>
          <li>A <b>detailed description</b> of each item: what it is and what it's made of</li>
          <li>The <b>HS (Harmonized System) code</b> for each item</li>
          <li><b>Country of origin</b> of each item</li>
          <li><b>Quantity, unit value and total value</b>, plus the <b>currency</b></li>
          <li><b>Incoterms</b> (e.g. EXW, DAP, DDP), which define who pays shipping, duties and insurance</li>
          <li><b>Reason for export</b> (sale, sample, repair, gift)</li>
          <li><b>Number of packages and weights</b></li>
          <li>A <b>signed declaration</b> that the information is correct</li>
        </ul>
        <p>In Kova, set <b>Document type → Commercial Invoice</b>, put HS codes and origin in each item description, and the shipping details in the notes.</p>
        <div class="callout">Customs requirements vary by country and carrier. Some carriers also require their own forms, so check before you ship.</div>`],
  ],
  faq: [
    ["What's the difference between a commercial and a proforma invoice?",
     "A proforma is sent before the sale is final (e.g. for prepayment or import licences). The commercial invoice accompanies the actual shipment and is used for customs clearance."],
    ["Where do I find HS codes?",
     "Use your country's customs tariff lookup (e.g. the EU's TARIC or the US HTS). The first 6 digits are the same worldwide."],
    ["Do I need to sign a commercial invoice?",
     "Usually yes. Print it and sign, or add your name and the declaration in the notes for carriers that accept electronic invoices."],
  ],
},
{
  slug: "deposit-invoice-template",
  name: "Deposit invoice",
  title: "Deposit Invoice Template: Request an Upfront Payment | Kova",
  description: "Free deposit invoice template. Request an upfront deposit before starting work, then deduct it from the final invoice. Download a professional PDF.",
  h1: "Deposit invoice template",
  lede: "Request an upfront deposit before you start work, then deduct it cleanly from your final invoice. Protect your time and cash flow in under a minute.",
  cta: "Create a deposit invoice",
  blurb: "Upfront deposits and final balance invoices.",
  preset: {
    currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 7, notes: "Work will be scheduled once the deposit is received. The remaining balance will be invoiced on completion.",
    items: [
      ["50% deposit: brand identity project (total fee $4,000)", 1, 2000],
    ],
  },
  sections: [
    ["Why ask for a deposit?", `
        <ul>
          <li>It <b>confirms commitment</b>: clients who pay a deposit rarely disappear.</li>
          <li>It <b>covers your upfront costs</b> such as materials, bookings and subcontractors.</li>
          <li>It <b>reduces your risk</b> if the project is cancelled.</li>
        </ul>
        <p>Typical deposits are <b>25–50%</b>. For materials-heavy jobs, ask for enough to cover the materials.</p>`],
    ["How to invoice a deposit and the final balance", `
        <ol>
          <li><b>Deposit invoice:</b> one line, e.g. "50% deposit: [project] (total fee $4,000)".</li>
          <li><b>Final invoice:</b> list the full project fee, then add a line <b>"Less: deposit paid (INV-0041)"</b> with a <b>negative amount</b> (e.g. −2,000). The total shows the balance due.</li>
        </ol>
        <div class="callout">In many VAT/GST systems, receiving a deposit creates a tax point, so tax may be due on the deposit when it's paid. If you're registered for VAT or GST, charge tax on the deposit invoice and deduct the deposit including tax on the final one. Check local rules.</div>`],
  ],
  faq: [
    ["How much deposit should I ask for?",
     "25–50% is typical. Higher for custom or materials-heavy work."],
    ["How do I show the deposit on the final invoice?",
     "Add a line 'Less: deposit paid' with a negative rate. Kova subtracts it from the total."],
    ["Is a deposit refundable?",
     "That depends on your contract. State whether it's refundable in your terms and on the invoice."],
  ],
},
];
