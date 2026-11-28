// Country / tax-system templates. These summarise tax rules: check them against official sources when rules change.
// Fields are documented in ./index.mjs.

export default [
{
  slug: "uk-vat-invoice-template",
  name: "UK VAT invoice",
  title: "UK VAT Invoice Template: HMRC-Ready Free PDF | Kova",
  description: "Free UK VAT invoice template with 20% VAT, VAT number and all the details HMRC requires. Create and download a professional PDF in pounds sterling.",
  h1: "UK VAT invoice template",
  lede: "Create a VAT invoice with all the details HMRC expects: VAT number, rates and totals in pounds sterling. Fill it in, check the preview and download a PDF.",
  cta: "Create a UK VAT invoice",
  blurb: "20% VAT, VAT number and HMRC-required details.",
  preset: {
    currency: "GBP", taxLabel: "VAT", taxRate: 20, dueDays: 30, notes: "Thank you for your business. Payment terms: 30 days.", payment: `Bank: 
Sort code: 
Account number: `,
    items: [
      ["Consultancy services, May 2026 (hours)", 10, 95],
      ["Report preparation", 1, 450],
    ],
  },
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
    ["When do I have to register for VAT in the UK?",
     "You must register if your VAT-taxable turnover goes over the threshold (£90,000 in a rolling 12-month period, as of 2024), or if you expect it to within the next 30 days. You can also register voluntarily below the threshold."],
    ["Can I charge VAT if I'm not registered?",
     "No. Only VAT-registered businesses can charge VAT. If you're not registered, issue an invoice without VAT."],
    ["Can I issue a UK VAT invoice in a foreign currency?",
     "Yes, but HMRC requires the total VAT to also be shown in pounds sterling. Add the sterling VAT amount in the notes if you invoice in another currency."],
    ["How long must I keep VAT invoices?",
     "HMRC generally requires VAT records to be kept for at least 6 years. Kova stores invoices in your browser, so always keep the PDFs you send."],
  ],
},
{
  slug: "eu-vat-invoice-template",
  name: "EU VAT & reverse charge",
  title: "EU VAT Invoice Template with Reverse Charge: Free PDF | Kova",
  description: "Free EU VAT invoice template for cross-border B2B services, including reverse charge wording, VAT numbers and euro amounts. Download a PDF in seconds.",
  h1: "EU VAT invoice template (with reverse charge)",
  lede: "Invoice business clients across the EU correctly, with both VAT numbers, reverse charge wording and euro totals. Built for freelancers and agencies selling cross-border.",
  cta: "Create an EU VAT invoice",
  blurb: "Cross-border B2B services with reverse charge.",
  preset: {
    currency: "EUR", taxLabel: "VAT", taxRate: 0, dueDays: 30, notes: `Reverse charge: VAT to be accounted for by the recipient (Article 196, Council Directive 2006/112/EC).
Customer VAT number: `,
    items: [
      ["Software development services, May 2026 (days)", 8, 550],
      ["UX audit & recommendations report", 1, 1200],
    ],
  },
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
    ["What does 'reverse charge' mean on an invoice?",
     "It means you don't charge VAT, and your business customer accounts for it in their own country instead. It typically applies to B2B services sold between EU member states."],
    ["Do I need my customer's VAT number?",
     "Yes. For a reverse-charge invoice you need a valid VAT number for your customer. Check it on the EU's VIES service first."],
    ["Does reverse charge apply to consumers?",
     "No. If your customer isn't VAT-registered (a consumer), different rules apply, and for many services you'll charge VAT. Special rules (e.g. OSS) apply to digital services sold to consumers."],
    ["Can I use this template for invoices inside Portugal or Italy?",
     "Usually not for official domestic invoices. Those countries require certified invoicing software or national e-invoicing. Kova is ideal for cross-border work and for countries without such mandates."],
  ],
},
{
  slug: "australia-tax-invoice-template",
  name: "Australian tax invoice",
  title: "Australian Tax Invoice Template (GST): Free PDF | Kova",
  description: "Free Australian tax invoice template with 10% GST, ABN and everything the ATO requires. Create and download a professional PDF in Australian dollars.",
  h1: "Australian tax invoice template (GST)",
  lede: "Create a tax invoice with your ABN and 10% GST shown the way the ATO expects. Fill it in, preview it live and download a professional PDF in Australian dollars.",
  cta: "Create an Australian tax invoice",
  blurb: "10% GST, ABN and ATO requirements.",
  preset: {
    currency: "AUD", docTitle: "Tax Invoice", taxLabel: "GST", taxRate: 10, dueDays: 14, notes: "Thank you for your business! Payment due within 14 days.", payment: `Account name: 
BSB: 
Account number: `,
    items: [
      ["Bookkeeping services, May 2026 (hours)", 8, 85],
      ["BAS preparation", 1, 350],
    ],
  },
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
    ["What's the difference between an invoice and a tax invoice in Australia?",
     "A tax invoice is issued by a GST-registered business and contains the details the ATO requires so the buyer can claim GST credits. If you're not GST-registered, you issue a regular invoice."],
    ["What GST rate do I use?",
     "The standard GST rate in Australia is 10%. Some items are GST-free (e.g. most basic food and some health and education services)."],
    ["Do I need the customer's ABN on the invoice?",
     "Only for tax invoices of $1,000 or more, where you must show the buyer's identity or ABN."],
  ],
},
{
  slug: "us-invoice-template",
  name: "US invoice & sales tax",
  title: "US Invoice Template with Sales Tax: Free PDF | Kova",
  description: "Free US invoice template for freelancers and small businesses. Add sales tax if it applies, set Net 30 terms and download a professional PDF in dollars.",
  h1: "US invoice template with sales tax",
  lede: "A clean invoice in US dollars for freelancers, contractors and small businesses. Add state sales tax only if it applies, set your terms, and download a professional PDF.",
  cta: "Create a US invoice",
  blurb: "USD invoices with optional state sales tax.",
  preset: {
    currency: "USD", taxLabel: "Sales tax", taxRate: "", dueDays: 30, notes: "Thank you for your business! Payment terms: Net 30.", payment: `ACH / wire: 
Routing number: 
Account number: `,
    items: [
      ["Marketing consulting, May 2026 (hours)", 15, 120],
      ["Campaign landing page design", 1, 950],
    ],
  },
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
    ["Do I need to charge sales tax on services?",
     "Often not, since many states exempt most services, but it varies. Check your state's department of revenue rules for your specific service."],
    ["What does Net 30 mean?",
     "Payment is due 30 days after the invoice date. Kova sets the due date automatically and shows it on the invoice."],
    ["Should I put my SSN on an invoice?",
     "No. Never put your Social Security number on an invoice. If a client needs a taxpayer ID for their records, provide it on a W-9, or get a free EIN from the IRS to use instead."],
  ],
},
{
  slug: "canada-gst-hst-invoice-template",
  name: "Canada GST/HST invoice",
  title: "Canada GST/HST Invoice Template: Free PDF with PST & QST | Kova",
  description: "Free Canadian invoice template with GST, HST, PST or QST. Add your GST/HST registration number, set your province's rates and download a PDF.",
  h1: "Canada GST/HST invoice template",
  lede: "Create a Canadian invoice with the right sales tax for your province: GST, HST, or GST plus PST/QST. Add your registration number and download a PDF.",
  cta: "Create a Canadian invoice",
  blurb: "GST, HST, PST and QST by province.",
  preset: {
    currency: "CAD", taxLabel: "HST (ON)", taxRate: 13, dueDays: 30, notes: "Thank you for your business! Payment terms: Net 30.",
    items: [
      ["Bookkeeping services, May 2026 (hours)", 10, 65],
      ["Year-end preparation", 1, 450],
    ],
  },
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
    ["How do I show GST and PST on the same invoice?",
     "Set GST (5%) as the main tax, then open 'Add a second tax' and enter PST at your province's rate. Both appear as separate lines."],
    ["Do I charge my province's rate or my customer's?",
     "Usually the rate of the province where the supply is made, which for most services is where your customer is located. Place-of-supply rules can be complex, so check CRA guidance for your case."],
    ["Do I charge GST/HST to clients outside Canada?",
     "Many services exported to non-residents are zero-rated, but conditions apply. Check the CRA rules on exports of services."],
  ],
},
{
  slug: "new-zealand-gst-invoice-template",
  name: "New Zealand GST invoice",
  title: "New Zealand GST Tax Invoice Template: Free PDF | Kova",
  description: "Free New Zealand GST invoice template with 15% GST and your GST number. Meets taxable supply information rules. Download a professional PDF in NZD.",
  h1: "New Zealand GST invoice template",
  lede: "Create a GST invoice in New Zealand dollars with 15% GST and your GST number, laid out with the taxable supply information Inland Revenue expects.",
  cta: "Create a NZ GST invoice",
  blurb: "15% GST and taxable supply information.",
  preset: {
    currency: "NZD", docTitle: "Tax Invoice", taxLabel: "GST", taxRate: 15, dueDays: 20, notes: "Thank you! Payment due on the 20th.", payment: "Bank account: ",
    items: [
      ["Website maintenance: May 2026", 1, 450],
      ["Content updates (hours)", 4, 85],
    ],
  },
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
    ["What is the GST rate in New Zealand?",
     "15% on most goods and services. Some supplies are zero-rated (e.g. many exports) or exempt (e.g. residential rent, some financial services)."],
    ["Do I still need to write 'Tax invoice'?",
     "No, not since April 2023, but it's still widely used and harmless. Kova's NZ template uses it by default; change the document type if you prefer."],
    ["Do I need the buyer's details?",
     "Only for supplies over $1,000, where you need their name and one identifier such as an address or NZBN."],
  ],
},
{
  slug: "india-gst-invoice-template",
  name: "India GST invoice",
  title: "GST Invoice Template for Freelancers in India (incl. Export/LUT) | Kova",
  description: "Free GST invoice template for Indian freelancers and small businesses. CGST + SGST or IGST, SAC codes, and export invoices under LUT. Download a PDF.",
  h1: "GST invoice template for India",
  lede: "Bill Indian clients with CGST + SGST or IGST, or invoice foreign clients for exported services under LUT. Add your GSTIN and SAC codes and download a PDF.",
  cta: "Create a GST invoice",
  blurb: "CGST/SGST, IGST and export invoices under LUT.",
  preset: {
    currency: "INR", docTitle: "Tax Invoice", taxLabel: "CGST", taxRate: 9, tax2Label: "SGST", tax2Rate: 9, dueDays: 15, notes: `Place of supply: Karnataka (29)
SAC: 998314`, payment: `Bank: 
A/c no: 
IFSC: `,
    items: [
      ["IT design & development services, May 2026", 1, 85000],
      ["Website maintenance (hours)", 10, 1500],
    ],
  },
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
    ["What's the GST rate for freelance services?",
     "Most professional and IT services are taxed at 18% (9% CGST + 9% SGST, or 18% IGST)."],
    ["Do I need GST registration as a freelancer?",
     "Generally once your aggregate turnover exceeds ₹20 lakh (₹10 lakh in special category states). Some situations require registration regardless. Check with a CA."],
    ["How do I invoice a US client without GST?",
     "If you've filed an LUT, invoice in USD with no IGST and add the LUT declaration to the notes. Kova supports both features."],
    ["Where do I put the SAC code?",
     "Add it in the item description or the notes, e.g. 'SAC: 998314'."],
  ],
},
{
  slug: "ireland-vat-invoice-template",
  name: "Ireland VAT invoice",
  title: "Ireland VAT Invoice Template: Free PDF (23% VAT) | Kova",
  description: "Free Irish VAT invoice template with 23% VAT, your VAT number and every detail Revenue requires. Create and download a professional PDF in euro.",
  h1: "Ireland VAT invoice template",
  lede: "Create an Irish VAT invoice with your VAT number, the right rate and all the details Revenue expects. Fill it in, preview it and download a PDF in euro.",
  cta: "Create an Irish VAT invoice",
  blurb: "23% VAT and Revenue requirements.",
  preset: {
    currency: "EUR", taxLabel: "VAT", taxRate: 23, dueDays: 30, notes: "Thank you for your business. Payment terms: 30 days.", payment: `IBAN: 
BIC: `,
    items: [
      ["Marketing consultancy, May 2026 (days)", 4, 600],
      ["Campaign report", 1, 400],
    ],
  },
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
    ["What's the standard VAT rate in Ireland?",
     "23%. Reduced rates of 13.5% and 9% apply to specific goods and services."],
    ["When must I issue an Irish VAT invoice?",
     "Generally within 15 days of the end of the month in which you supplied the goods or services."],
    ["I'm not VAT-registered. What do I do?",
     "Issue a normal invoice without VAT and without a VAT number. Leave the tax rate empty in Kova."],
  ],
},
{
  slug: "germany-invoice-template",
  name: "Germany (Rechnung)",
  title: "German Invoice Template (Rechnung) with USt & Kleinunternehmer | Kova",
  description: "Free German invoice (Rechnung) template: 19% or 7% VAT, Kleinunternehmer note (§19 UStG), and all §14 UStG details. Download a PDF in euro.",
  h1: "German invoice template (Rechnung)",
  lede: "Invoice clients in Germany with every detail §14 UStG requires: VAT at 19% or 7%, your tax number, and the Kleinunternehmer note if you don't charge VAT.",
  cta: "Create a German invoice",
  blurb: "19%/7% VAT and Kleinunternehmer rules.",
  preset: {
    currency: "EUR", taxLabel: "USt.", taxRate: 19, dueDays: 14, notes: `Leistungszeitraum / service period: 01.05.2026 – 31.05.2026
Vielen Dank für Ihren Auftrag! Zahlbar innerhalb von 14 Tagen.`, payment: `IBAN: 
BIC: `,
    items: [
      ["Webdesign & Entwicklung / web design & development", 1, 2800],
      ["Beratung / consulting (Std. / hours)", 5, 90],
    ],
  },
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
    ["What are the VAT rates in Germany?",
     "19% standard and 7% reduced (e.g. most food, books, some cultural services)."],
    ["Do I have to state the date of service?",
     "Yes. The Leistungsdatum or service period is mandatory, even if it matches the invoice date. Add it in the notes."],
    ["What do Kleinunternehmer write on invoices?",
     "Show no VAT and add 'Gemäß § 19 UStG wird keine Umsatzsteuer berechnet.' to the notes."],
    ["Can I still send PDF invoices in Germany?",
     "To consumers and foreign clients, yes. For domestic B2B, structured e-invoices are being phased in from 2027–2028, so check which rules apply to you."],
  ],
},
{
  slug: "singapore-gst-invoice-template",
  name: "Singapore GST invoice",
  title: "Singapore GST Tax Invoice Template: Free PDF (9% GST) | Kova",
  description: "Free Singapore tax invoice template with 9% GST, GST registration number and IRAS-required details. Create and download a professional PDF in SGD.",
  h1: "Singapore GST tax invoice template",
  lede: "Create a tax invoice with 9% GST, your GST registration number and every detail IRAS requires. Download a professional PDF in Singapore dollars.",
  cta: "Create a Singapore tax invoice",
  blurb: "9% GST and IRAS tax invoice details.",
  preset: {
    currency: "SGD", docTitle: "Tax Invoice", taxLabel: "GST", taxRate: 9, dueDays: 30, notes: "Thank you for your business. Payment terms: 30 days.",
    items: [
      ["Corporate photography: half-day shoot", 1, 1200],
      ["Image editing & retouching (30 images)", 1, 450],
    ],
  },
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
    ["What is the GST rate in Singapore?",
     "9% since 1 January 2024."],
    ["When can I issue a simplified tax invoice?",
     "When the total including GST is S$1,000 or less."],
    ["I'm not GST-registered. What do I issue?",
     "A normal invoice without GST. Change the document type to 'Invoice' and leave the tax rate empty."],
  ],
},
];
