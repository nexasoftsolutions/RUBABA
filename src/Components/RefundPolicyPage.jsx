import PolicyLayout from './PolicyLayout';

const sections = [
  {
    title: 'Payment confirmation',
    paragraphs: [
      'After checkout, an order can show as pending while SafePay confirms the transaction. Please check your RUBABA account and allow the payment status to update before trying again. If your account was charged but the order is still pending, contact us with the order ID and payment reference.',
    ],
  },
  {
    title: 'Duplicate or failed payments',
    paragraphs: [
      'If you believe you were charged more than once for the same order, or a payment was charged but the order was not created or confirmed, contact us so we can review the order and payment records with the payment provider. Include the date, amount and transaction reference, but never send your full card details or security code.',
    ],
  },
  {
    title: 'Requesting a refund',
    paragraphs: [
      'Refund requests are reviewed individually. Whether a refund can be issued may depend on the payment status, whether planting arrangements have already started, the records available from the payment provider, and applicable law. A request is not a guarantee of a refund.',
      'Please email barakat006@yahoo.com or call +92 300 4281043 with your name, order ID, payment reference, amount and a brief explanation. We will review the request and let you know the outcome and any next steps.',
    ],
  },
  {
    title: 'Planting changes and outcomes',
    paragraphs: [
      'Planting can be affected by season, local conditions, nursery availability and partner schedules. If a selected tree or planting area becomes unavailable, contact us so we can discuss the available options for that order.',
      'Trees are living plants, and survival depends on conditions beyond the website. A certificate or order confirmation does not guarantee that a tree will survive indefinitely. Please contact us if you have a concern about an order or planting update.',
    ],
  },
  {
    title: 'Processing and payment provider',
    paragraphs: [
      'If a refund is approved, it is returned through the payment provider’s available process. The time it takes for the amount to appear can depend on the provider and your bank. RUBABA cannot control their posting times.',
    ],
  },
  {
    title: 'Legal rights',
    paragraphs: [
      'Nothing in this policy limits rights that cannot be excluded under applicable law. This policy may be updated as our donation and planting processes develop.',
    ],
  },
];

export default function RefundPolicyPage() {
  return (
    <PolicyLayout
      title="Refund & Return Policy"
      intro="Tree donations and sponsorships support planting work rather than a shipped product, so physical returns do not apply. This page explains how RUBABA handles payment issues and refund requests."
      sections={sections}
    />
  );
}
