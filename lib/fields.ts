// The application form. The page, the browser checks, the server checks and the email are all built from this list.
import { requests } from './content';

export const MAX_DECK_MB = 4; // keep under serverActions.bodySizeLimit in next.config.ts

export type Field = {
  name: string;
  label: string;
  type: 'text' | 'email' | 'tel' | 'select' | 'textarea' | 'file' | 'checkbox';
  required?: boolean;
  full?: boolean;
  max?: number;
  hint?: string;
  placeholder?: string;
  autoComplete?: string;
  inputMode?: 'numeric' | 'url';
  options?: string[];
};

export const groups: { legend: string; fields: Field[] }[] = [
  { legend: 'You', fields: [
    { name: 'founder_name', label: 'Full name', type: 'text', required: true, autoComplete: 'name' },
    { name: 'founder_role', label: 'Your role in the company', type: 'text', required: true },
    { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' },
    { name: 'phone', label: 'Phone or WhatsApp number', type: 'tel', required: true, autoComplete: 'tel', placeholder: '+234' },
    { name: 'linkedin', label: 'LinkedIn profile (optional)', type: 'text', inputMode: 'url', full: true },
  ] },
  { legend: 'Your company', fields: [
    { name: 'company', label: 'Company name', type: 'text', required: true, autoComplete: 'organization' },
    { name: 'company_website', label: 'Website or app link (optional)', type: 'text', inputMode: 'url' },
    { name: 'location', label: 'Where in Nigeria are you based?', type: 'text', required: true, placeholder: 'City and state' },
    { name: 'cac_registered', label: 'Is the company registered with the CAC?', type: 'select', required: true, options: ['Yes', 'In progress', 'Not yet', 'Registered outside Nigeria only'] },
    { name: 'one_line', label: 'Describe your company in one sentence', type: 'text', required: true, max: 160, full: true },
    { name: 'problem_area', label: 'Which problem are you solving?', type: 'select', required: true, full: true, options: [...requests.items.map((r) => r.title), 'Something else'] },
    { name: 'problem', label: 'What is the problem, and who has it?', type: 'textarea', required: true, max: 1200, full: true },
    { name: 'product_and_technology', label: 'What does your product do, and how does it use digital health or AI?', type: 'textarea', required: true, max: 1200, full: true },
  ] },
  { legend: 'Progress', fields: [
    { name: 'stage', label: 'Where are you today?', type: 'select', required: true, options: ['Product being tested with first users', 'Product live, with regular users', 'Product live, with paying customers'] },
    { name: 'active_users', label: 'Active users or customers in the last 30 days', type: 'text', inputMode: 'numeric', required: true },
    { name: 'monthly_revenue', label: 'Average monthly revenue, last three months', type: 'select', required: true, options: ['No revenue yet', 'Under ₦500,000', '₦500,000 to ₦2 million', '₦2 million to ₦10 million', 'Over ₦10 million'] },
    { name: 'team_size', label: 'Full-time team members, including founders', type: 'text', inputMode: 'numeric', required: true },
    { name: 'team', label: 'Why is your team the right one to build this?', type: 'textarea', required: true, max: 1000, full: true },
    { name: 'regulation', label: 'Which approvals or licences do you need, and where are you with them?', hint: 'For example NAFDAC, Pharmacy Council, MDCN, NHIA or data protection. Write “not sure” if you do not know.', type: 'textarea', required: true, max: 1000, full: true },
  ] },
  { legend: 'Funding and deck', fields: [
    { name: 'raising_usd', label: 'How much are you raising now, in US dollars?', type: 'text', inputMode: 'numeric', required: true, placeholder: 'For example 100,000' },
    { name: 'raised_usd', label: 'How much have you raised so far, in US dollars?', type: 'text', inputMode: 'numeric', required: true, placeholder: 'Write 0 if none' },
    { name: 'use_of_funds', label: 'What will you use the money for?', type: 'textarea', required: true, max: 800, full: true },
    { name: 'deck', label: 'Upload your pitch deck', hint: `PDF only, up to ${MAX_DECK_MB} MB`, type: 'file' },
    { name: 'deck_link', label: 'Or paste a link to it', hint: 'Google Drive, DocSend and so on. Make sure anyone with the link can view it.', type: 'text', inputMode: 'url' },
    { name: 'heard_from', label: 'How did you hear about the challenge? (optional)', type: 'text', full: true },
  ] },
];

export const consents: Field[] = [
  { name: 'confirm_accurate', type: 'checkbox', required: true, label: 'My answers are true, I may speak for this company, and I accept the' },
  { name: 'consent_privacy', type: 'checkbox', required: true, label: 'I agree that Phanera Capital may use my details to assess this application, as the' },
  { name: 'future_calls', type: 'checkbox', label: 'Tell me about future calls and events (optional).' },
];

export const allFields = [...groups.flatMap((g) => g.fields), ...consents];
export const HONEYPOT = 'website-check';
