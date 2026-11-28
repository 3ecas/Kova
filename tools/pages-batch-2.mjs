// Batch 2: countries, document types and guides. Same fields as tools/pages.mjs.

export const batch2 = [
  // ───────────────────────────── COUNTRY / TAX ─────────────────────────────
  {
    slug: "canada-gst-hst-invoice-template", group: "country", name: "Canada GST/HST invoice",
    title: "Canada GST/HST Invoice Template: Free PDF with PST & QST | Kova",
    description: "Free Canadian invoice template with GST, HST, PST or QST. Add your GST/HST registration number, set your province's rates and download a PDF.",
    h1: "Canada GST/HST invoice template",
    lede: "Create a Canadian invoice with the right sales tax for your province: GST, HST, or GST plus PST/QST. Add your registration number and download a PDF.",
    cta: "Create a Canadian invoice", blurb: "GST, HST, PST and QST by province.",
    preset: { currency: "CAD", taxLabel: "HST (ON)", taxRate: 13, dueDays: 30, notes: "Thank you for your business! Payment terms: Net 30.",
      items: [["Bookkeeping services, May 2026 (hours)", 10, 65], ["Year-end preparation", 1, 450]] },
    sections: [
      ["Which sales tax applies in your province?", `
        <table><thead><tr><th>Province / territory</th><th>Tax on most sales</th></tr></thead><tbody>
          <tr><td>Ontario</td><td>HST 13%</td></tr>
          <tr><td>New Brunswick, Newfoundland & Labrador, PEI</td><td>HST 15%</td></tr>
          <tr><td>Nova Scotia</td><td>HST 14%</td></tr>
          <tr><td>Quebec</td><td>GST 5% + QST 9.975%</td></tr>
          <tr><td>British Columbia</td><td>GST 5% + PST 7%</td></tr>
          <tr><td>Manitoba</td><td>GST 5% + RST 7%</td></tr>
          <tr><td>Saskatchewan</td><td>GST 5% + PST 6%</td></tr>
          <tr><td>Alberta, Yukon, NWT, Nunavut</td><td>GST 5%</td></tr>
        </tbody></table>
        <p>Generally, the rate depends on <b>where the supply is made</b> (often where your customer is), not where you live. Provincial PST rules vary, and many services are PST-exempt in some provinces. In Kova, set GST or HST as the main tax, and use <b>"Add a second tax"</b> for PST or QST.</p>`],
      ["What to include on a Canadian invoice", `
        <ul>
          <li>Your business name and your <b>GST/HST registration number</b> (in the "Tax / VAT number" field)</li>
          <li>Invoice date and a unique invoice number</li>
          <li>Your customer's name, plus a description of what you supplied</li>
          <li>The total amount, and the GST/HST charged (or a statement that the total includes it)</li>
          <li>Payment terms</li>
        </ul>
        <p>The CRA requires more detail as the sale amount increases, so it's simplest to include all of the above on every invoice.</p>`],
      ["Small suppliers", `
        <p>You generally don't have to register for GST/HST until your worldwide taxable supplies exceed <b>$30,000</b> over four consecutive calendar quarters (the "small supplier" threshold). If you're not registered, don't charge GST/HST. Leave the tax rate empty.</p>
        <div class="callout">This is a summary, not tax advice. Check the <a href="https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses.html" rel="noopener">CRA's GST/HST guidance</a> and your provincial rules.</div>`],
    ],
    faq: [
      ["How do I show GST and PST on the same invoice?", "Set GST (5%) as the main tax, then open 'Add a second tax' and enter PST at your province's rate. Both appear as separate lines."],
      ["Do I charge my province's rate or my customer's?", "Usually the rate of the province where the supply is made, which for most services is where your customer is located. Place-of-supply rules can be complex, so check CRA guidance for your case."],
      ["Do I charge GST/HST to clients outside Canada?", "Many services exported to non-residents are zero-rated, but conditions apply. Check the CRA rules on exports of services."],
    ],
  },
  {
    slug: "new-zealand-gst-invoice-template", group: "country", name: "New Zealand GST invoice",
    title: "New Zealand GST Tax Invoice Template: Free PDF | Kova",
    description: "Free New Zealand GST invoice template with 15% GST and your GST number. Meets taxable supply information rules. Download a professional PDF in NZD.",
    h1: "New Zealand GST invoice template",
    lede: "Create a GST invoice in New Zealand dollars with 15% GST and your GST number, laid out with the taxable supply information Inland Revenue expects.",
    cta: "Create a NZ GST invoice", blurb: "15% GST and taxable supply information.",
    preset: { currency: "NZD", docTitle: "Tax Invoice", taxLabel: "GST", taxRate: 15, dueDays: 20, notes: "Thank you! Payment due on the 20th.",
      payment: "Bank account: ",
      items: [["Website maintenance: May 2026", 1, 450], ["Content updates (hours)", 4, 85]] },
    sections: [
      ["Taxable supply information (TSI)", `
        <p>Since 1 April 2023, New Zealand replaced strict "tax invoice" rules with <b>taxable supply information</b>. You no longer have to title the document "Tax invoice", although many businesses still do. For supplies <b>over $200</b> (including GST), the information should show:</p>
        <ul>
          <li>Your name (or trade name) and <b>GST number</b></li>
          <li>The <b>date</b> of the invoice or supply</li>
          <li>A <b>description</b> of the goods or services</li>
          <li>The <b>amount payable</b>, and the GST amount (or a statement that the price includes GST)</li>
        </ul>
        <p>For supplies <b>over $1,000</b>, also include the <b>buyer's name</b> and an identifier such as their address, phone number, email, NZBN or trading name.</p>`],
      ["Registering for GST", `
        <p>You must register for GST if your turnover is, or is expected to be, <b>$60,000 or more</b> in a 12-month period. Below that, registration is optional. If you're not registered, don't charge GST: set the document type to "Invoice" and leave the tax rate empty.</p>
        <div class="callout">A summary, not tax advice. See <a href="https://www.ird.govt.nz/gst" rel="noopener">Inland Revenue's GST guidance</a>.</div>`],
    ],
    faq: [
      ["What is the GST rate in New Zealand?", "15% on most goods and services. Some supplies are zero-rated (e.g. many exports) or exempt (e.g. residential rent, some financial services)."],
      ["Do I still need to write 'Tax invoice'?", "No, not since April 2023, but it's still widely used and harmless. Kova's NZ template uses it by default; change the document type if you prefer."],
      ["Do I need the buyer's details?", "Only for supplies over $1,000, where you need their name and one identifier such as an address or NZBN."],
    ],
  },
  {
    slug: "india-gst-invoice-template", group: "country", name: "India GST invoice",
    title: "GST Invoice Template for Freelancers in India (incl. Export/LUT) | Kova",
    description: "Free GST invoice template for Indian freelancers and small businesses. CGST + SGST or IGST, SAC codes, and export invoices under LUT. Download a PDF.",
    h1: "GST invoice template for India",
    lede: "Bill Indian clients with CGST + SGST or IGST, or invoice foreign clients for exported services under LUT. Add your GSTIN and SAC codes and download a PDF.",
    cta: "Create a GST invoice", blurb: "CGST/SGST, IGST and export invoices under LUT.",
    preset: { currency: "INR", docTitle: "Tax Invoice", taxLabel: "CGST", taxRate: 9, tax2Label: "SGST", tax2Rate: 9, dueDays: 15,
      notes: "Place of supply: Karnataka (29)\nSAC: 998314", payment: "Bank: \nA/c no: \nIFSC: ",
      items: [["IT design & development services, May 2026", 1, 85000], ["Website maintenance (hours)", 10, 1500]] },
    sections: [
      ["What a GST tax invoice must include", `
        <ul>
          <li>Your <b>name, address and GSTIN</b> (add GSTIN in the "Tax / VAT number" field)</li>
          <li>A <b>consecutive serial number</b>, unique for the financial year (up to 16 characters)</li>
          <li><b>Date</b> of issue</li>
          <li>The <b>recipient's name, address and GSTIN</b> (if registered)</li>
          <li><b>HSN code</b> (goods) or <b>SAC code</b> (services)</li>
          <li>Description, quantity, value and <b>taxable value</b></li>
          <li><b>Tax rate and amount</b>, split into CGST + SGST or shown as IGST</li>
          <li><b>Place of supply</b> with the state name, for inter-state supplies</li>
          <li>Signature or digital signature of the supplier</li>
        </ul>`],
      ["CGST + SGST or IGST?", `
        <p><b>Intra-state</b> supplies (you and your client in the same state) are taxed with <b>CGST + SGST</b>, each at half the rate, e.g. 9% + 9% for an 18% service. <b>Inter-state</b> supplies use a single <b>IGST</b> at the full rate. Most services are taxed at 18%.</p>
        <p>Kova's template starts with CGST 9% + SGST 9%. For an inter-state client, change the first tax to "IGST 18%" and set the second tax rate to 0.</p>`],
      ["Invoicing foreign clients (export of services)", `
        <p>Many Indian freelancers bill clients abroad. Exports of services can be <b>zero-rated</b>: if you've filed a <b>Letter of Undertaking (LUT)</b>, you can invoice without IGST. Add this line to the notes: <i>"Supply meant for export under LUT without payment of IGST. LUT ARN: …"</i>, invoice in the client's currency, and set both tax rates to 0.</p>
        <div class="callout">GST registration thresholds, e-invoicing (mandatory above ₹5 crore turnover) and export conditions change often. This is a summary, not tax advice. Check the <a href="https://www.gst.gov.in/" rel="noopener">GST portal</a> or a CA.</div>`],
    ],
    faq: [
      ["What's the GST rate for freelance services?", "Most professional and IT services are taxed at 18% (9% CGST + 9% SGST, or 18% IGST)."],
      ["Do I need GST registration as a freelancer?", "Generally once your aggregate turnover exceeds ₹20 lakh (₹10 lakh in special category states). Some situations require registration regardless. Check with a CA."],
      ["How do I invoice a US client without GST?", "If you've filed an LUT, invoice in USD with no IGST and add the LUT declaration to the notes. Kova supports both features."],
      ["Where do I put the SAC code?", "Add it in the item description or the notes, e.g. 'SAC: 998314'."],
    ],
  },
  {
    slug: "ireland-vat-invoice-template", group: "country", name: "Ireland VAT invoice",
    title: "Ireland VAT Invoice Template: Free PDF (23% VAT) | Kova",
    description: "Free Irish VAT invoice template with 23% VAT, your VAT number and every detail Revenue requires. Create and download a professional PDF in euro.",
    h1: "Ireland VAT invoice template",
    lede: "Create an Irish VAT invoice with your VAT number, the right rate and all the details Revenue expects. Fill it in, preview it and download a PDF in euro.",
    cta: "Create an Irish VAT invoice", blurb: "23% VAT and Revenue requirements.",
    preset: { currency: "EUR", taxLabel: "VAT", taxRate: 23, dueDays: 30, notes: "Thank you for your business. Payment terms: 30 days.",
      payment: "IBAN: \nBIC: ",
      items: [["Marketing consultancy, May 2026 (days)", 4, 600], ["Campaign report", 1, 400]] },
    sections: [
      ["What an Irish VAT invoice must include", `
        <ul>
          <li>Your <b>name, address and VAT registration number</b></li>
          <li>The <b>customer's name and address</b> (and their VAT number for EU reverse-charge supplies)</li>
          <li>A <b>unique sequential invoice number</b> and the <b>date of issue</b></li>
          <li>The <b>date of supply</b>, if different</li>
          <li>Quantity and description of goods or services</li>
          <li>Unit price excluding VAT, any discounts, and the amount per VAT rate</li>
          <li>The <b>VAT rate and VAT amount</b></li>
        </ul>
        <p>Irish Revenue generally expects VAT invoices to be issued <b>within 15 days of the end of the month</b> in which the supply took place.</p>`],
      ["Irish VAT rates and thresholds", `
        <table><thead><tr><th>Rate</th><th>Examples</th></tr></thead><tbody>
          <tr><td>23% standard</td><td>Most goods and professional services</td></tr>
          <tr><td>13.5% reduced</td><td>e.g. building work, some repairs, cleaning</td></tr>
          <tr><td>9% second reduced</td><td>e.g. newspapers, some sporting facilities</td></tr>
          <tr><td>0%</td><td>e.g. most food, children's clothes, exports</td></tr>
        </tbody></table>
        <p>Registration thresholds are <b>€42,500</b> for services and <b>€85,000</b> for goods (from 2025). For B2B services to other EU countries, use the <a href="../eu-vat-invoice-template/">EU reverse-charge template</a>.</p>
        <div class="callout">Rates for specific goods and services change. Check <a href="https://www.revenue.ie/en/vat/" rel="noopener">Revenue.ie</a> before applying a reduced rate.</div>`],
    ],
    faq: [
      ["What's the standard VAT rate in Ireland?", "23%. Reduced rates of 13.5% and 9% apply to specific goods and services."],
      ["When must I issue an Irish VAT invoice?", "Generally within 15 days of the end of the month in which you supplied the goods or services."],
      ["I'm not VAT-registered. What do I do?", "Issue a normal invoice without VAT and without a VAT number. Leave the tax rate empty in Kova."],
    ],
  },
  {
    slug: "germany-invoice-template", group: "country", name: "Germany (Rechnung)",
    title: "German Invoice Template (Rechnung) with USt & Kleinunternehmer | Kova",
    description: "Free German invoice (Rechnung) template: 19% or 7% VAT, Kleinunternehmer note (§19 UStG), and all §14 UStG details. Download a PDF in euro.",
    h1: "German invoice template (Rechnung)",
    lede: "Invoice clients in Germany with every detail §14 UStG requires: VAT at 19% or 7%, your tax number, and the Kleinunternehmer note if you don't charge VAT.",
    cta: "Create a German invoice", blurb: "19%/7% VAT and Kleinunternehmer rules.",
    preset: { currency: "EUR", taxLabel: "USt.", taxRate: 19, dueDays: 14, notes: "Leistungszeitraum / service period: 01.05.2026 – 31.05.2026\nVielen Dank für Ihren Auftrag! Zahlbar innerhalb von 14 Tagen.",
      payment: "IBAN: \nBIC: ",
      items: [["Webdesign & Entwicklung / web design & development", 1, 2800], ["Beratung / consulting (Std. / hours)", 5, 90]] },
    sections: [
      ["What a German invoice must include (§14 UStG)", `
        <ul>
          <li>Full <b>name and address</b> of you and your customer</li>
          <li>Your <b>Steuernummer</b> (tax number) or <b>USt-IdNr.</b> (VAT ID)</li>
          <li><b>Invoice date</b> and a <b>unique, sequential invoice number</b></li>
          <li>Quantity and type of goods, or the type and scope of services</li>
          <li>The <b>date or period of supply</b> (Leistungsdatum / Leistungszeitraum), even if it's the same as the invoice date. Add it in the notes.</li>
          <li>The <b>net amount</b>, broken down by VAT rate</li>
          <li>The <b>VAT rate and amount</b>, or the reason no VAT is charged</li>
        </ul>
        <p>Invoices up to <b>€250</b> (Kleinbetragsrechnungen) need fewer details.</p>`],
      ["Kleinunternehmer (small business) invoices", `
        <p>Under the small-business rule in <b>§19 UStG</b>, you don't charge VAT if your turnover was no more than <b>€25,000</b> in the previous year and doesn't exceed <b>€100,000</b> in the current year (limits since 2025). Your invoice must then show no VAT and include a note such as:</p>
        <p><i>"Gemäß § 19 UStG wird keine Umsatzsteuer berechnet."</i> (No VAT is charged under §19 UStG.)</p>
        <p>In Kova: leave the tax rate empty and add the sentence to the notes.</p>`],
      ["E-invoicing in Germany", `
        <div class="callout warn">Germany is phasing in mandatory B2B <b>e-invoicing</b> (structured formats such as XRechnung or ZUGFeRD). All businesses must be able to <b>receive</b> e-invoices since 2025. The obligation to <b>issue</b> them for domestic B2B sales is being phased in from 2027 (larger businesses) and 2028 (everyone), with exceptions such as small amounts. PDF invoices remain fine for consumers (B2C) and for clients outside Germany. Check the current rules with a Steuerberater.</div>`],
    ],
    faq: [
      ["What are the VAT rates in Germany?", "19% standard and 7% reduced (e.g. most food, books, some cultural services)."],
      ["Do I have to state the date of service?", "Yes. The Leistungsdatum or service period is mandatory, even if it matches the invoice date. Add it in the notes."],
      ["What do Kleinunternehmer write on invoices?", "Show no VAT and add 'Gemäß § 19 UStG wird keine Umsatzsteuer berechnet.' to the notes."],
      ["Can I still send PDF invoices in Germany?", "To consumers and foreign clients, yes. For domestic B2B, structured e-invoices are being phased in from 2027–2028, so check which rules apply to you."],
    ],
  },
  {
    slug: "singapore-gst-invoice-template", group: "country", name: "Singapore GST invoice",
    title: "Singapore GST Tax Invoice Template: Free PDF (9% GST) | Kova",
    description: "Free Singapore tax invoice template with 9% GST, GST registration number and IRAS-required details. Create and download a professional PDF in SGD.",
    h1: "Singapore GST tax invoice template",
    lede: "Create a tax invoice with 9% GST, your GST registration number and every detail IRAS requires. Download a professional PDF in Singapore dollars.",
    cta: "Create a Singapore tax invoice", blurb: "9% GST and IRAS tax invoice details.",
    preset: { currency: "SGD", docTitle: "Tax Invoice", taxLabel: "GST", taxRate: 9, dueDays: 30, notes: "Thank you for your business. Payment terms: 30 days.",
      items: [["Corporate photography: half-day shoot", 1, 1200], ["Image editing & retouching (30 images)", 1, 450]] },
    sections: [
      ["What a Singapore tax invoice must include", `
        <ul>
          <li>The words <b>"Tax Invoice"</b>. Kova's template uses this title.</li>
          <li>Your <b>name, address and GST registration number</b></li>
          <li>An <b>invoice number</b> and <b>date</b></li>
          <li>The <b>customer's name and address</b></li>
          <li>A <b>description</b> of the goods or services</li>
          <li>The <b>total amount excluding GST</b>, the <b>GST rate and amount</b>, and the total including GST</li>
        </ul>
        <p>Tax invoices should be issued to GST-registered customers within <b>30 days</b> of the time of supply. If the total including GST is <b>S$1,000 or less</b>, a simplified tax invoice is allowed.</p>`],
      ["Registration and foreign currencies", `
        <p>You must register for GST when your taxable turnover exceeds <b>S$1 million</b> in a calendar year (or is expected to in the next 12 months). If you issue a tax invoice in a <b>foreign currency</b>, the GST amount must also be shown in Singapore dollars. Add it in the notes.</p>
        <div class="callout">A summary, not tax advice. See <a href="https://www.iras.gov.sg/taxes/goods-services-tax-(gst)" rel="noopener">IRAS GST guidance</a>.</div>`],
    ],
    faq: [
      ["What is the GST rate in Singapore?", "9% since 1 January 2024."],
      ["When can I issue a simplified tax invoice?", "When the total including GST is S$1,000 or less."],
      ["I'm not GST-registered. What do I issue?", "A normal invoice without GST. Change the document type to 'Invoice' and leave the tax rate empty."],
    ],
  },

  // ───────────────────────────── DOCUMENT TYPES ─────────────────────────────
  {
    slug: "receipt-template", group: "document", name: "Receipt",
    title: "Free Receipt Template: Create a Payment Receipt PDF | Kova",
    description: "Free receipt template. Create a professional payment receipt with your logo, items, tax and payment method, and download a PDF in seconds. No sign-up.",
    h1: "Free receipt template",
    lede: "Give customers proof of payment in seconds. Create a clean, professional receipt with your logo, what they bought and how they paid, and download it as a PDF.",
    cta: "Create a receipt", blurb: "Proof of payment with items and method.",
    preset: { currency: "USD", docTitle: "Receipt", taxLabel: "Tax", taxRate: "", dueDays: 0, notes: "Paid in full by card. Thank you!",
      items: [["Yoga class pass: 10 classes", 1, 120], ["Mat rental", 1, 10]] },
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
      ["Is a receipt the same as an invoice?", "No. An invoice requests payment; a receipt confirms payment was received."],
      ["Do I need to give customers a receipt?", "Customers often need one for expenses or warranties, and some countries require receipts for certain sales. It's good practice either way."],
      ["Can I make a receipt for a cash payment?", "Yes. Set the payment method to cash in the notes."],
    ],
  },
  {
    slug: "quote-template", group: "document", name: "Quote",
    title: "Free Quote Template: Create a Professional Price Quote PDF | Kova",
    description: "Free quote template. Send customers a professional price quote with items, tax, validity date and terms, and turn it into an invoice when accepted.",
    h1: "Free quote template",
    lede: "Win more jobs with a professional, itemised quote. Set a validity date, add your terms, and turn it into an invoice in seconds once the customer says yes.",
    cta: "Create a quote", blurb: "Fixed-price quotes with a validity date.",
    preset: { currency: "USD", docTitle: "Quote", taxLabel: "Tax", taxRate: "", dueDays: 30,
      notes: "This quote is valid for 30 days. A 30% deposit is required to schedule the work. Prices include all labour and materials listed.",
      items: [["Kitchen renovation: labour (est. 8 days)", 1, 4800], ["Cabinets & worktops (supplied & fitted)", 1, 6200], ["Electrical & plumbing alterations", 1, 1350]] },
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
      ["Is a quote legally binding?", "Once the customer accepts it, a quote can form part of a contract, so make sure it's accurate. This isn't legal advice."],
      ["How long should a quote be valid?", "14–30 days is common. Shorter if material prices are volatile."],
      ["Can I convert a quote into an invoice?", "Yes. Change the document type to 'Invoice' in Kova and update the dates."],
    ],
  },
  {
    slug: "estimate-template", group: "document", name: "Estimate",
    title: "Free Estimate Template: Job & Project Estimate PDF | Kova",
    description: "Free estimate template for contractors, freelancers and agencies. Give customers an itemised cost estimate and download a professional PDF instantly.",
    h1: "Free estimate template",
    lede: "Give customers an itemised, approximate price before you start, then invoice the actual cost when the job is done. Professional and ready in a minute.",
    cta: "Create an estimate", blurb: "Approximate pricing before work starts.",
    preset: { currency: "USD", docTitle: "Estimate", taxLabel: "Tax", taxRate: "", dueDays: 30,
      notes: "This is an estimate based on the information available. The final price may vary by up to 10%. Any additional work will be agreed with you first.",
      items: [["Garden landscaping: labour (est. 5 days)", 5, 380], ["Materials: paving, gravel, edging (est.)", 1, 1650], ["Plants & turf (est.)", 1, 720]] },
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
      ["Can the final invoice be higher than the estimate?", "It can, which is why a stated range helps. Agree any significant increase with the customer before doing the extra work."],
      ["Should I charge for estimates?", "Most businesses provide them free; some charge for complex surveys and deduct the fee if the customer goes ahead."],
      ["How do I turn an estimate into an invoice?", "Change the document type to 'Invoice', update quantities and prices to the actuals, and send."],
    ],
  },
  {
    slug: "commercial-invoice-template", group: "document", name: "Commercial invoice",
    title: "Commercial Invoice Template for Export & Customs: Free PDF | Kova",
    description: "Free commercial invoice template for international shipping and customs. Add HS codes, country of origin, Incoterms and weights. Download a PDF.",
    h1: "Commercial invoice template",
    lede: "Ship internationally with the details customs needs: HS codes, country of origin, Incoterms and package weights, on a clear, professional PDF.",
    cta: "Create a commercial invoice", blurb: "Export & customs: HS codes, origin, Incoterms.",
    preset: { currency: "USD", docTitle: "Commercial Invoice", taxLabel: "Tax", taxRate: "", dueDays: 30,
      notes: "Incoterms: DAP New York\nReason for export: Sale\nCountry of origin: Portugal\nPackages: 2 cartons, gross weight 18 kg\nI declare that the information on this invoice is true and correct.",
      items: [["Handmade cork wallets, HS 4602.19, origin PT", 50, 24], ["Ceramic serving bowls, HS 6912.00, origin PT", 20, 38]] },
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
      ["What's the difference between a commercial and a proforma invoice?", "A proforma is sent before the sale is final (e.g. for prepayment or import licences). The commercial invoice accompanies the actual shipment and is used for customs clearance."],
      ["Where do I find HS codes?", "Use your country's customs tariff lookup (e.g. the EU's TARIC or the US HTS). The first 6 digits are the same worldwide."],
      ["Do I need to sign a commercial invoice?", "Usually yes. Print it and sign, or add your name and the declaration in the notes for carriers that accept electronic invoices."],
    ],
  },
  {
    slug: "deposit-invoice-template", group: "document", name: "Deposit invoice",
    title: "Deposit Invoice Template: Request an Upfront Payment | Kova",
    description: "Free deposit invoice template. Request an upfront deposit before starting work, then deduct it from the final invoice. Download a professional PDF.",
    h1: "Deposit invoice template",
    lede: "Request an upfront deposit before you start work, then deduct it cleanly from your final invoice. Protect your time and cash flow in under a minute.",
    cta: "Create a deposit invoice", blurb: "Upfront deposits and final balance invoices.",
    preset: { currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 7,
      notes: "Work will be scheduled once the deposit is received. The remaining balance will be invoiced on completion.",
      items: [["50% deposit: brand identity project (total fee $4,000)", 1, 2000]] },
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
      ["How much deposit should I ask for?", "25–50% is typical. Higher for custom or materials-heavy work."],
      ["How do I show the deposit on the final invoice?", "Add a line 'Less: deposit paid' with a negative rate. Kova subtracts it from the total."],
      ["Is a deposit refundable?", "That depends on your contract. State whether it's refundable in your terms and on the invoice."],
    ],
  },

  // ───────────────────────────── GUIDES ─────────────────────────────
  {
    slug: "invoice-vs-receipt", group: "guide", name: "Invoice vs. receipt",
    title: "Invoice vs. Receipt: What's the Difference? (+ Free Templates) | Kova",
    description: "Invoice vs receipt explained: an invoice requests payment, a receipt confirms it. See when to use each, what to include, and create both for free.",
    h1: "Invoice vs. receipt: what's the difference?",
    lede: "An invoice asks for payment. A receipt proves it was paid. Here's when to use each, what goes on them, and how to create both for free.",
    cta: "Create an invoice", blurb: "When to send each, and what goes on them.",
    preset: { currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 14, notes: "Thank you for your business!",
      items: [["Describe what you provided", 1, 250]] },
    sections: [
      ["The short answer", `
        <table><thead><tr><th></th><th>Invoice</th><th>Receipt</th></tr></thead><tbody>
          <tr><td>Purpose</td><td>Requests payment</td><td>Confirms payment received</td></tr>
          <tr><td>When</td><td>Before payment (after delivery or in advance)</td><td>After payment</td></tr>
          <tr><td>Key details</td><td>Due date, payment terms, how to pay</td><td>Date paid, payment method</td></tr>
          <tr><td>Total label</td><td>Amount due</td><td>Amount paid</td></tr>
          <tr><td>Common in</td><td>B2B, freelancing, services</td><td>Retail, in-person sales, after invoices are paid</td></tr>
        </tbody></table>`],
      ["Do you need both?", `
        <p>For in-person sales paid immediately, a <b>receipt</b> alone is usually enough. For work billed afterwards, send an <b>invoice</b>. Some clients also want a receipt once they've paid, for their expense records. With Kova you can create either: choose the document type in the editor.</p>
        <ul>
          <li><a href="../how-to-write-an-invoice/">How to write an invoice</a></li>
          <li><a href="../receipt-template/">Free receipt template</a></li>
        </ul>`],
    ],
    faq: [
      ["Can an invoice be used as a receipt?", "Not on its own, since an invoice shows money owed. A paid invoice (marked 'Paid', with date and method) can serve as proof of payment for many purposes."],
      ["Is a receipt required by law?", "It depends on your country and the type of sale. Many businesses issue receipts for all payments as good practice."],
      ["What's a 'paid invoice'?", "An invoice marked as paid, often with a 'PAID' stamp. Kova Pro adds this automatically when you mark an invoice as paid."],
    ],
  },
  {
    slug: "invoice-numbering", group: "guide", name: "Invoice numbering",
    title: "How to Number Invoices: Formats, Rules & Examples | Kova",
    description: "How to number invoices correctly: sequential formats, yearly resets, client prefixes and the rules tax authorities expect. With examples and a free template.",
    h1: "How to number your invoices",
    lede: "Invoice numbers keep your records clean and are required by tax authorities in many countries. Here are the rules, the best formats, and the mistakes to avoid.",
    cta: "Create a numbered invoice", blurb: "Formats, rules and examples.",
    preset: { currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 14, notes: "Thank you for your business!",
      items: [["Describe what you provided", 1, 250]] },
    sections: [
      ["The three rules", `
        <ol>
          <li><b>Unique</b>: never use the same number twice.</li>
          <li><b>Sequential</b>: each number follows the previous one. Many tax authorities (e.g. in the EU and UK) expect a continuous sequence.</li>
          <li><b>Consistent</b>: pick a format and stick with it.</li>
        </ol>`],
      ["Popular formats", `
        <table><thead><tr><th>Format</th><th>Example</th><th>Good for</th></tr></thead><tbody>
          <tr><td>Simple sequence</td><td>INV-0001, INV-0002</td><td>Most freelancers and small businesses</td></tr>
          <tr><td>Year + sequence</td><td>2026-001, 2026-002</td><td>Resetting each year while staying unique</td></tr>
          <tr><td>Year-month + sequence</td><td>202606-01</td><td>High-volume monthly billing</td></tr>
          <tr><td>Client code + sequence</td><td>ACME-007</td><td>Agencies with a few big clients (keep a global sequence too)</td></tr>
        </tbody></table>
        <p>Kova numbers invoices automatically (INV-0001, INV-0002, …), and you can edit any number before sending.</p>`],
      ["Mistakes to avoid", `
        <ul>
          <li><b>Deleting an invoice</b> and reusing its number. Instead, issue a credit note to cancel it.</li>
          <li><b>Starting at 0001 with a new client</b>, which creates duplicates. The sequence should be across your whole business.</li>
          <li><b>Using dates alone</b> (e.g. 12062026), which breaks when you send two invoices in one day.</li>
        </ul>`],
    ],
    faq: [
      ["Can I start my invoice numbers at 1000?", "Yes. You can start anywhere, as long as numbers are unique and sequential from then on."],
      ["Can I reset invoice numbers each year?", "In many countries, yes, if the year is part of the number (e.g. 2026-001) so every number stays unique. Some countries (e.g. India) explicitly use a financial-year series."],
      ["What if I made a mistake on a sent invoice?", "Don't delete it. Issue a credit note (or corrected invoice) and keep the original for your records."],
    ],
  },
  {
    slug: "payment-reminder-email-templates", group: "guide", name: "Payment reminder emails",
    title: "Payment Reminder Email Templates for Late Invoices (Copy & Paste) | Kova",
    description: "Polite, effective payment reminder email templates for overdue invoices, from friendly nudge to final notice. Copy, paste and get paid faster.",
    h1: "Payment reminder email templates",
    lede: "Five copy-and-paste emails, from a friendly heads-up before the due date to a firm final notice, that get overdue invoices paid without damaging the relationship.",
    cta: "Create an invoice", blurb: "Copy-and-paste emails for late payments.",
    preset: { currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 14, notes: "Thank you for your business! Late payments may incur interest of 1.5% per month.",
      items: [["Describe what you provided", 1, 1000]] },
    sections: [
      ["1. Friendly reminder (3 days before due)", `
        <p><b>Subject:</b> Invoice INV-0042 due on 14 June</p>
        <p>Hi Sam,<br>Just a quick heads-up that invoice INV-0042 for $1,200 is due this Friday, 14 June. I've attached it again for convenience, and payment details are on the invoice.<br>Thanks, and have a great week!<br>Alex</p>`],
      ["2. Due today", `
        <p><b>Subject:</b> Invoice INV-0042 is due today</p>
        <p>Hi Sam,<br>A reminder that invoice INV-0042 ($1,200) is due today. If you've already sent payment, thank you, and please ignore this. If anything's holding it up, let me know and I'll help sort it out.<br>Best,<br>Alex</p>`],
      ["3. Overdue (7 days)", `
        <p><b>Subject:</b> Overdue: invoice INV-0042</p>
        <p>Hi Sam,<br>I haven't yet received payment for invoice INV-0042 ($1,200), which was due on 14 June. Could you let me know when I can expect it? The invoice is attached again.<br>Thanks,<br>Alex</p>`],
      ["4. Firm reminder (14 days)", `
        <p><b>Subject:</b> Second notice: invoice INV-0042 now 14 days overdue</p>
        <p>Hi Sam,<br>Invoice INV-0042 for $1,200 is now 14 days overdue. Please arrange payment by 5 July. If there's a problem with the invoice, or you'd like to set up a payment plan, reply and we'll work it out. As per our terms, late payment interest may apply after that date.<br>Regards,<br>Alex</p>`],
      ["5. Final notice (30 days)", `
        <p><b>Subject:</b> Final notice: invoice INV-0042</p>
        <p>Hi Sam,<br>Despite previous reminders, invoice INV-0042 ($1,200, due 14 June) remains unpaid. Please pay in full by 19 July. If payment isn't received by then, I'll have to pause any ongoing work and pursue the debt through formal channels, including statutory late-payment interest where applicable.<br>Regards,<br>Alex</p>`],
      ["Tips that actually work", `
        <ul>
          <li><b>Always re-attach the invoice</b>. Never make the client search for it.</li>
          <li>Send reminders to the <b>accounts payable</b> contact, not just your project contact.</li>
          <li>Pick up the <b>phone</b> after the second email. It's often the fastest fix.</li>
          <li>Put your late-payment terms on every invoice <i>before</i> problems happen. See <a href="../invoice-payment-terms/">payment terms explained</a>.</li>
        </ul>`],
    ],
    faq: [
      ["How soon should I send a payment reminder?", "A friendly reminder a few days before the due date, then on the due date, then 7 and 14 days overdue works well."],
      ["Can I charge interest on late invoices?", "If your terms allow it, and in many countries the law gives businesses the right to statutory late-payment interest on B2B debts. See our payment terms guide."],
      ["What if the client still doesn't pay?", "Consider a formal letter before action, a small-claims court, or a collection agency, depending on the amount and your country."],
    ],
  },
  {
    slug: "international-invoicing", group: "guide", name: "Invoicing international clients",
    title: "How to Invoice International Clients: Currency, Tax & Payments | Kova",
    description: "How to invoice clients abroad: which currency to use, VAT and reverse charge, exchange rates, and the cheapest ways to get paid. With a free template.",
    h1: "How to invoice international clients",
    lede: "Working with clients abroad? Here's how to choose the currency, handle VAT and tax, include the right bank details, and avoid losing money to fees and exchange rates.",
    cta: "Create an international invoice", blurb: "Currency, tax and getting paid abroad.",
    preset: { currency: "USD", taxLabel: "VAT", taxRate: "", dueDays: 30,
      notes: "All amounts in USD. Please cover any bank transfer fees.",
      payment: "Account holder: \nIBAN: \nBIC/SWIFT: \nBank name & address: ",
      items: [["Product design services, May 2026", 1, 3200]] },
    sections: [
      ["Which currency should you invoice in?", `
        <p><b>Invoicing in your client's currency</b> makes it easier for them to pay and approve, which often means faster payment. <b>Invoicing in your own currency</b> moves the exchange-rate risk to the client. A common compromise: invoice in the client's currency for big clients, and in a major currency (USD or EUR) for everyone else. Whatever you choose, state the currency clearly. Kova shows it in the total.</p>`],
      ["Tax on cross-border work", `
        <ul>
          <li><b>EU businesses billing EU businesses:</b> usually reverse charge. See the <a href="../eu-vat-invoice-template/">EU VAT invoice template</a>.</li>
          <li><b>Exporting services outside your country:</b> often zero-rated or outside the scope of VAT/GST, but conditions apply (e.g. India's LUT, see the <a href="../india-gst-invoice-template/">India GST template</a>).</li>
          <li><b>Selling to consumers abroad:</b> different rules can apply, e.g. EU OSS for digital services.</li>
        </ul>
        <p>Always include your tax number and, for B2B, your client's tax number where relevant.</p>`],
      ["Bank details and getting paid cheaply", `
        <ul>
          <li>For international bank transfers, include your <b>IBAN and BIC/SWIFT</b>, your account name and the bank's name and address.</li>
          <li>For US clients, local <b>ACH details</b> (routing and account number) are cheaper and faster than a SWIFT wire.</li>
          <li><b>Multi-currency accounts</b> (e.g. Wise, Revolut Business, Payoneer) give you local bank details in several countries, often saving 2–5% versus PayPal or traditional wires.</li>
          <li>State who pays transfer fees ("Please cover any bank charges"), or you may receive less than invoiced.</li>
        </ul>`],
    ],
    faq: [
      ["Should I write invoices in English?", "English is widely accepted in international business, but some countries expect invoices in the local language for domestic tax purposes. For cross-border B2B, English is usually fine."],
      ["Which exchange rate should I use?", "If you invoice in a foreign currency, many tax authorities expect you to record the value in your own currency at an official or consistent rate. Check your local rules."],
      ["How do I avoid bank fees eating my income?", "Use a multi-currency account with local bank details, and state on your invoice that the client covers transfer fees."],
    ],
  },
];
