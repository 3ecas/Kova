// Invoicing guides (how-tos, explainers, email templates).
// Fields are documented in ./index.mjs.

export default [
{
  slug: "how-to-write-an-invoice",
  name: "How to write an invoice",
  title: "How to Write an Invoice: Step-by-Step Guide + Free Template | Kova",
  description: "Learn how to write an invoice step by step: what to include, how to number it, payment terms and how to send it. Plus a free invoice template.",
  h1: "How to write an invoice (step by step)",
  lede: "Everything a professional invoice needs, in nine simple steps, plus a free template that does the formatting and maths for you.",
  cta: "Open the free template",
  blurb: "A 9-step guide to writing a professional invoice.",
  preset: {
    currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 14, notes: "Thank you for your business! Payment is due within 14 days.",
    items: [
      ["Describe the product or service you provided", 1, 500],
    ],
  },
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
    ["What is the minimum an invoice must contain?",
     "At minimum: your details, your client's details, a unique invoice number, the date, a description of what you're charging for, the amount due, and how to pay. Some countries require extra details, such as VAT numbers."],
    ["Can I write an invoice in Word or Excel?",
     "You can, but you'll have to handle the formatting, numbering and calculations yourself. A generator like Kova does that automatically and produces a clean PDF."],
    ["Should invoices be sent as PDFs?",
     "Yes. PDFs look the same on every device, can't be accidentally edited, and are what most accounts teams expect."],
  ],
},
{
  slug: "invoice-payment-terms",
  name: "Payment terms (Net 30)",
  title: "Invoice Payment Terms Explained: Net 30, Net 15, Due on Receipt | Kova",
  description: "What do Net 30, Net 15, 2/10 Net 30 and due on receipt mean? A plain-English guide to invoice payment terms, late fees and how to get paid faster.",
  h1: "Invoice payment terms explained",
  lede: "Net 30, 2/10 Net 30, due on receipt: what each term means, which to choose, and how to word late payment terms so you get paid on time.",
  cta: "Create an invoice with Net 30",
  blurb: "Net 30, Net 15, due on receipt and late fees.",
  preset: {
    currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 30, notes: "Payment terms: Net 30. Payment is due within 30 days of the invoice date.",
    items: [
      ["Services rendered, May 2026", 1, 2000],
    ],
  },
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
    ["Does Net 30 include weekends?",
     "Yes. Net 30 means 30 calendar days from the invoice date, not 30 business days."],
    ["Does Net 30 start from the invoice date or delivery date?",
     "Usually from the invoice date, unless your contract says otherwise. That's why it's best to invoice as soon as you deliver."],
    ["What does 2/10 Net 30 mean?",
     "The client can take a 2% discount if they pay within 10 days. Otherwise, the full amount is due within 30 days."],
    ["How do I set payment terms in Kova?",
     "Set the due date in 'Invoice details' and add your terms to the notes. Opening this template pre-fills Net 30 for you."],
  ],
},
{
  slug: "invoice-vs-receipt",
  name: "Invoice vs. receipt",
  title: "Invoice vs. Receipt: What's the Difference? (+ Free Templates) | Kova",
  description: "Invoice vs receipt explained: an invoice requests payment, a receipt confirms it. See when to use each, what to include, and create both for free.",
  h1: "Invoice vs. receipt: what's the difference?",
  lede: "An invoice asks for payment. A receipt proves it was paid. Here's when to use each, what goes on them, and how to create both for free.",
  cta: "Create an invoice",
  blurb: "When to send each, and what goes on them.",
  preset: {
    currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 14, notes: "Thank you for your business!",
    items: [
      ["Describe what you provided", 1, 250],
    ],
  },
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
    ["Can an invoice be used as a receipt?",
     "Not on its own, since an invoice shows money owed. A paid invoice (marked 'Paid', with date and method) can serve as proof of payment for many purposes."],
    ["Is a receipt required by law?",
     "It depends on your country and the type of sale. Many businesses issue receipts for all payments as good practice."],
    ["What's a 'paid invoice'?",
     "An invoice marked as paid, often with a 'PAID' stamp. Kova adds this automatically when you mark an invoice as paid in your history."],
  ],
},
{
  slug: "invoice-numbering",
  name: "Invoice numbering",
  title: "How to Number Invoices: Formats, Rules & Examples | Kova",
  description: "How to number invoices correctly: sequential formats, yearly resets, client prefixes and the rules tax authorities expect. With examples and a free template.",
  h1: "How to number your invoices",
  lede: "Invoice numbers keep your records clean and are required by tax authorities in many countries. Here are the rules, the best formats, and the mistakes to avoid.",
  cta: "Create a numbered invoice",
  blurb: "Formats, rules and examples.",
  preset: {
    currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 14, notes: "Thank you for your business!",
    items: [
      ["Describe what you provided", 1, 250],
    ],
  },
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
    ["Can I start my invoice numbers at 1000?",
     "Yes. You can start anywhere, as long as numbers are unique and sequential from then on."],
    ["Can I reset invoice numbers each year?",
     "In many countries, yes, if the year is part of the number (e.g. 2026-001) so every number stays unique. Some countries (e.g. India) explicitly use a financial-year series."],
    ["What if I made a mistake on a sent invoice?",
     "Don't delete it. Issue a credit note (or corrected invoice) and keep the original for your records."],
  ],
},
{
  slug: "payment-reminder-email-templates",
  name: "Payment reminder emails",
  title: "Payment Reminder Email Templates for Late Invoices (Copy & Paste) | Kova",
  description: "Polite, effective payment reminder email templates for overdue invoices, from friendly nudge to final notice. Copy, paste and get paid faster.",
  h1: "Payment reminder email templates",
  lede: "Five copy-and-paste emails, from a friendly heads-up before the due date to a firm final notice, that get overdue invoices paid without damaging the relationship.",
  cta: "Create an invoice",
  blurb: "Copy-and-paste emails for late payments.",
  preset: {
    currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 14, notes: "Thank you for your business! Late payments may incur interest of 1.5% per month.",
    items: [
      ["Describe what you provided", 1, 1000],
    ],
  },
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
    ["How soon should I send a payment reminder?",
     "A friendly reminder a few days before the due date, then on the due date, then 7 and 14 days overdue works well."],
    ["Can I charge interest on late invoices?",
     "If your terms allow it, and in many countries the law gives businesses the right to statutory late-payment interest on B2B debts. See our payment terms guide."],
    ["What if the client still doesn't pay?",
     "Consider a formal letter before action, a small-claims court, or a collection agency, depending on the amount and your country."],
  ],
},
{
  slug: "international-invoicing",
  name: "Invoicing international clients",
  title: "How to Invoice International Clients: Currency, Tax & Payments | Kova",
  description: "How to invoice clients abroad: which currency to use, VAT and reverse charge, exchange rates, and the cheapest ways to get paid. With a free template.",
  h1: "How to invoice international clients",
  lede: "Working with clients abroad? Here's how to choose the currency, handle VAT and tax, include the right bank details, and avoid losing money to fees and exchange rates.",
  cta: "Create an international invoice",
  blurb: "Currency, tax and getting paid abroad.",
  preset: {
    currency: "USD", taxLabel: "VAT", taxRate: "", dueDays: 30, notes: "All amounts in USD. Please cover any bank transfer fees.", payment: `Account holder: 
IBAN: 
BIC/SWIFT: 
Bank name & address: `,
    items: [
      ["Product design services, May 2026", 1, 3200],
    ],
  },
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
    ["Should I write invoices in English?",
     "English is widely accepted in international business, but some countries expect invoices in the local language for domestic tax purposes. For cross-border B2B, English is usually fine."],
    ["Which exchange rate should I use?",
     "If you invoice in a foreign currency, many tax authorities expect you to record the value in your own currency at an official or consistent rate. Check your local rules."],
    ["How do I avoid bank fees eating my income?",
     "Use a multi-currency account with local bank details, and state on your invoice that the client covers transfer fees."],
  ],
},
];
