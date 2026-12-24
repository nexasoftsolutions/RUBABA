import { PageHero, SectionNav, Section, SectionHeading, ImageCard, RevealGroup, RevealItem, Reveal, GoTopButton } from '@/components/PageKit';
import { ArrowRight, Trees, Users, Megaphone, Mail, Sprout, HeartHandshake, GraduationCap, Gift, Wheat, HandCoins } from 'lucide-react';
import { useScrollToSlug } from '@/hooks/useScrollToSlug';
import LandingPage from '@/features/home/LandingPage';
import { useMutation } from '@tanstack/react-query';
import { PK, pkImg } from '@/data/pakistanImages';
import { useLocation, Link } from 'react-router';
import { supabase } from '@/lib/supabaseClient';
import { useRouteId } from '@/hooks/useRouteId';
import { routePaths } from '@/data/navMenu';
import { useForm } from 'react-hook-form';
import PageSeo from '@/components/PageSeo';
import Footer from '@/components/Footer';

const GROUP = {
  title: 'Engage',
  base: 'engage',
  items: [
    { label: 'Ways to Engage', slug: 'ways-to-engage' },
    { label: 'Blog', slug: 'blog' },
    { label: 'Start Here', slug: 'start-here' },
    { label: 'Start a Campaign', slug: 'start-campaign' },
    { label: 'Testimonials', slug: 'testimonials' },
    { label: 'Contact Us', slug: 'contact-us' },
  ],
};

export const ENGAGE_MORE_PATHS = routePaths(GROUP);

const ENGAGE_SEO = {
  'ways-to-engage': ['Ways to Engage | RUBABA', 'Discover ways to support tree planting through volunteering, partnerships, campaigns, and donations.'],
  blog: ['Blog | RUBABA', 'Read updates, guides, and stories about community tree planting and environmental restoration.'],
  'start-here': ['Start Here | RUBABA', 'Find out how to choose an area, pledge a tree, and follow its planting journey with RUBABA.'],
  'start-campaign': ['Start a Campaign | RUBABA', 'Bring your school, workplace, or neighbourhood together to support a RUBABA tree planting campaign.'],
  testimonials: ['Testimonials | RUBABA', 'Hear from donors, volunteers, and students involved in RUBABA tree planting initiatives.'],
  'contact-us': ['Contact RUBABA', 'Contact RUBABA with questions about tree planting, partnerships, volunteering, or media.'],
};

const ways = [
  { icon: Gift, title: 'Plant or Gift a Tree', image: PK.punjabLoneTree, alt: 'A young tree standing in a Punjab field', text: 'Mark a birthday, Eid, a wedding or a loved one’s memory with a tree planted in their name — certificate included.', cta: 'Plant a Tree', to: 'donate' },
  { icon: Users, title: 'Volunteer With Us', image: PK.peopleOnHill, alt: 'Volunteers standing together on a hillside', text: 'Join weekend planting drives, watering rounds, nursery days and awareness events in your own Union Council.', cta: 'Apply to Volunteer', to: '/volunteer' },
  { icon: Wheat, title: 'Partner as a Farmer', image: PK.farmerKneeling, alt: 'A farmer kneeling among young green plants', text: 'Grow fruit and boundary trees on your land with free saplings and support — extra income without losing crop space.', cta: 'Register Your Land', to: '/engage/contact-us' },
  { icon: Megaphone, title: 'Run a Campaign', image: PK.peopleInPark, alt: 'People walking through a green park', text: 'Bring your school, college, office or mohalla together for a green drive with a shared tree target.', cta: 'Start a Campaign', to: '/engage/start-campaign' },
  { icon: HandCoins, title: 'Fundraise for Trees', image: PK.villageFields, alt: 'Village houses beside green fields', text: 'Set up your own green fundraiser and invite friends and family to help you reach a tree goal.', cta: 'Start Fundraising', to: '/engage/contact-us' },
];

const posts = [
  { title: 'Why Neem is the Best Street Tree for Punjab Summers', image: PK.punjabLoneTree, alt: 'A lone tree in a Punjab field', tag: 'Guides', text: '12 Dec 2026 · 5 min read' },
  { title: 'What Happens to Your Sapling After Pledge Day', image: PK.farmerKneeling, alt: 'A farmer kneeling among young plants', tag: 'Behind the scenes', text: '28 Nov 2026 · 4 min read' },
  { title: 'Replanting the Riverbanks After the Floods', image: PK.floodedField, alt: 'Trees standing in a flooded field', tag: 'Field stories', text: '9 Nov 2026 · 6 min read' },
  { title: 'Five Fruit Trees You Can Gift This Eid', image: PK.datePalms, alt: 'Date palm trees', tag: 'Gifting', text: '21 Oct 2026 · 3 min read' },
  { title: 'Bees, Birds and Beri: Planting for Wildlife', image: PK.beekeeper, alt: 'A beekeeper inspecting a hive', tag: 'Biodiversity', text: '15 Sep 2026 · 5 min read' },
];

const jobs = [
  { title: 'Field Coordinator', place: 'Multan', type: 'Full-time' },
  { title: 'Nursery Supervisor', place: 'Bahawalpur', type: 'Full-time' },
  { title: 'Frontend Developer (React)', place: 'Lahore / Remote', type: 'Full-time' },
  { title: 'Community Outreach Officer', place: 'Faisalabad', type: 'Contract' },
  { title: 'Communications Intern', place: 'Lahore', type: 'Internship · 3 months' },
];

const perks = [
  { icon: Sprout, title: 'Work That Grows', text: 'See the results of your work standing in the ground every season.' },
  { icon: HeartHandshake, title: 'Local Impact', text: 'Work with Union Councils and communities you can visit and meet.' },
  { icon: GraduationCap, title: 'Learn in the Field', text: 'Training at our hubs in forestry, data and community work.' },
];

const testimonials = [
  {
    quote:
      '“Blending my passion for storytelling with an environmental cause feels meaningful. I’m happy to contribute to an eco-conscious next generation.”',
    name: 'Charu Govil',
    role: 'Volunteer Voice, Eco-Conscious Warrior, Gurgaon',
  },
  {
    quote:
      '“Planting my Zodiac tree virtually made the experience deeply personal and meaningful, and strengthened my connection with nature.”',
    name: 'Mr. Kalyan',
    role: 'Donor Voice, USA',
  },
  {
    quote:
      '“My internship at SankalpTaru showed me how ideas become real through collaboration, feedback, ownership, and execution, beyond technology alone.”',
    name: 'Supratim Mukherjee',
    role: 'AI in Sustainability Intern, IIT Roorkee',
  },
];

const contactReasons = [
  'I have a general enquiry',
  'CSR & Corporate Partnership',
  'Plant Trees / Individual Contribution',
  'Volunteering & Events',
  'Media & Press',
];

function normalizePakistaniPhone(value) {
  let digits = value.replace(/\D/g, '');
  if (digits.startsWith('0092')) {
    digits = digits.slice(4);
  } else if (digits.startsWith('92')) {
    digits = digits.slice(2);
  }
  if (digits.startsWith('0')) digits = digits.slice(1);
  return digits;
}

function RaisedHandIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-6 w-6 stroke-[#0A2E22]"
      fill="none"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 11V6a1.5 1.5 0 0 0-3 0v4" />
      <path d="M15 10V4.5a1.5 1.5 0 0 0-3 0V10" />
      <path d="M12 10.5V5.5a1.5 1.5 0 0 0-3 0V12" />
      <path d="M9 12V8.5a1.5 1.5 0 0 0-3 0V14a6 6 0 0 0 6 6h2a6 6 0 0 0 6-6v-3a1.5 1.5 0 0 0-3 0" />
      <path d="M10.5 14.5c1-.8 2.5-.8 3.5 0" />
    </svg>
  );
}

export default function EngageMore() {
  
  const slug = useLocation().pathname.split('/')[2];
  const routeId = useRouteId();
  const [title, description] = ENGAGE_SEO[slug] || [
    'Engage with RUBABA',
    'Find ways to participate in RUBABA community tree planting initiatives.',
  ];
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm({
    mode: 'onChange',
    defaultValues: {
      full_name: '',
      city: '',
      email: '',
      phone: '',
      organization: '',
      reason: contactReasons[0],
      message: '',
      humanVerification: false,
    },
  });
  useScrollToSlug(slug);

  const contactMutation = useMutation({
    mutationFn: async (submission) => {
      const { error } = await supabase
        .from('contact_submissions')
        .insert(submission);
      if (error) throw error;
    },
    onSuccess: () => reset(),
    onError: (error) => console.error('Contact form submission failed:', error),
  });

  const onContactSubmit = (values) => {
    contactMutation.mutate({
      full_name: values.full_name.trim(),
      city: values.city.trim(),
      email: values.email.trim().toLowerCase(),
      phone: `+92 ${normalizePakistaniPhone(values.phone)}`,
      organization: values.organization.trim() || null,
      reason: values.reason,
      message: values.message.trim() || null,
    });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const steps = [
    { n: 1, title: 'Choose Your Area', text: 'Pick your tehsil and Union Council so the tree grows near you.' },
    { n: 2, title: 'Pick a Tree', text: 'Free native shade trees, or sponsor a fruit-bearing sapling.' },
    { n: 3, title: 'Get Your Certificate', text: 'Download it instantly and share it on WhatsApp.' },
  ];

  const otherWays = [
    { icon: Users, label: 'Become a Volunteer', to: '/volunteer' },
    { icon: Megaphone, label: 'Start a Campaign', to: '/engage/start-campaign' },
    { icon: Mail, label: 'Talk to Our Team', to: '/engage/contact-us' },
  ];

  return (
    <LandingPage headerOnly>
      <PageSeo title={title} description={description} noindex={!ENGAGE_SEO[slug]} />
      <PageHero
        eyebrow="Engage"
        title="Don’t just Watch Change."
        highlight="Grow it."
        text="Change begins when someone chooses to care. Explore stories from the field, ways to get involved, careers on our team, and the quickest way to plant your first tree."
        image={PK.peopleOnHill}
        imageAlt="A group of volunteers standing on a hillside"
        actions={[
          { label: 'Start Your Green Action', to: '/engage/start-here' },
          { label: 'Explore Ways to Engage', to: '/engage/ways-to-engage' },
        ]}
      />
      <SectionNav group={GROUP} activeSlug={slug} />

      <Section id="ways-to-engage" tone="soft">
        <SectionHeading
          eyebrow="Ways to Engage"
          title="Seven Ways to"
          highlight="Grow With Us."
          text="Whether you have five minutes, a free weekend or a piece of land — there’s a way for you to help green Pakistan."
        />
        <RevealGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ways.map((w, i) => (
            <RevealItem
              as="article"
              key={w.title}
              className={`group flex flex-col overflow-hidden rounded-xl border border-outline-variant bg-surface-lowest shadow-sm transition-shadow hover:shadow-xl ${
                i === 0 ? 'sm:col-span-2' : ''
              }`}
            >
              <div className={`relative overflow-hidden bg-surface-container ${i === 0 ? 'aspect-4/3 sm:aspect-2/1 lg:aspect-16/7' : 'aspect-4/3'}`}>
                <img
                  src={pkImg(w.image, i === 0 ? 1200 : 700)}
                  alt={w.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-s-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-on-secondary shadow-md">
                  <w.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span aria-hidden="true" className="absolute inset-e-3 top-3 font-headline text-2xl font-bold text-white drop-shadow">
                  0{i + 1}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-2 p-5">
                <h3 className={`font-headline font-bold text-primary ${i === 0 ? 'text-xl' : 'text-base'}`}>{w.title}</h3>
                <p className="flex-1 font-body text-sm leading-relaxed text-on-surface-variant">{w.text}</p>
                <Link
                  to={w.to === 'donate' ? `/donate-tree/${routeId}` : w.to}
                  className="mt-2 inline-flex items-center gap-1.5 self-start font-label text-sm font-bold text-primary hover:text-primary-hover hover:underline"
                >
                  {w.cta} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <Section id="blog">
        <SectionHeading eyebrow="Blog" title="Stories From" highlight="the Field." text="Guides, updates and stories from our teams and volunteers." />
        <RevealGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => <ImageCard key={p.title} {...p} />)}
        </RevealGroup>
      </Section>

      <Section id="start-here" tone="dark">
        <SectionHeading dark align="center" eyebrow="Start Here" title="Your First Tree in" highlight="Three Steps." text="It takes less than two minutes." />
        <RevealGroup className="grid gap-5 md:grid-cols-3">
          {steps.map((s) => (
            <RevealItem key={s.n} className="flex flex-col items-center gap-3 rounded-2xl border border-white/15 bg-white/8 p-8 text-center backdrop-blur-sm">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary font-headline text-2xl font-bold text-on-secondary">{s.n}</span>
              <h3 className="font-headline text-lg font-bold text-white">{s.title}</h3>
              <p className="font-body text-sm text-white/80">{s.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal className="mt-10 flex flex-col items-center gap-6">
          <Link
            to={`/donate-tree/${routeId}`}
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-secondary px-8 font-label text-base font-bold text-on-secondary shadow-lg transition-transform hover:-translate-y-0.5"
          >
            <Trees className="h-5 w-5" aria-hidden="true" /> Plant My First Tree
          </Link>
          <div className="flex flex-wrap justify-center gap-3">
            {otherWays.map((w) => (
              <Link key={w.label} to={w.to} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/40 px-5 font-label text-sm font-semibold text-white hover:bg-white hover:text-primary">
                <w.icon className="h-4 w-4" aria-hidden="true" /> {w.label}
              </Link>
            ))}
          </div>
        </Reveal>
      </Section>

      <Section id="start-campaign" tone="soft">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div className="max-w-xl">
            <SectionHeading
              eyebrow="Start a Campaign"
              title="Make Climate Action"
              highlight="Feel Shareable."
              text="Campaigns should feel easy to join, exciting to share and meaningful to complete — with visuals, community moments and visible outcomes."
            />
            <Link
              to="/engage/contact-us"
              className="group mt-7 inline-flex items-center gap-2 rounded-full border border-[#32614B] px-7 py-3 text-sm font-semibold text-[#114830] transition-colors hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span>Start a Campaign</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
          <ImageCard
            image={PK.peopleOnHill}
            alt="Community members joining hands together in unity"
            title="Bring Your Community Together"
            text="Choose a shared goal and invite your school, workplace or neighbourhood to take part."
          />
        </div>
      </Section>

      <Section id="testimonials" tone="dark">
        <SectionHeading
          dark
          align="center"
          eyebrow="Testimonials"
          title="Real People."
          highlight="Real Participation."
          text="Hear from volunteers, donors and students who chose to make a difference with us."
        />
        <RevealGroup className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item) => (
            <RevealItem
              as="article"
              key={item.name}
              className="group flex min-h-72 flex-col justify-between rounded-xl border border-white/25 bg-white/10 p-6 backdrop-blur-md transition-colors hover:bg-white/15 sm:p-8"
            >
              <div>
                <div className="mb-6 transition-transform duration-300 group-hover:scale-105">
                  <RaisedHandIcon />
                </div>
                <blockquote className="text-sm leading-relaxed text-white/95 sm:text-base">
                  {item.quote}
                </blockquote>
              </div>
              <div className="mt-7">
                <p className="text-sm font-bold text-white">{item.name}</p>
                <p className="mt-1 text-xs leading-snug text-white/75">
                  {item.role}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <section
        id="contact-us"
        className="w-full bg-[#0D663E] px-5 py-12 font-sans text-white sm:px-8 sm:py-16 md:px-12 lg:px-16 lg:py-24"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 sm:gap-12 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <h2 className="text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-[54px]">
                Get in Touch
              </h2>
              <p className="mt-4 max-w-md text-sm leading-[1.6] text-white/95 sm:mt-5 sm:text-base lg:text-[17px]">
                Have a question or an idea? Let’s talk about how we can grow a
                greener planet together.
              </p>
            </div>
            <hr className="my-8 max-w-md border-t border-white/25 sm:my-10 lg:my-11" />
            <div className="space-y-7 sm:space-y-8">
              <div>
                <p className="text-xs font-semibold tracking-wide text-white">
                  Tree Helpline
                </p>
                <a
                  href="tel:+923004281043"
                  className="mt-1 block text-2xl font-medium tracking-tight text-white transition-colors hover:text-white/85 sm:text-[28px] lg:text-[31px]"
                >
                  +92 300 4281043
                </a>
                <p className="mt-1 text-xs text-white/85 sm:text-[13px]">
                  09.00 AM to 6.00 PM PKT (Monday to Saturday)
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold tracking-wide text-white">
                  Email Us
                </p>
                <a
                  href="mailto:barakat006@yahoo.com"
                  className="mt-1 block break-all text-lg font-normal text-white underline-offset-4 hover:underline sm:text-xl lg:text-[22px]"
                >
                  barakat006@yahoo.com
                </a>
              </div>
            </div>
          </div>

          <div className="w-full lg:col-span-7">
            <form onSubmit={handleSubmit(onContactSubmit)} className="space-y-5 sm:space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                <label className="block text-[11px] font-bold uppercase tracking-wider sm:text-xs">
                  Full Name <span aria-hidden="true">*</span>
                  <input
                    {...register('full_name', {
                      required: 'Enter your full name.',
                      minLength: { value: 2, message: 'Name must be at least 2 characters.' },
                      maxLength: { value: 120, message: 'Name must be 120 characters or fewer.' },
                      validate: (value) => value.trim().length >= 2 || 'Name must be at least 2 characters.',
                    })}
                    type="text"
                    autoComplete="name"
                    className="mt-2 h-11 w-full rounded-md bg-white px-3.5 text-sm font-normal normal-case tracking-normal text-gray-900 focus:outline-none focus:ring-2 focus:ring-white/60 sm:h-12"
                    aria-invalid={Boolean(errors.full_name)}
                  />
                  {errors.full_name && <span className="mt-1 block text-xs font-medium normal-case text-red-100" role="alert">{errors.full_name.message}</span>}
                </label>
                <label className="block text-[11px] font-bold uppercase tracking-wider sm:text-xs">
                  City <span aria-hidden="true">*</span>
                  <input
                    {...register('city', {
                      required: 'Enter your city.',
                      minLength: { value: 2, message: 'City must be at least 2 characters.' },
                      maxLength: { value: 120, message: 'City must be 120 characters or fewer.' },
                      validate: (value) => value.trim().length >= 2 || 'City must be at least 2 characters.',
                    })}
                    type="text"
                    autoComplete="address-level2"
                    className="mt-2 h-11 w-full rounded-md bg-white px-3.5 text-sm font-normal normal-case tracking-normal text-gray-900 focus:outline-none focus:ring-2 focus:ring-white/60 sm:h-12"
                    aria-invalid={Boolean(errors.city)}
                  />
                  {errors.city && <span className="mt-1 block text-xs font-medium normal-case text-red-100" role="alert">{errors.city.message}</span>}
                </label>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                <label className="block text-[11px] font-bold uppercase tracking-wider sm:text-xs">
                  Email ID <span aria-hidden="true">*</span>
                  <input
                    {...register('email', {
                      required: 'Enter your email address.',
                      maxLength: { value: 254, message: 'Email must be 254 characters or fewer.' },
                      pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email address.' },
                    })}
                    type="email"
                    autoComplete="email"
                    className="mt-2 h-11 w-full rounded-md bg-white px-3.5 text-sm font-normal normal-case tracking-normal text-gray-900 focus:outline-none focus:ring-2 focus:ring-white/60 sm:h-12"
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email && <span className="mt-1 block text-xs font-medium normal-case text-red-100" role="alert">{errors.email.message}</span>}
                </label>
                <label className="block text-[11px] font-bold uppercase tracking-wider sm:text-xs">
                  Phone Number <span aria-hidden="true">*</span>
                  <span className="mt-2 flex h-11 overflow-hidden rounded-md bg-white focus-within:ring-2 focus-within:ring-white/60 sm:h-12">
                    <span className="flex shrink-0 items-center border-r border-gray-200 bg-[#EAEAEA] px-3 text-xs font-medium text-gray-800 sm:text-sm">
                      +92
                    </span>
                    <input
                      {...register('phone', {
                        required: 'Enter your phone number.',
                        validate: (value) => {
                          const trimmed = value.trim();
                          if (!/^\+?[0-9\s()-]+$/.test(trimmed)) {
                            return 'Enter a valid phone number.';
                          }
                          return normalizePakistaniPhone(trimmed).length === 10
                            || 'Enter a valid 10-digit Pakistani mobile number.';
                        },
                      })}
                      type="tel"
                      autoComplete="tel"
                      placeholder="e.g. 300 1234567"
                      className="h-full w-full bg-white px-3 text-sm font-normal normal-case tracking-normal text-gray-900 focus:outline-none"
                      aria-invalid={Boolean(errors.phone)}
                    />
                  </span>
                  {errors.phone && <span className="mt-1 block text-xs font-medium normal-case text-red-100" role="alert">{errors.phone.message}</span>}
                </label>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                <label className="block text-[11px] font-bold uppercase tracking-wider sm:text-xs">
                  Organisation Name
                  <input
                    {...register('organization', {
                      maxLength: { value: 160, message: 'Organisation must be 160 characters or fewer.' },
                    })}
                    type="text"
                    className="mt-2 h-11 w-full rounded-md bg-white px-3.5 text-sm font-normal normal-case tracking-normal text-gray-900 focus:outline-none focus:ring-2 focus:ring-white/60 sm:h-12"
                    aria-invalid={Boolean(errors.organization)}
                  />
                  {errors.organization && <span className="mt-1 block text-xs font-medium normal-case text-red-100" role="alert">{errors.organization.message}</span>}
                </label>
                <label className="block text-[11px] font-bold uppercase tracking-wider sm:text-xs">
                  Reason to Contact <span aria-hidden="true">*</span>
                  <select
                    {...register('reason', { required: 'Select a reason for contacting us.' })}
                    className="mt-2 h-11 w-full cursor-pointer rounded-md bg-white px-3.5 text-xs font-normal normal-case tracking-normal text-gray-800 focus:outline-none focus:ring-2 focus:ring-white/60 sm:h-12 sm:text-sm"
                    aria-invalid={Boolean(errors.reason)}
                  >
                    {contactReasons.map((reason) => <option key={reason} value={reason}>{reason}</option>)}
                  </select>
                  {errors.reason && <span className="mt-1 block text-xs font-medium normal-case text-red-100" role="alert">{errors.reason.message}</span>}
                </label>
              </div>

              <label className="block text-[11px] font-bold uppercase tracking-wider sm:text-xs">
                Your Message
                <textarea
                  {...register('message', {
                    maxLength: { value: 2000, message: 'Message must be 2,000 characters or fewer.' },
                  })}
                  rows={4}
                  className="mt-2 w-full resize-y rounded-md bg-white p-3.5 text-sm font-normal normal-case tracking-normal text-gray-900 focus:outline-none focus:ring-2 focus:ring-white/60"
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message && <span className="mt-1 block text-xs font-medium normal-case text-red-100" role="alert">{errors.message.message}</span>}
              </label>

              <label className="inline-flex min-h-11 items-center gap-3 rounded-md border border-white/40 bg-white px-4 text-sm text-gray-900">
                <input
                  {...register('humanVerification', {
                    validate: (checked) => checked || 'Please confirm this checkbox before submitting.',
                  })}
                  type="checkbox"
                  className="h-5 w-5 accent-[#0D663E]"
                />
                I’m not a robot
              </label>
              {errors.humanVerification && <p className="-mt-3 text-xs font-medium text-red-100" role="alert">{errors.humanVerification.message}</p>}

              {contactMutation.isError && (
                <p className="text-sm font-medium text-red-100" role="alert">
                  We couldn’t send your message. Please try again.
                </p>
              )}
              {contactMutation.isSuccess && (
                <p className="rounded-md bg-white/10 p-3 text-sm font-medium text-white" role="status">
                  Thank you for contacting us. Your message has been received.
                </p>
              )}

              <button
                type="submit"
                disabled={!isValid || contactMutation.isPending}
                className="h-12 w-full cursor-pointer rounded-full bg-[#09150E] text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#050C08] focus:outline-none focus:ring-2 focus:ring-white/50 disabled:cursor-not-allowed disabled:bg-gray-400 disabled:text-gray-100 disabled:opacity-100 disabled:hover:bg-gray-400 sm:text-sm"
              >
                {contactMutation.isPending ? 'Submitting…' : 'Submit'}
              </button>
            </form>
          </div>
        </div>
      </section>

      <GoTopButton />
      <Footer />
    </LandingPage>
  );
}