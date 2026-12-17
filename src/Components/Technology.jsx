import { useParams } from 'react-router';
import {
  Satellite, MapPin, ScanEye, CloudRain, Globe, Smartphone, LayoutDashboard, Map, MessageCircle,
  Ruler, FileBarChart, BadgeCheck, FileText, Mic, BookOpen, GraduationCap, CheckCircle2,
} from 'lucide-react';
import LandingPage from '../pages/LandingPage';
import Footer from './Footer';
import { TECHNOLOGY_GROUP as GROUP } from '../data/navMenu';
import { PK, pkImg } from '../data/pakistanImages';
import { useRouteId } from '../hooks/useRouteId';
import {
  PageHero, SectionNav, Section, SectionHeading, ImageCard, IconCard,
  RevealGroup, RevealItem, Reveal, GoTopButton,
} from './sections/PageKit';
import { useScrollToSlug } from '../hooks/useScrollToSlug';

// TODO(content): sample content — replace with verified RUBABA details before launch.
const tech = [
  { icon: Satellite, title: 'Satellite & Drone Mapping', text: 'We study land cover, water and shade before choosing a planting site.' },
  { icon: MapPin, title: 'GPS Geo-tagging', text: 'Every sapling gets exact coordinates and a photo on the day it is planted.' },
  { icon: ScanEye, title: 'Photo Survival Checks', text: 'Image checks flag dry or damaged saplings so field teams can act quickly.' },
  { icon: CloudRain, title: 'Weather-aware Watering', text: 'Heatwave and rain forecasts decide when caretakers go out to water.' },
];

const tools = [
  { icon: Globe, title: 'RUBABA Web App', text: 'Pledge, gift or sponsor a tree in under two minutes, in English or Urdu.' },
  { icon: Smartphone, title: 'Field Team App', text: 'Works offline in villages with weak signal and syncs once back online.' },
  { icon: LayoutDashboard, title: 'Nursery Dashboard', text: 'Union Council nurseries track stock, orders and dispatch in one place.' },
  { icon: Map, title: 'Public Impact Map', text: 'See every planted tree by district, tehsil and Union Council.' },
  { icon: MessageCircle, title: 'WhatsApp Updates', text: 'Certificates, photos and reminders delivered where people already are.' },
  { icon: BadgeCheck, title: 'Certificate Engine', text: 'Personalised digital certificates generated the moment you pledge.' },
];

const mrv = [
  {
    icon: Ruler,
    letter: 'M',
    title: 'Measure',
    points: ['Species, height and girth at planting', 'Geo-tagged photo every visit', 'Survival counts at 6, 12 and 24 months'],
  },
  {
    icon: FileBarChart,
    letter: 'R',
    title: 'Report',
    points: ['Live dashboard for every donor', 'Quarterly reports for partners', 'Open data for each Union Council'],
  },
  {
    icon: BadgeCheck,
    letter: 'V',
    title: 'Verify',
    points: ['Random third-party site visits', 'Records matched with ledger entries', 'Dead saplings replaced at no cost'],
  },
];

const hubs = [
  { title: 'Lahore Hub', image: PK.lahoreGreenBuilding, alt: 'Green trees around a building in Lahore', text: 'Urban forestry and mini-forest training for city volunteers.' },
  { title: 'Multan Hub', image: PK.farmerCrops, alt: 'A farmer among green crops', text: 'Agroforestry trials with farmers on boundary and fruit trees.' },
  { title: 'Bahawalpur Hub', image: PK.datePalms, alt: 'Date palms in a dry landscape', text: 'Drought-tolerant species and water-saving planting for dry lands.' },
  { title: 'Islamabad Hub', image: PK.islamabadAerial, alt: 'Aerial view of Islamabad with hills behind', text: 'Data, mapping and research partnerships with universities.' },
];

const publications = [
  { type: 'Report', icon: FileText, year: '2026', title: 'Sapling Survival in Punjab Heatwaves: Two Years of Field Data' },
  { type: 'Paper', icon: BookOpen, year: '2025', title: 'Native vs Exotic Species for Urban Shade in Lahore' },
  { type: 'Guide', icon: GraduationCap, year: '2025', title: 'A Union Council Handbook for Community Nurseries' },
  { type: 'Talk', icon: Mic, year: '2024', title: 'Counting Trees Honestly — Digital MRV for Small Plantations' },
];

export default function Technology() {
  const { slug } = useParams();
  const routeId = useRouteId();
  useScrollToSlug(slug);

  return (
    <LandingPage headerOnly>
      <PageHero
        eyebrow="Technology & Research"
        title="Science in the Soil,"
        highlight="Data in Your Hand."
        text="We use simple, reliable technology to plant smarter and prove every tree — and we share what we learn."
        image={PK.islamabadAerial}
        imageAlt="Aerial view of Islamabad with the Margalla Hills"
        actions={[
          { label: 'Plant a Tree', to: `/donate-tree/${routeId}` },
          { label: 'See MRV Framework', to: '/technology/mrv-framework' },
        ]}
      />
      <SectionNav group={GROUP} activeSlug={slug} />

      {/* Our Technology */}
      <Section id="our-technology">
        <SectionHeading
          eyebrow="Our Technology"
          title="Technology That"
          highlight="Serves the Tree."
          text="Every tool we build answers one question: will this sapling still be alive in five years?"
        />
        <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {tech.map((t) => <IconCard key={t.title} {...t} />)}
        </RevealGroup>
      </Section>

      {/* Tools & Platforms */}
      <Section id="tools-platforms" tone="dark">
        <SectionHeading
          dark
          eyebrow="Tools & Platforms"
          title="One Platform,"
          highlight="Every Step."
          text="From the moment you pledge to the day your tree gives shade."
        />
        <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((t) => <IconCard key={t.title} dark {...t} />)}
        </RevealGroup>
      </Section>

      {/* MRV Framework */}
      <Section id="mrv-framework" tone="soft">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.4fr]">
          <Reveal className="relative overflow-hidden rounded-2xl shadow-xl">
            <img src={pkImg(PK.farmerInField, 900)} alt="A man standing in the middle of a green field" loading="lazy" className="aspect-[4/5] w-full object-cover" />
            <div className="absolute inset-x-4 bottom-4 rounded-xl bg-surface-lowest/95 p-4 shadow-lg backdrop-blur">
              <p className="font-label text-xs font-bold uppercase tracking-wider text-outline">Survival check · Month 12</p>
              <p className="mt-1 font-headline text-2xl font-bold text-primary">86% alive</p>
            </div>
          </Reveal>
          <div>
            <SectionHeading
              eyebrow="MRV Framework"
              title="Measure. Report."
              highlight="Verify."
              text="Our three-step framework turns 'we planted trees' into proof you can check."
            />
            <RevealGroup className="grid gap-4 sm:grid-cols-3">
              {mrv.map((m) => (
                <RevealItem key={m.title} className="flex flex-col gap-3 rounded-xl border border-outline-variant bg-surface-lowest p-5 shadow-sm">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary font-headline text-xl font-bold text-on-primary">
                    {m.letter}
                  </span>
                  <h3 className="flex items-center gap-2 font-headline text-base font-bold text-primary">
                    <m.icon className="h-4 w-4 text-secondary" aria-hidden="true" /> {m.title}
                  </h3>
                  <ul className="flex flex-col gap-2">
                    {m.points.map((p) => (
                      <li key={p} className="flex gap-2 font-body text-xs leading-relaxed text-on-surface-variant sm:text-sm">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary-hover" aria-hidden="true" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </Section>

      {/* R&D and Training Hubs */}
      <Section id="training-hubs">
        <SectionHeading
          eyebrow="R&D and Training Hubs"
          title="Learning Happens"
          highlight="in the Field."
          text="Our regional hubs test new methods and train volunteers, nursery staff and farmers."
        />
        <RevealGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {hubs.map((h) => <ImageCard key={h.title} {...h} />)}
        </RevealGroup>
      </Section>

      {/* Research, Publications & Conferences */}
      <Section id="research" tone="soft">
        <SectionHeading
          eyebrow="Research, Publications & Conferences"
          title="Sharing What"
          highlight="We Learn."
          text="Field reports, papers and talks from our teams and university partners."
        />
        <RevealGroup className="grid gap-4 md:grid-cols-2">
          {publications.map((p) => (
            <RevealItem
              as="article"
              key={p.title}
              className="group flex gap-4 rounded-xl border border-outline-variant bg-surface-lowest p-5 shadow-sm transition-shadow hover:shadow-lg"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-secondary-container text-on-secondary-container">
                <p.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-label text-xs font-bold uppercase tracking-wider text-outline">
                  {p.type} · {p.year}
                </p>
                <h3 className="mt-1 font-headline text-sm font-bold text-primary group-hover:underline sm:text-base">{p.title}</h3>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <GoTopButton />
      <Footer />
    </LandingPage>
  );
}
