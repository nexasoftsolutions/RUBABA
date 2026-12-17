import PolicyLayout from './PolicyLayout';

const sections = [
  {
    title: 'Information you provide',
    paragraphs: [
      'Depending on how you use RUBABA, this can include your name, email address, account details, selected planting area, tree and order information, and any recipient name or occasion you choose to add to a certificate.',
      'If you contact us or submit a volunteer application, we use the details and message you provide to respond and manage that request.',
    ],
  },
  {
    title: 'Payments',
    paragraphs: [
      'Payments are submitted through SafePay. RUBABA receives payment and transaction status information needed to match a payment to an order. Do not send full card numbers, security codes or passwords to RUBABA by email or through a message.',
    ],
  },
  {
    title: 'How information is used',
    bullets: [
      'To create and manage your account and donation orders.',
      'To process order status updates and payment confirmation.',
      'To generate receipts or certificates using the details you supplied.',
      'To send service messages, including order confirmations, where available.',
      'To respond to support requests, maintain platform security and troubleshoot service issues.',
    ],
  },
  {
    title: 'Service providers and sharing',
    paragraphs: [
      'RUBABA uses service providers to support authentication, database and order functions, payment processing, and transactional email. Information is shared with them only as needed to provide those services or comply with legal obligations.',
      'We do not sell your personal information. Public-facing impact totals may be shown in aggregated form and are not intended to identify individual donors.',
    ],
  },
  {
    title: 'Retention and security',
    paragraphs: [
      'We retain account and order records for as long as needed to operate the service, support your order, meet record-keeping obligations and resolve disputes. We use reasonable safeguards, but no online service can guarantee absolute security.',
    ],
  },
  {
    title: 'Your choices and requests',
    paragraphs: [
      'You may contact us to request access to, correction of, or deletion of personal information associated with your account, subject to information we need to retain for completed orders or legal obligations. We may need to verify your identity before acting on a request.',
    ],
  },
  {
    title: 'Contact and updates',
    paragraphs: [
      'For privacy questions or requests, email barakat006@yahoo.com or call +92 300 4281043. We may update this policy as the platform changes; the current version will be posted here.',
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <PolicyLayout
      title="Privacy Policy"
      intro="This policy describes the information RUBABA uses to operate tree donations, accounts and order updates. We aim to collect only information relevant to those services."
      sections={sections}
    />
  );
}
