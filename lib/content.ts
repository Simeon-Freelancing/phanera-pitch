// All page wording lives here. Edit this file to change text, dates or lists.

export const site = {
  name: 'Phanera Capital',
  title: 'Phanera Consumer Health Pitch Challenge 2027',
  url: 'https://pitch.phaneracapital.com',
  email: 'enquiries@phaneracapital.com',
  location: 'Lagos, Nigeria',
  description:
    'A request for startups. If you are solving consumer health problems in Nigeria with digital health and AI, send us your deck. Winning entries will get up to $100k equity investment. Apply 5 to 31 January 2027.',
  socialDescription:
    'Calling startups solving consumer health problems in Nigeria with digital health and AI. Up to $100k equity investment. Apply by 31 January.',
};

// Changing the dates: update the two timestamps AND the wording below them.
export const window_ = {
  opens: '2027-01-05T00:00:00+01:00',
  closes: '2027-02-01T00:00:00+01:00', // midnight at the end of 31 January, Lagos time
};
export const dates = {
  open: '5 January',
  close: '31 January',
  reply: '9 February',
  demoDay: '25 February',
  range: '5 to 31 January 2027',
};

export const nav = [
  { href: '#requests', label: 'What we want' },
  { href: '#who', label: 'Who can apply' },
  { href: '#dates', label: 'Dates' },
  { href: '#judging', label: 'Judging' },
  { href: '#questions', label: 'Questions' },
];

export const hero = {
  intro:
    'This is a request for startups. We are looking for founders in Nigeria who are solving consumer health problems with digital health and AI.',
  primaryCta: 'Apply with your deck',
  secondaryCta: 'See what we want to fund',
};

export const phoneChat = {
  label:
    'Illustration of a phone showing a health chat: a patient sends a blood pressure reading and a pharmacist confirms a refill',
  title: 'Blood pressure check-in',
  subtitle: 'Weekly reading',
  messages: [
    { text: 'Good morning, Mama Tola. Time for your weekly reading.' },
    { mine: true, reading: '138/86', text: 'Sent from home' },
    { text: 'Thank you. It is lower than last week. I have shared it with your pharmacist.' },
    { mine: true, text: 'My tablets don dey finish' },
    { text: 'No wahala. Your refill will reach you on Thursday.' },
  ] as { text: string; mine?: boolean; reading?: string }[],
};

export const offers = [
  { big: 'Up to $100k', text: 'equity investment for winning entries, subject to due diligence, signed agreements and available capital.' },
  { big: 'Pre-seed', text: 'startups in Nigeria with a working product. It is free to apply.' },
  { big: dates.demoDay, text: 'Demo Day, held online, where finalists pitch to Phanera and invited guests.' },
];

export const requests = {
  heading: 'Eight problems we want startups to solve',
  lead: 'In Nigeria, households pay about 58% of all health spending from their own pockets. Products that make care easier to reach, cheaper and more trustworthy have a paying customer from the first day.',
  after:
    'Is your problem not on the list? If ordinary people are the ones who benefit, and digital health or AI is how you solve it, apply anyway and choose “Something else”.',
  items: [
    { title: 'Medicines people can trust', problem: 'Buyers often cannot tell a genuine medicine from a fake or badly stored one, and most medicines are sold through informal channels.', want: 'We want: checks a buyer can do in seconds, traceable supply and reliable home delivery.' },
    { title: 'The neighbourhood pharmacy, upgraded', problem: 'Community pharmacies and patent medicine shops are the first stop for most people, yet many run on paper and guesswork.', want: 'We want: tools for stock, ordering and safer advice that improve what the customer gets.' },
    { title: 'A first point of care in your own language', problem: 'Many people delay care because they do not know whether a symptom is serious or where to go.', want: 'We want: AI guides in Pidgin, Yoruba, Hausa or Igbo, by voice or chat, that hand over to a licensed professional.' },
    { title: 'Living well with a long-term condition', problem: 'High blood pressure and diabetes need daily attention, but most support ends at the clinic door.', want: 'We want: home monitoring, reminders, coaching and refills that keep people on treatment.' },
    { title: 'Women, mothers and babies', problem: 'Women’s health questions go unanswered from first period to menopause, and pregnancy still carries avoidable risk.', want: 'We want: private, trusted products for fertility, pregnancy, newborn care and beyond.' },
    { title: 'Paying for care without the shock', problem: 'When families pay cash at the point of need, one illness can wipe out their savings.', want: 'We want: small-ticket cover, health savings, pay-later products and AI that speeds up claims.' },
    { title: 'Tests closer to home', problem: 'A simple test can mean a long trip, a queue and days of waiting for the result.', want: 'We want: home sample collection, screening at the pharmacy and AI that helps professionals to read results sooner.' },
    { title: 'Everyday wellness, nutrition and mind', problem: 'People already spend on supplements, food and fitness, and often have little reliable guidance. Mental health support is hard to find and to afford.', want: 'We want: products built on evidence that people return to every week.' },
  ],
};

export const eligibility = {
  heading: 'Who should apply',
  yesTitle: 'Apply if',
  yes: [
    'Your company operates in Nigeria and serves people in Nigeria.',
    'You are at pre-seed stage and raising now, or will be within six months.',
    'You have a working product that real users have tried. Early revenue helps, but it is not required.',
    'Digital health or AI is central to how your product works.',
    'At least one founder works on the company full time.',
  ],
  noTitle: 'This is not the right call if',
  no: [
    'You have an idea but no product yet.',
    'Your market is outside Nigeria. We can only invest in Nigeria for now.',
    'You are building for hospitals or laboratories only, with no direct benefit to the consumer.',
    'You are looking for a grant or a loan. This is an equity investment.',
  ],
};

export const timeline = {
  heading: 'From application to Demo Day in under eight weeks',
  steps: [
    { when: dates.open, what: 'Applications open.', key: true },
    { when: dates.close, what: 'Applications close at 11:59 pm, Lagos time.', key: true },
    { when: '10 to 18 February', what: 'Shortlisted founders join a 30-minute video call with us.' },
    { when: dates.demoDay, what: 'Finalists pitch at Demo Day, online.', key: true },
    { when: 'After Demo Day', what: 'We carry out due diligence and agree terms with the winning entries.' },
  ] as { when: string; what: string; key?: boolean }[],
};

export const judging = {
  heading: 'How we judge every entry',
  lead: 'Each application is scored out of 100 on the same six points. Every founder who reaches the call stage gets written feedback, whatever the result.',
  criteria: [
    { name: 'Problem and consumer need', points: 20, question: 'Is it a real, frequent problem that people will pay to solve?' },
    { name: 'Product and technology', points: 20, question: 'Does it work, and does digital health or AI make it clearly better?' },
    { name: 'Traction', points: 20, question: 'Are people using it, coming back and paying?' },
    { name: 'Team', points: 20, question: 'Can these founders build and sell this in Nigeria?' },
    { name: 'Business model and market', points: 10, question: 'Can it earn money on each customer and grow large?' },
    { name: 'Safety and regulation', points: 10, question: 'Is it safe for patients, and is there a clear path to approval?' },
  ],
};

export const apply = {
  heading: 'Apply',
  lead: 'Allow about 20 minutes. Have your pitch deck ready as a PDF or a link. Your answers are saved on this device as you type, so you can stop and come back.',
  note: 'Please leave out patient names and medical records. We do not sign non-disclosure agreements at this stage, so share only what you are comfortable sharing.',
  doneTitle: 'Your application is in',
  done: `Thank you. We have received it, and we will write to the email address you gave us by ${dates.reply}, whatever the result. If your details change, write to`,
  closedTitle: 'Applications are closed',
  closed: `The 2027 challenge stopped taking applications on ${dates.close}. If you have already applied, we will write to you by ${dates.reply}. For anything else, write to`,
};

export const faq = {
  heading: 'Questions, rules and privacy',
  questions: [
    { q: 'Will every winner receive $100k?', a: 'No. Winning entries will get up to $100k equity investment. The amount depends on your stage and the valuation we agree with you. Every investment also depends on due diligence, signed agreements and the capital we have available.' },
    { q: 'Do I need to use AI?', a: 'No. We want products where digital health, AI or both do real work for the consumer. A simple product that people use every day will score higher than an AI feature nobody needs.' },
    { q: 'Can I apply if I have already raised money?', a: 'Yes, as long as you are still raising your pre-seed round.' },
    { q: 'Can I send more than one application?', a: 'Send one application for each company. If you need to correct something, send a new application before the deadline and we will read the latest one.' },
    { q: 'What if my deck is too large to upload?', a: 'Save a smaller PDF or paste a link in the box beside the upload. Check the link in a private browser window first, to make sure we can open it.' },
  ],
  rulesTitle: 'Rules of the challenge',
  rules: [
    'The challenge is run by Phanera Capital. Applying is free, and we will never ask you for a payment at any stage.',
    `Applications close on ${dates.close} 2027 at 11:59 pm, Lagos time. Late or incomplete entries may not be read.`,
    'Applying, being shortlisted or winning does not create an investment commitment. An investment is made only when both sides have signed final agreements.',
    'Any investment is subject to due diligence, agreed terms, available capital and the laws that apply. We may choose fewer winners than expected, or none.',
    'You keep all rights to your idea, product and materials. We may be looking at similar companies, and we do not sign non-disclosure agreements for applications.',
    'Finalists agree that we may announce their names, their company names and a short description. We will not publish your deck.',
    'False or misleading information may lead to removal from the challenge.',
    'We may change dates or details, and we will post any change on this page.',
  ],
  privacyTitle: 'Privacy notice',
  privacy: [
    { title: 'Who we are.', text: `Phanera Capital decides how your details are used. For any question or request, write to ${site.email}.` },
    { title: 'What we collect and why.', text: 'We collect what you enter in the form and your deck. We use them, with your consent, to assess your application, contact you and run the challenge. We send news of future calls only if you tick that box.' },
    { title: 'Who sees it.', text: 'Our team, advisers and reviewers who help to judge the challenge. Our website host and our email providers, including Resend, handle applications on our behalf, on servers that may be outside Nigeria. We do not sell your details. Before we share your deck with any other investor, we will ask you.' },
    { title: 'How long we keep it.', text: 'We keep applications for up to 24 months, then delete them unless we have invested or you have asked us to stay in touch.' },
    { title: 'Your rights.', text: 'Under the Nigeria Data Protection Act 2023 you can ask to see, correct or delete your details, or withdraw your consent, at any time. You can also complain to the Nigeria Data Protection Commission at', link: { href: 'https://ndpc.gov.ng', label: 'ndpc.gov.ng' } },
    { title: 'On your device.', text: 'This page saves your unsent answers in your browser and removes them once you apply. It does not use advertising or tracking cookies.' },
  ] as { title: string; text: string; link?: { href: string; label: string } }[],
};

export const footer = [
  'This page is for information only. It is not an offer to sell, or a request to buy, any security or any interest in a fund managed by Phanera Capital.',
  'Health spending figure: Federal Ministry of Health, National Health Accounts 2023–2024. The phone chat is an illustration, not medical advice or a real patient.',
  '© 2027 Phanera Capital',
];
