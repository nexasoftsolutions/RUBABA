import PolicyLayout from './PolicyLayout';

const sections = [
  {
    title: 'Using the platform',
    paragraphs: [
      'RUBABA lets people browse available tree options, select a planting area and submit a donation or sponsorship order. You must use the website lawfully and provide information that is accurate to the best of your knowledge.',
      'You are responsible for keeping your sign-in credentials private and for activity performed through your account. Contact us promptly if you believe someone else has accessed it.',
    ],
  },
  {
    title: 'Orders and payments',
    paragraphs: [
      'An order is submitted with the tree selection, planting area and other details you provide. Availability and planting schedules can depend on local nursery stock, seasonal conditions and coordination with the selected area.',
      'Online checkout is handled through SafePay. An order may remain pending while the payment provider confirms it. Do not submit a second payment solely because confirmation is delayed; first check your account or contact support with your order ID.',
      'Any amount due is shown during checkout. Your bank or payment provider may apply its own terms, fees or exchange-rate rules.',
    ],
  },
  {
    title: 'Planting, updates and certificates',
    paragraphs: [
      'RUBABA coordinates tree planting with local teams and partners. The exact timing, species availability and planting location may vary with local conditions. We will provide order updates through the website or the contact details associated with your account when available.',
      'Where offered, a digital certificate or receipt is generated from the details submitted with a confirmed order. It is a record of the order and is not, by itself, a guarantee of a particular environmental outcome or tree survival.',
    ],
  },
  {
    title: 'Account and acceptable use',
    paragraphs: [
      'Do not interfere with the website, attempt to access another person’s account, submit fraudulent orders, or use the platform to distribute unlawful or harmful content. We may restrict access when needed to protect users, the service or the integrity of orders.',
    ],
  },
  {
    title: 'Availability and changes',
    paragraphs: [
      'We work to keep the website and its information available and accurate, but features, tree listings and planting information may change. We may update these terms as the service develops. The latest version will be posted on this page.',
    ],
  },
  {
    title: 'Contact',
    paragraphs: [
      'Questions about these terms or an order? Contact RUBABA at barakat006@yahoo.com or +92 300 4281043 and include your order ID when applicable.',
    ],
  },
];

export default function TermsPage() {
  return (
    <PolicyLayout
      title="Terms & Conditions"
      intro="These terms explain how you may use RUBABA to support tree planting, manage your account, and follow your donation. By using the website, you agree to these terms."
      sections={sections}
    />
  );
}
