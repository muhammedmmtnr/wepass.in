import type { Metadata } from 'next';
import TrustPage from '@/components/TrustPage';

export const metadata: Metadata = {
  title: 'Privacy Policy | WePass',
  description: 'Learn how WePass collects and uses guest, restaurant and demo-request information in its queue management service.',
  alternates: { canonical: '/privacy' },
};

const sections = [
  {
    heading: 'Who is responsible for your information',
    paragraphs: [
      'This policy describes personal data handled through the WePass website and restaurant queue and table management service. “WePass,” “we,” and “our” refer to the service available at wepass.in. For privacy questions or requests, contact WePass through WhatsApp support at +91 74064 00140.',
      'Restaurants may also decide how they collect and use guest information for their own service. A restaurant is responsible for providing its guests with any notices required for the restaurant’s use of queue information.',
    ],
  },
  {
    heading: 'Information we collect',
    paragraphs: [
      'When someone requests a demo, the form collects a full name, WhatsApp number, restaurant or business name, and optional city. Demo requests are sent to the WePass Google Apps Script web app and stored in the linked Google Sheet so our team can review and respond to the request.',
      'When a guest joins a restaurant queue, the service may collect the guest name, phone number, party size, queue status, and any optional notes or accessibility needs entered on the form. Restaurant account users may provide a name, email address, phone number and role details. The platform also processes restaurant, table and queue activity needed to operate the service.',
      'The website and its hosting or security providers may process technical information such as request timestamps, browser or device details, and network information in standard service logs. We keep this information only as needed for service operation, security and legal purposes, subject to provider and system retention settings.',
    ],
  },
  {
    heading: 'How we use information',
    paragraphs: [
      'We use submitted information to create and manage demo requests, contact a business about a requested demonstration, provide queue tickets, show queue status, help restaurant staff coordinate guests and tables, respond to support requests, protect the service from abuse, and meet legal obligations.',
      'A staff member can choose a WhatsApp action that opens a chat with a prepared message. WePass does not automatically send WhatsApp messages. The staff member controls whether a message is reviewed and sent using WhatsApp.',
    ],
  },
  {
    heading: 'How information is shared',
    paragraphs: [
      'WePass does not sell personal information. Information may be available to the restaurant responsible for a queue and to authorised WePass staff who need it to operate or support the service. Demo request information is processed through the configured Google Apps Script and Google Sheets account.',
      'We may use hosting, database, communications, security or support providers to deliver the service. Those providers should process information only for the services they provide and under appropriate contractual and security terms. We may also disclose information when required by law or to protect users and the service.',
    ],
  },
  {
    heading: 'Retention and security',
    paragraphs: [
      'We retain information only for as long as it is needed for the purposes described in this policy, to maintain service records, to resolve disputes, or to meet legal requirements. Queue records may be removed or anonymised when no longer needed for restaurant operations; account, billing and demo records may be retained for support, accounting or legal purposes.',
      'We use reasonable technical and organisational safeguards appropriate to the information we handle. No online service can guarantee that data transmission or storage is completely secure. Access to the Google Sheet and production systems should be restricted to people who need it for their work.',
    ],
  },
  {
    heading: 'Your choices and rights in India',
    paragraphs: [
      'Subject to applicable law, including India’s Digital Personal Data Protection Act, 2023 and rules in force, you may request information about personal data we hold, ask us to correct or erase it, withdraw consent where consent is the basis for processing, and raise a grievance. Some information may need to be retained where the law requires it or where it is necessary to resolve an active issue.',
      'To make a privacy request or raise a grievance, contact WePass through WhatsApp support at +91 74064 00140 and identify the restaurant or demo request involved. We may need to verify your identity before responding. If you withdraw information that is necessary to provide a queue service, some parts of that service may no longer be available.',
    ],
  },
  {
    heading: 'Children and policy updates',
    paragraphs: [
      'WePass is intended for restaurant operators and adult guests arranging a visit. Restaurants should not submit children’s personal information unless they have an appropriate lawful basis and any required parent or guardian authorisation.',
      'We may update this policy when the service or applicable requirements change. The operator should publish the date of the latest revision and notify users when a change materially affects how their information is handled.',
    ],
  },
];

export default function PrivacyPage() {
  return (
    <TrustPage
      title="Privacy Policy"
      notice="Please review this policy against the actual legal operator, service providers, retention settings and data practices before publication."
      sections={sections}
    />
  );
}
