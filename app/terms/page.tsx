import type { Metadata } from 'next';
import TrustPage from '@/components/TrustPage';

export const metadata: Metadata = {
  title: 'Terms and Conditions | WePass',
  description: 'Read the terms and conditions for using WePass restaurant queue, table management and guest ticket services.',
  alternates: { canonical: '/terms' },
};

const sections = [
  {
    heading: 'About these terms',
    paragraphs: [
      'These terms apply to the WePass website and its QR-based restaurant queue and table management service. “WePass,” “we,” and “us” refer to the service available at wepass.in. For help with these terms, contact WePass through WhatsApp support at +91 74064 00140.',
      'By creating or using a restaurant account, using the staff workspace, or joining a restaurant queue through WePass, you agree to the terms that apply to that use. If you do not agree, do not use the relevant service. A separate written subscription or customer agreement takes precedence where it expressly conflicts with these general terms.',
    ],
  },
  {
    heading: 'What the service does',
    paragraphs: [
      'WePass provides a browser-based guest queue flow and tools for restaurant teams to manage queue tickets, calls, tables and related service activity. A guest may scan a restaurant QR code and enter information to join a walk-in queue without installing an app. A QR scan or queue ticket is not a reservation or guarantee of a particular seating time.',
      'Wait estimates are estimates based on queue position and restaurant settings. Actual timing depends on service conditions, party size and table availability. The restaurant controls its queue, calls, seating decisions and customer policies; WePass does not provide restaurant, legal, medical or emergency services.',
    ],
  },
  {
    heading: 'Accounts and restaurant responsibilities',
    paragraphs: [
      'Restaurant account holders must provide accurate account and restaurant details, keep login credentials secure, and promptly remove access for people who should no longer use the account. The restaurant is responsible for activity performed by its authorised users and for maintaining accurate table, queue and staff information.',
      'Restaurants must provide guests with any notices and permissions required for collecting names, phone numbers, party details or optional notes. Use queue information only for legitimate service purposes, protect it from unauthorised access, and follow applicable privacy and consumer-protection requirements.',
      'Guests should provide accurate information when joining a queue, keep their ticket available, and follow instructions from restaurant staff. A ticket does not guarantee entry, seating, a particular table, or service at a specific time. The restaurant remains responsible for the service it provides to guests.',
    ],
  },
  {
    heading: 'Queue order, fairness records and communications',
    paragraphs: [
      'WePass includes a queue-fairness workflow. When an earlier eligible party is waiting and staff attempt to call a later party out of order, staff must record a reason before proceeding. The reason is saved in an audit history for review. Restaurant staff remain responsible for deciding whether the reason accurately reflects the situation and for their final seating decisions.',
      'A WhatsApp action opens a chat with a prepared message for staff to review and send. WePass does not automatically send WhatsApp messages or guarantee that a message is delivered or read. Users must follow WhatsApp’s terms and applicable communication and privacy laws.',
    ],
  },
  {
    heading: 'Plans, fees and payment',
    paragraphs: [
      'The website lists WePass Premium at ₹599 per month, with access valid for three months from activation. Any plan-specific billing schedule, taxes, renewal, cancellation or refund terms shown during purchase or in a written order also apply. The customer should review those terms before paying; renewals follow the applicable checkout terms or written order.',
      'The restaurant is responsible for paying the fees and taxes stated in its order or invoice. If a paid plan expires, is cancelled or is suspended for a material breach or overdue payment, access to paid features may end or change after any notice or period required by the applicable plan terms or law. For billing questions, contact WePass through WhatsApp support at +91 74064 00140.',
    ],
  },
  {
    heading: 'Acceptable use and intellectual property',
    paragraphs: [
      'You must not misuse the service, interfere with its operation, attempt unauthorised access, upload unlawful or harmful material, use contact details for unsolicited communications, or use WePass in a way that violates another person’s rights or applicable law. We may restrict access when reasonably necessary to protect users, restaurants, the service or legal rights.',
      'WePass and its licensors retain rights in the software, branding and service materials. Subject to these terms, WePass grants authorised users a limited, non-transferable right to use the service for its intended queue and restaurant-management purposes. Restaurants retain responsibility for the content and data they submit.',
    ],
  },
  {
    heading: 'Third-party services and availability',
    paragraphs: [
      'Some service actions may open third-party websites or applications, including WhatsApp. Those services are governed by their own terms and privacy policies. A WePass action that opens a prepared WhatsApp message is initiated by restaurant staff; WePass does not automatically send it or guarantee delivery or reading.',
      'We aim to keep WePass available but do not promise uninterrupted or error-free operation. The service may be changed or temporarily unavailable for maintenance, security, provider issues, network failures or other operational reasons. We are not responsible for independent third-party services or connectivity outside our reasonable control.',
    ],
  },
  {
    heading: 'Suspension, termination and liability',
    paragraphs: [
      'You may stop using the service at any time, subject to any active subscription agreement and payment obligations already due. We may suspend or end access for a material breach, security risk, legal requirement or non-payment, and will provide notice where reasonably practicable.',
      'To the extent permitted by applicable Indian law, WePass is not liable for indirect or consequential losses arising from ordinary use of the service. Nothing in these terms excludes liability that cannot lawfully be excluded, limits a consumer right that cannot be waived, or removes remedies available under applicable law.',
    ],
  },
  {
    heading: 'Changes, governing law and contact',
    paragraphs: [
      'We may update these terms when the service or applicable requirements change. The updated version will be posted on this page with its revised date. Changes do not remove rights that have already accrued or apply retroactively where the law prohibits it.',
      'These terms are governed by the laws of India. Courts with jurisdiction under applicable law may hear disputes, subject to any mandatory consumer rights or other legal protections. For questions about these terms, billing or privacy requests, contact WePass through WhatsApp support at +91 74064 00140.',
    ],
  },
];

export default function TermsPage() {
  return (
    <TrustPage
      title="Terms and Conditions"
      notice="Please have these terms reviewed against the legal identity, actual plan and refund policies of the WePass service before publication."
      sections={sections}
    />
  );
}
