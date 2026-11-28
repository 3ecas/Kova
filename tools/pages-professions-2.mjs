// Batch 2: more professions. Same fields as tools/pages.mjs.
const terms = d => `Thank you for your business! Payment is due within ${d} days.`;

// Small helper so every trade page follows the same high-quality structure
// without repeating boilerplate. Keep wording specific to each trade.
const page = o => ({ group: "profession", ...o });

export const professions2 = [
  page({
    slug: "electrician-invoice-template", name: "Electrician",
    title: "Electrician Invoice Template: Free Labour & Parts PDF | Kova",
    description: "Free electrician invoice template. Bill call-out fees, labour and parts, add certificates and job details, and download a professional PDF on site.",
    h1: "Electrician invoice template",
    lede: "Bill call-out fees, labour and parts clearly, straight from the job. Fill it in on your phone, download a PDF and send it before you leave the site.",
    cta: "Create an electrician invoice", blurb: "Call-outs, labour, parts and certification.",
    preset: { currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 14, notes: terms(14),
      items: [["Call-out fee", 1, 85], ["Labour: install 6 LED downlights & dimmer (hours)", 3.5, 70], ["Parts: LED downlights ×6, dimmer switch, cable", 1, 214], ["Electrical installation certificate", 1, 60]] },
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
      ["Should parts and labour be on separate lines?", "Yes. It's more transparent, it helps customers compare against your quote, and in some places parts and labour are taxed differently."],
      ["Can I add a call-out fee?", "Yes. Add it as its own line item, e.g. 'Call-out fee (first 30 minutes included)'."],
      ["Can I create invoices on my phone?", "Yes. Kova works in any mobile browser with no app to install, and you can download the PDF straight to your phone."],
    ],
  }),
  page({
    slug: "plumber-invoice-template", name: "Plumber",
    title: "Plumbing Invoice Template: Free PDF for Plumbers | Kova",
    description: "Free plumbing invoice template for call-outs, emergency rates, labour and parts. Create and download a professional plumber invoice PDF in a minute.",
    h1: "Plumbing invoice template",
    lede: "Invoice call-outs, emergency work, labour and parts in a clean, professional format. Create it on your phone and send it before you leave the job.",
    cta: "Create a plumbing invoice", blurb: "Call-outs, emergency rates, labour and parts.",
    preset: { currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 7, notes: terms(7),
      items: [["Emergency call-out (evening rate)", 1, 120], ["Labour: replace leaking kitchen mixer tap (hours)", 1.5, 75], ["Parts: mixer tap, flexible hoses, isolation valves", 1, 138]] },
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
      ["Should I itemise every part?", "List major parts individually and group small consumables ('fittings & sundries'). Customers mainly want to see what was installed."],
      ["Can I invoice a landlord instead of the tenant?", "Yes. Put the landlord or agent in 'Bill to' and include the property address and their job reference in the invoice."],
      ["What payment terms suit plumbers?", "Short terms work best: due on completion, or within 7 days. For commercial clients, 14–30 days is common."],
    ],
  }),
  page({
    slug: "handyman-invoice-template", name: "Handyman",
    title: "Handyman Invoice Template: Free & Printable PDF | Kova",
    description: "Free handyman invoice template for small repairs, odd jobs, hourly labour and materials. Create a professional PDF invoice on your phone in a minute.",
    h1: "Handyman invoice template",
    lede: "Turn a list of odd jobs into a clear, professional invoice. Bill by the hour or by the task, add materials, and send a PDF from your phone.",
    cta: "Create a handyman invoice", blurb: "Odd jobs, hourly labour and materials.",
    preset: { currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 7, notes: terms(7),
      items: [["Labour (hours): mount TV, hang 4 shelves, fix sticking door", 3, 55], ["Materials: wall anchors, brackets, hinges", 1, 46], ["Disposal of old fixtures", 1, 25]] },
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
      ["Should I charge hourly or per job?", "Per-job pricing is easier for customers to accept; hourly protects you on unpredictable work. Many handymen quote per job for common tasks and hourly for everything else."],
      ["Can I add a trip charge?", "Yes. Add it as a separate line, e.g. 'Travel / trip charge'."],
      ["Do I need to charge tax?", "Only if you're registered for sales tax, VAT or GST where you work. Set your tax rate in the editor, or leave it empty."],
    ],
  }),
  page({
    slug: "landscaping-invoice-template", name: "Landscaping & lawn care",
    title: "Landscaping & Lawn Care Invoice Template: Free PDF | Kova",
    description: "Free landscaping and lawn care invoice template. Bill recurring mowing, garden maintenance, plants and materials. Download a professional PDF instantly.",
    h1: "Landscaping & lawn care invoice template",
    lede: "Bill recurring mowing, seasonal clean-ups and landscaping projects with plants and materials listed clearly. Monthly invoices for regulars in a minute.",
    cta: "Create a landscaping invoice", blurb: "Recurring mowing, clean-ups, plants and materials.",
    preset: { currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 14, notes: terms(14),
      items: [["Lawn mowing & edging: weekly visits (4 in May)", 4, 45], ["Hedge trimming & green-waste removal", 1, 120], ["Plants: 12 × perennials, mulch (3 bags)", 1, 96]] },
    sections: [
      ["Invoicing recurring garden maintenance", `
        <p>For weekly or fortnightly customers, send <b>one invoice per month</b> listing the number of visits ("Lawn mowing, 4 visits in May"). It's less admin for you and one payment for the customer. With Kova Pro, duplicate last month's invoice and just change the dates.</p>`],
      ["Landscaping projects", `
        <ul>
          <li>Split <b>labour, plants, materials</b> (soil, gravel, paving) and <b>equipment hire</b> into separate lines.</li>
          <li>Take a <b>deposit</b> before buying plants and materials for big projects.</li>
          <li>Note any <b>plant guarantee</b> or aftercare advice in the notes.</li>
        </ul>`],
    ],
    faq: [
      ["Should I invoice after every mow?", "For regular customers, monthly invoicing is easier for everyone. Invoice one-off jobs immediately."],
      ["How do I charge for green-waste removal?", "Add it as its own line, either a fixed fee or by the load."],
      ["Can I invoice seasonal packages?", "Yes. Add a line such as 'Spring maintenance package' at your package price."],
    ],
  }),
  page({
    slug: "painting-invoice-template", name: "Painter & decorator",
    title: "Painting Invoice Template: Free for Painters & Decorators | Kova",
    description: "Free painting and decorating invoice template. Bill labour by room or by hour, paint and materials, and prep work. Download a professional PDF.",
    h1: "Painting & decorating invoice template",
    lede: "Bill by the room, by the hour or by the job, with paint, materials and prep work shown clearly. Create a professional PDF in under a minute.",
    cta: "Create a painting invoice", blurb: "Rooms, prep work, paint and materials.",
    preset: { currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 7, notes: terms(7),
      items: [["Prep: fill, sand & mask, living room and hallway", 1, 280], ["Painting: living room (walls & ceiling, 2 coats)", 1, 650], ["Painting: hallway & stairs", 1, 520], ["Paint & materials", 1, 210]] },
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
      ["Should I include the paint colours on the invoice?", "It's a nice touch. Customers can then buy matching paint for future touch-ups. Add them in the notes or item descriptions."],
      ["Can I invoice per room?", "Yes. Add one line per room with a fixed price, then add materials separately."],
      ["When should I take a deposit?", "On larger jobs, before buying materials. A deposit invoice in Kova takes a minute."],
    ],
  }),
  page({
    slug: "tutoring-invoice-template", name: "Tutor",
    title: "Tutoring Invoice Template: Free for Private Tutors | Kova",
    description: "Free tutoring invoice template for private tutors. Bill lessons by the hour or in packages, list session dates and download a professional PDF.",
    h1: "Tutoring invoice template",
    lede: "Bill parents or students for lessons and packages with every session date listed. Professional, clear and ready to send in under a minute.",
    cta: "Create a tutoring invoice", blurb: "Lessons, packages and session dates.",
    preset: { currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 7, notes: "Thank you! Payment is due within 7 days. Lessons cancelled with less than 24 hours' notice are charged in full.",
      items: [["Maths tutoring, GCSE/high school (hours): 3, 10, 17, 24 May", 4, 40], ["Exam practice materials", 1, 15]] },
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
      ["Should I invoice in advance or after lessons?", "Both are common. Invoicing in advance for the month or package reduces late cancellations and unpaid lessons."],
      ["How do I handle late cancellations?", "State your policy on the invoice (e.g. 'Cancellations under 24 hours are charged in full') and add any chargeable cancelled lessons as a line."],
      ["Can I bill two children on one invoice?", "Yes. Add a line per child, e.g. 'Maths: Emma (4 × 1 hr)' and 'English: Leo (4 × 1 hr)'."],
    ],
  }),
  page({
    slug: "personal-trainer-invoice-template", name: "Personal trainer",
    title: "Personal Trainer Invoice Template: Free PDF | Kova",
    description: "Free personal trainer invoice template. Bill sessions, packages, online coaching and nutrition plans, and download a professional PDF in a minute.",
    h1: "Personal trainer invoice template",
    lede: "Invoice sessions, training packages, online coaching and nutrition plans with a clean, professional PDF that matches the service you deliver.",
    cta: "Create a PT invoice", blurb: "Sessions, packages and online coaching.",
    preset: { currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 7, notes: "Thank you for training with me! Sessions cancelled with less than 24 hours' notice are charged in full.",
      items: [["Personal training package: 10 × 60-min sessions", 1, 550], ["Personalised nutrition plan", 1, 90]] },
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
      ["Should packages have an expiry date?", "Many trainers set one (e.g. 10 sessions within 3 months) to keep clients consistent. Mention it on the invoice."],
      ["How do I invoice online coaching?", "As a monthly line item, e.g. 'Online coaching: June 2026', invoiced at the start of each month."],
      ["Can I add my logo?", "Yes. Upload your logo in the editor and it appears on every invoice."],
    ],
  }),
  page({
    slug: "music-teacher-invoice-template", name: "Music teacher",
    title: "Music Lesson Invoice Template: Free for Music Teachers | Kova",
    description: "Free music lesson invoice template for piano, guitar, voice and other teachers. Bill termly or monthly lessons and download a professional PDF.",
    h1: "Music lesson invoice template",
    lede: "Bill piano, guitar, voice or any instrument lessons by the month or by the term, with every lesson date listed. Simple for parents, quick for you.",
    cta: "Create a music lesson invoice", blurb: "Monthly or termly instrument lessons.",
    preset: { currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 7, notes: "Thank you! Term fees are payable in advance. Missed lessons can't be refunded but may be rescheduled with 24 hours' notice.",
      items: [["Piano lessons, 30 min: Spring term (10 lessons)", 10, 28], ["Exam entry fee (Grade 3)", 1, 62], ["Sheet music & theory book", 1, 18]] },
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
      ["Should I charge for missed lessons?", "Most teachers do, with a clear policy, since the time is reserved. Put your policy in the invoice notes."],
      ["Can I bill siblings on one invoice?", "Yes. Add one line per student, e.g. 'Piano, Mia (10 × 30 min)'."],
      ["How do I bill exam fees?", "Add them as a separate line, at cost or with an admin fee, as you prefer."],
    ],
  }),
  page({
    slug: "videography-invoice-template", name: "Videographer",
    title: "Videography Invoice Template: Free PDF for Video Production | Kova",
    description: "Free videography invoice template for shoot days, editing, crew, equipment and licensing. Create and download a professional video production invoice.",
    h1: "Videography invoice template",
    lede: "Invoice shoot days, editing, crew, equipment and music licensing in one clear document, from wedding films to corporate video productions.",
    cta: "Create a video invoice", blurb: "Shoot days, editing, crew and licensing.",
    preset: { currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 14, notes: terms(14),
      items: [["Filming: full shoot day (10 hours), 2-camera setup", 1, 1400], ["Editing & colour grading: 3-min brand film + 3 social cut-downs", 1, 1100], ["Music licensing (commercial, 1 year)", 1, 120], ["Drone footage", 1, 250]] },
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
      ["Should I charge for raw footage?", "Many videographers do, either as an add-on or not at all. If you offer it, list it as a separate line item."],
      ["How do I invoice music licensing?", "Add a line for each licence, ideally at cost plus any admin fee, and note what the licence covers."],
      ["When should the final payment be due?", "Commonly before or on delivery of the final files."],
    ],
  }),
  page({
    slug: "translation-invoice-template", name: "Translator",
    title: "Translation Invoice Template: Free for Translators | Kova",
    description: "Free translation invoice template. Bill per word, per page or per hour, add language pairs and rush fees, and invoice clients worldwide in 26 currencies.",
    h1: "Translation invoice template",
    lede: "Bill per word, per page or per hour, with language pairs and rush fees listed clearly. Invoice agencies and direct clients worldwide in their currency.",
    cta: "Create a translation invoice", blurb: "Per-word pricing, language pairs, rush fees.",
    preset: { currency: "EUR", taxLabel: "VAT", taxRate: "", dueDays: 30, notes: "Thank you! Payment due within 30 days of the invoice date.",
      items: [["Translation PT > EN: product catalogue (words)", 4200, 0.09], ["Proofreading EN: website copy (hours)", 3, 35], ["Rush fee (48-hour turnaround), 25%", 1, 94.5]] },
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
      ["How do I invoice per word?", "Enter the word count as the quantity and your per-word rate (e.g. 0.09) as the rate. Kova calculates the total."],
      ["Do I need a PO number for agencies?", "Usually yes. Most agencies won't process invoices without their job or PO number, so put it in the Reference field."],
      ["Should I charge a minimum fee?", "Many translators set a minimum charge for short texts. Add it as a line such as 'Minimum charge'."],
    ],
  }),
  page({
    slug: "virtual-assistant-invoice-template", name: "Virtual assistant",
    title: "Virtual Assistant Invoice Template: Free PDF | Kova",
    description: "Free virtual assistant invoice template. Bill hourly work, monthly retainers and task packages, and send a professional PDF to clients anywhere.",
    h1: "Virtual assistant invoice template",
    lede: "Bill hourly tasks, monthly retainers and packages with a polished PDF your clients can approve in seconds, wherever in the world they are.",
    cta: "Create a VA invoice", blurb: "Hourly tasks, retainers and packages.",
    preset: { currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 7, notes: "Thank you! Retainer hours are invoiced in advance; additional hours are billed at the end of the month.",
      items: [["Monthly retainer: 20 hours (June 2026)", 1, 600], ["Additional hours (May overage)", 3.5, 32]] },
    sections: [
      ["Retainers, hourly work and overage", `
        <p>Most VAs work on a <b>monthly retainer</b>: a block of hours billed in advance. Hours beyond the retainer are billed as <b>overage</b> on the next invoice. Keep these as two separate lines so clients can see both at a glance. For hourly-only clients, group tasks by category ("Inbox & calendar management, 6 hrs").</p>`],
      ["Tips for VA invoicing", `
        <ul>
          <li>Share a brief task log or time report with each invoice.</li>
          <li>Invoice retainers on the same date each month.</li>
          <li>Invoice in the client's currency to avoid conversion friction.</li>
          <li>With Kova Pro, duplicate last month's invoice and save each client's details.</li>
        </ul>`],
    ],
    faq: [
      ["Should retainers be paid in advance?", "Yes, that's standard. It secures your time for the client and protects your income."],
      ["Do unused retainer hours roll over?", "That's your policy to set. State it on your contract and in the invoice notes."],
      ["Can I invoice clients in other countries?", "Yes. Choose any of 26 currencies. See our guide to invoicing international clients for tax tips."],
    ],
  }),
  page({
    slug: "social-media-manager-invoice-template", name: "Social media manager",
    title: "Social Media Manager Invoice Template: Free PDF | Kova",
    description: "Free social media manager invoice template. Bill monthly management packages, content creation and ad spend, and download a professional PDF.",
    h1: "Social media manager invoice template",
    lede: "Invoice monthly management packages, content creation and ad management, with ad spend kept clearly separate from your fees.",
    cta: "Create a social media invoice", blurb: "Monthly packages, content and ad spend.",
    preset: { currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 14, notes: terms(14),
      items: [["Social media management: Instagram & LinkedIn (June 2026)", 1, 900], ["Content creation: 12 graphics + 4 short videos", 1, 600], ["Paid ads management fee", 1, 250], ["Ad spend (reimbursed at cost, receipts attached)", 1, 500]] },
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
      ["Should I invoice monthly in advance?", "Most social media managers do, since it secures the month's work before it starts."],
      ["How do I charge for ad management?", "Either a flat monthly fee or a percentage of ad spend (often 10–20%). Show it separately from the spend itself."],
      ["Can I reuse last month's invoice?", "With Kova Pro, you can duplicate any past invoice and just update the month."],
    ],
  }),
  page({
    slug: "marketing-agency-invoice-template", name: "Marketing agency",
    title: "Marketing Agency Invoice Template: Free Professional PDF | Kova",
    description: "Free marketing agency invoice template for retainers, campaigns, SEO, PPC management and third-party costs. Add your brand and download a PDF.",
    h1: "Marketing agency invoice template",
    lede: "A polished invoice for retainers, campaigns and project work, with third-party costs separated and your agency's branding front and centre.",
    cta: "Create an agency invoice", blurb: "Retainers, campaigns and third-party costs.",
    preset: { currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 30, notes: "Thank you for your partnership. Payment terms: Net 30.",
      items: [["Monthly marketing retainer: June 2026", 1, 4500], ["SEO content: 4 long-form articles", 4, 400], ["PPC management (15% of $6,000 spend)", 1, 900], ["Stock imagery licences (at cost)", 1, 120]] },
    sections: [
      ["Structure your agency invoice", `
        <ul>
          <li><b>Retainer</b> as one line with the month covered.</li>
          <li><b>Project work</b> outside the retainer as separate lines, each matching an approved estimate.</li>
          <li><b>Media and third-party costs</b> (ad spend, printing, stock, software) clearly marked as pass-through costs.</li>
          <li>The client's <b>PO number</b> in the Reference field.</li>
        </ul>`],
      ["Look like the agency you are", `
        <p>Your invoice is one of the most-read documents you send. Add your logo, and with Kova Pro, your brand colour and no "Made with Kova" footer. Save each client once and duplicate monthly retainer invoices in one click.</p>`],
    ],
    faq: [
      ["What payment terms do agencies use?", "Net 30 is typical for retainers; some agencies bill retainers in advance and projects 50% upfront."],
      ["Should I mark up third-party costs?", "Many agencies add a handling fee (often 10–15%). Whatever you do, agree it in your contract."],
      ["Can I remove the Kova branding?", "Yes. Kova Pro removes the footer and lets you set your own brand colour."],
    ],
  }),
  page({
    slug: "dj-invoice-template", name: "DJ",
    title: "DJ Invoice Template: Free PDF for Mobile DJs & Events | Kova",
    description: "Free DJ invoice template for weddings, parties and club events. Bill performance fees, equipment, lighting and travel, and track your booking deposit.",
    h1: "DJ invoice template",
    lede: "Invoice weddings, parties and events with performance fees, equipment and travel clearly listed, and your booking deposit already accounted for.",
    cta: "Create a DJ invoice", blurb: "Performance fees, equipment and deposits.",
    preset: { currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 7, notes: "Thank you for booking! Booking deposit of $300 received. Balance due 7 days before the event.",
      items: [["DJ performance: wedding reception, 6 hours (14 June)", 1, 1100], ["Lighting package & dance-floor uplighting", 1, 250], ["Ceremony PA & wireless microphones", 1, 150], ["Booking deposit received", 1, -300]] },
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
      ["When should a DJ get paid?", "Commonly a deposit at booking and the balance 7–14 days before the event, so you're never chasing payment afterwards."],
      ["How do I show a deposit already paid?", "Add a line 'Deposit received' with a negative rate, e.g. −300. The total updates automatically."],
      ["How do I bill overtime?", "Add an 'Additional hour' line after the event and send a short follow-up invoice."],
    ],
  }),
  page({
    slug: "makeup-artist-invoice-template", name: "Makeup artist",
    title: "Makeup Artist Invoice Template: Free PDF for MUAs | Kova",
    description: "Free makeup artist invoice template for bridal parties, events and shoots. Bill per person, trials, travel and early-start fees. Download a PDF.",
    h1: "Makeup artist invoice template",
    lede: "Invoice bridal parties, events and photo shoots with per-person pricing, trials, travel and early-start fees, in a beautiful, professional PDF.",
    cta: "Create a makeup invoice", blurb: "Bridal parties, trials, travel and early starts.",
    preset: { currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 7, notes: "Thank you for booking! Retainer of $150 received. Balance due on the day.",
      items: [["Bridal makeup (incl. lashes)", 1, 220], ["Bridesmaid makeup", 4, 85], ["Bridal trial (12 April)", 1, 90], ["Early start fee (before 7am)", 1, 50], ["Travel to venue", 1, 40]] },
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
      ["Should I charge for trials separately?", "Most MUAs do, since a trial is a full appointment. Add it as its own line."],
      ["How do I bill several people?", "Use the quantity: e.g. 'Bridesmaid makeup × 4' at your per-person rate."],
      ["Can I add my logo and colours?", "Yes. Add your logo for free; Kova Pro adds your own brand colour and removes our footer."],
    ],
  }),
  page({
    slug: "event-planner-invoice-template", name: "Event planner",
    title: "Event Planner Invoice Template: Free PDF | Kova",
    description: "Free event planner invoice template for weddings, corporate events and parties. Bill planning fees, vendor costs and payment instalments clearly.",
    h1: "Event planner invoice template",
    lede: "Invoice planning fees, vendor costs and staged payments for weddings, corporate events and parties, all in one clear, professional document.",
    cta: "Create an event invoice", blurb: "Planning fees, vendors and instalments.",
    preset: { currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 14, notes: "Thank you! This is instalment 2 of 3. Final instalment due 30 days before the event.",
      items: [["Full event planning & coordination: instalment 2 of 3", 1, 2000], ["On-the-day coordination team (2 assistants)", 1, 600], ["Décor & florals (vendor invoice attached, at cost)", 1, 3400]] },
    sections: [
      ["Planning fees vs. vendor costs", `
        <p>Keep <b>your fee</b> and <b>vendor costs</b> on separate lines. If clients pay vendors through you, attach vendor invoices and mark costs as "at cost" or show your agreed commission. Transparency builds the trust that wins referrals.</p>`],
      ["Instalment schedules", `
        <p>Large events are usually paid in instalments, e.g. 30% to book, 40% midway, 30% a month before the event. Name each invoice clearly ("Instalment 2 of 3") and give every instalment its own invoice number.</p>`],
    ],
    faq: [
      ["How should event planners charge?", "A flat fee, a percentage of the event budget (often 10–20%), or hourly for partial planning. Your invoice should match the model in your contract."],
      ["Should final payment be due before the event?", "Yes. Most planners require full payment before the event date."],
      ["Can I attach vendor invoices?", "Send them alongside your Kova PDF in the same email."],
    ],
  }),
  page({
    slug: "interior-design-invoice-template", name: "Interior designer",
    title: "Interior Design Invoice Template: Free PDF | Kova",
    description: "Free interior design invoice template. Bill design fees, hourly consultations, furniture and procurement with markup, and download a professional PDF.",
    h1: "Interior design invoice template",
    lede: "Bill design fees, consultations and procurement in a document as polished as your projects, with furniture and markups clearly itemised.",
    cta: "Create a design invoice", blurb: "Design fees, consultations and procurement.",
    preset: { currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 14, notes: terms(14),
      items: [["Design fee: living & dining room concept (phase 2 of 3)", 1, 2400], ["Site visits & consultations (hours)", 6, 120], ["Procurement: sofa, 2 armchairs, rug (incl. 15% handling)", 1, 6210]] },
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
      ["Should I show my markup?", "That depends on your contract. Some designers show cost plus a handling fee; others quote a single retail price. Be consistent."],
      ["When should I invoice for furniture?", "Before you order. Ask for full payment for procurement upfront."],
      ["Can I invoice by project phase?", "Yes. Label each line by phase, e.g. 'Design fee: phase 2 of 3'."],
    ],
  }),
  page({
    slug: "bookkeeping-invoice-template", name: "Bookkeeper & accountant",
    title: "Bookkeeping & Accounting Invoice Template: Free PDF | Kova",
    description: "Free invoice template for bookkeepers and accountants. Bill monthly packages, payroll, tax returns and extra hours. Download a professional PDF.",
    h1: "Bookkeeping & accounting invoice template",
    lede: "Invoice monthly bookkeeping packages, payroll, year-end work and tax returns with a clean, professional PDF your clients will trust.",
    cta: "Create a bookkeeping invoice", blurb: "Monthly packages, payroll and tax returns.",
    preset: { currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 14, notes: terms(14),
      items: [["Monthly bookkeeping package: May 2026 (up to 150 transactions)", 1, 350], ["Payroll: 6 employees", 6, 12], ["Catch-up bookkeeping (hours)", 4, 55]] },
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
      ["Should I bill monthly in advance?", "Many firms bill packages at the start of the month, often via direct debit. Extras are billed in arrears."],
      ["How do I price payroll?", "Per employee per pay run is common, so use the quantity column for the number of employees."],
      ["Can I save my regular clients?", "With Kova Pro, save clients and duplicate last month's invoice in one click."],
    ],
  }),
  page({
    slug: "it-services-invoice-template", name: "IT support",
    title: "IT Services Invoice Template: Free for IT Support & MSPs | Kova",
    description: "Free IT services invoice template for support contracts, hourly call-outs, hardware and software licences. Download a professional PDF invoice.",
    h1: "IT services invoice template",
    lede: "Invoice support contracts, call-outs, hardware and software licences with every item clear, for freelance IT technicians and small managed service providers.",
    cta: "Create an IT invoice", blurb: "Support contracts, hardware and licences.",
    preset: { currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 14, notes: terms(14),
      items: [["Managed IT support: June 2026 (12 users)", 12, 45], ["On-site call-out: network outage, 3 June (hours)", 2.5, 95], ["Hardware: business Wi-Fi access point", 1, 189], ["Microsoft 365 Business licences (monthly)", 12, 12.5]] },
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
        <p>Invoice support contracts and licences on the same day each month. With Kova Pro, duplicate last month's invoice, update the user count, and you're done.</p>`],
    ],
    faq: [
      ["Should I bill per user or per device?", "Both are common for managed IT. Per user is simpler for most small businesses."],
      ["Should I mark up hardware?", "Most IT providers do, typically 10–20%. It covers sourcing, setup time and warranty handling."],
      ["Can I add ticket numbers?", "Yes. Include them in the line description, e.g. 'Ticket #4821: email migration'."],
    ],
  }),
  page({
    slug: "pet-sitting-invoice-template", name: "Pet sitter & dog walker",
    title: "Pet Sitting & Dog Walking Invoice Template: Free PDF | Kova",
    description: "Free pet sitting and dog walking invoice template. Bill walks, visits, overnight stays and holiday rates, and download a professional PDF in a minute.",
    h1: "Pet sitting & dog walking invoice template",
    lede: "Bill walks, drop-in visits and overnight stays with dates and pets listed clearly. Weekly or monthly invoices for regulars in seconds.",
    cta: "Create a pet care invoice", blurb: "Walks, visits, overnight stays.",
    preset: { currency: "USD", taxLabel: "Tax", taxRate: "", dueDays: 7, notes: "Thank you for trusting me with Bella & Max!",
      items: [["Dog walks, 30 min: weekdays 3–14 June (Bella & Max)", 10, 22], ["Overnight pet sitting: 7–9 June", 2, 75], ["Holiday surcharge", 1, 20]] },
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
      ["Should I charge extra for holidays?", "Many sitters add a holiday surcharge on public holidays. Show it as its own line."],
      ["How do I bill for a second pet?", "Add an 'Additional pet' line, or include both pets in the walk description at a combined rate."],
      ["Do clients pay before or after?", "Regular walks are usually billed weekly or monthly after; holiday stays are often paid in advance."],
    ],
  }),
];
