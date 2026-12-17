import { useLocation, Link } from 'react-router';
import { MapPin, Briefcase, Clock, ArrowRight, Trees, Users, Megaphone, Mail, Sprout, HeartHandshake, GraduationCap } from 'lucide-react';
import LandingPage from '../pages/LandingPage';
import Footer from './Footer';
import { ENGAGE_MORE_GROUP as GROUP } from '../data/navMenu';
import { PK } from '../data/pakistanImages';
import { useRouteId } from '../hooks/useRouteId';
import {
  PageHero, SectionNav, Section, SectionHeading, ImageCard, IconCard,
  RevealGroup, RevealItem, Reveal, GoTopButton,
} from './sections/PageKit';
import { useScrollToSlug } from '../hooks/useScrollToSlug';

// TODO(content): sample content — replace with real posts and openings before launch.
const posts = [
  { title: 'Why Neem is the Best Street Tree for Punjab Summers', image: PK.punjabLoneTree, alt: 'A lone tree in a Punjab field', tag: 'Guides', text: '12 Dec 2026 · 5 min read' },
  { title: 'What Happens to Your Sapling After Pledge Day', image: PK.farmerKneeling, alt: 'A farmer kneeling among young plants', tag: 'Behind the scenes', text: '28 Nov 2026 · 4 min read' },
  { title: 'Replanting the Riverbanks After the Floods', image: PK.floodedField, alt: 'Trees standing in a flooded field', tag: 'Field stories', text: '9 Nov 2026 · 6 min read' },
  { title: 'Five Fruit Trees You Can Gift This Eid', image: PK.datePalms, alt: 'Date palm trees', tag: 'Gifting', text: '21 Oct 2026 · 3 min read' },
  { title: 'How Students in Multan Planted a Mini-Forest', image: PK.boysCornField, alt: 'Two boys sitting beside crops', tag: 'Schools', text: '2 Oct 2026 · 4 min read' },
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

export default function EngageMore() {
  // Mounted on static routes (/engage/blog …), so read the slug from the path.
  const slug = useLocation().pathname.split('/')[2];
  const routeId = useRouteId();
  useScrollToSlug(slug);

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
      <PageHero
        eyebrow="Engage"
        title="Read, Join,"
        highlight="Get Planting."
        text="Stories from the field, jobs on our team, and the quickest way to plant your first tree."
        image={PK.peopleOnHill}
        imageAlt="A group of volunteers standing on a hillside"
        actions={[
          { label: 'Start Here', to: '/engage/start-here' },
          { label: 'Read the Blog', to: '/engage/blog' },
        ]}
      />
      <SectionNav group={GROUP} activeSlug={slug} />

      {/* Blog */}
      <Section id="blog">
        <SectionHeading eyebrow="Blog" title="Stories From" highlight="the Field." text="Guides, updates and stories from our teams and volunteers." />
        <RevealGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => <ImageCard key={p.title} {...p} />)}
        </RevealGroup>
      </Section>

      {/* Careers */}
      <Section id="careers" tone="soft">
        <SectionHeading eyebrow="Careers" title="Grow Your Career" highlight="With Us." text="Join a team that plants, protects and proves trees across Pakistan." />
        <RevealGroup className="mb-10 grid gap-5 md:grid-cols-3">
          {perks.map((p) => <IconCard key={p.title} {...p} />)}
        </RevealGroup>
        <RevealGroup as="ul" className="flex flex-col gap-3">
          {jobs.map((j) => (
            <RevealItem
              as="li"
              key={j.title}
              className="flex flex-col gap-3 rounded-xl border border-outline-variant bg-surface-lowest p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <h3 className="flex items-center gap-2 font-headline text-base font-bold text-primary">
                  <Briefcase className="h-4 w-4 text-secondary" aria-hidden="true" /> {j.title}
                </h3>
                <p className="mt-1 flex flex-wrap gap-x-4 gap-y-1 font-body text-sm text-on-surface-variant">
                  <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" aria-hidden="true" />{j.place}</span>
                  <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" aria-hidden="true" />{j.type}</span>
                </p>
              </div>
              <a
                href={`mailto:hello@sabzcivic.org?subject=${encodeURIComponent(`Application: ${j.title}`)}`}
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-primary px-5 font-label text-sm font-semibold text-on-primary hover:bg-primary-hover"
              >
                Apply <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* Start Here */}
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

      <GoTopButton />
      <Footer />
    </LandingPage>
  );
}
