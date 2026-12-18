import { PageHero, SectionNav, Section, SectionHeading, ImageCard, RevealGroup, RevealItem, Reveal, GoTopButton } from './sections/PageKit';
import { useLocation, Link } from 'react-router';
import { Award, Leaf, Newspaper, Trophy, Medal, Star } from 'lucide-react';
import LandingPage from '../pages/LandingPage';
import Footer from './Footer';
import { routePaths } from '../data/navMenu';
import { PK, pkImg } from '../data/pakistanImages';
import { useRouteId } from '../hooks/useRouteId';
import { useScrollToSlug } from '../hooks/useScrollToSlug';

const GROUP = {
  title: 'About',
  base: 'about',
  items: [
    { label: 'Our Journey', slug: 'our-journey' },
    { label: 'Our Team', slug: 'our-team' },
    { label: 'Awards & Recognitions', slug: 'awards' },
    { label: 'Media Spotlight', slug: 'media' },
    { label: 'Gallery', slug: 'gallery' },
  ],
};

export const ABOUT_MORE_PATHS = routePaths(GROUP);

// TODO(content): sample content — replace with verified RUBABA details before launch.
const journey = [
  { year: '2019', title: 'A street, a shovel, a Sunday', text: 'Twelve neighbours plant 150 Neem saplings along one road in Lahore.' },
  { year: '2020', title: 'First Union Council partnership', text: 'Local councillors join in and give us space for a small community nursery.' },
  { year: '2021', title: 'Schools come on board', text: '40 schools adopt a "one class, one tree" programme across three districts.' },
  { year: '2022', title: 'Flood recovery drive', text: 'After the floods, volunteers replant riverbank belts in South Punjab.' },
  { year: '2024', title: 'Going digital', text: 'Online pledges, digital certificates and photo updates launch.' },
  { year: '2026', title: 'Monsoon Drive 2026', text: 'Our largest season yet, reaching Union Councils across all of Punjab.' },
];

const team = [
  { name: 'Tariq Mehmood', role: 'Campaign Convenor' },
  { name: 'Ayesha Siddiqui', role: 'Head of Plantation' },
  { name: 'Bilal Chaudhry', role: 'Technology Lead' },
  { name: 'Sana Riaz', role: 'Community Partnerships' },
  { name: 'Usman Ghani', role: 'Field Operations, South Punjab' },
  { name: 'Mahnoor Iqbal', role: 'Volunteer Network' },
  { name: 'Dr. Kamran Akhtar', role: 'Forestry Advisor' },
  { name: 'Hira Javed', role: 'Communications' },
];

const awards = [
  { icon: Trophy, year: '2025', title: 'Community Climate Action Award', by: 'National Youth Environment Forum' },
  { icon: Medal, year: '2025', title: 'Best Civic Tech Initiative', by: 'Pakistan Digital Impact Summit' },
  { icon: Star, year: '2024', title: 'Green Schools Partner of the Year', by: 'Punjab Schools Network' },
  { icon: Award, year: '2023', title: 'Flood Recovery Recognition', by: 'District Relief Committee, Rajanpur' },
];

const media = [
  { outlet: 'National Daily', date: 'Aug 2026', title: 'How one app is turning tree pledges into real forests', image: PK.lahoreParkPath, alt: 'A brick path through a park in Lahore at sunset' },
  { outlet: 'Business Weekly', date: 'Jun 2026', title: 'Companies in Lahore are counting trees, not just profits', image: PK.lahoreGreenBuilding, alt: 'Green trees around a white building in Lahore' },
  { outlet: 'Regional News TV', date: 'Mar 2026', title: 'Students plant 10,000 trees in a single weekend', image: PK.peopleInPark, alt: 'People walking through a green park' },
];

const gallery = [
  { image: PK.northernTreesMountain, alt: 'Pine trees below mountains in the northern areas', caption: 'Northern areas' },
  { image: PK.punjabRiverTrees, alt: 'Trees beside a river in Punjab', caption: 'Riverbank belt, Punjab' },
  { image: PK.badshahiMosque, alt: 'Badshahi Mosque in Lahore', caption: 'Lahore' },
  { image: PK.villageFields, alt: 'Green fields with village houses', caption: 'Village boundary planting' },
  { image: PK.datePalms, alt: 'Date palm trees', caption: 'Date palms, South Punjab' },
  { image: PK.faisalMosque, alt: 'Faisal Mosque with the Margalla Hills behind', caption: 'Islamabad' },
  { image: PK.peopleOnHill, alt: 'A group of people on a hillside', caption: 'Volunteer hike & plant' },
  { image: PK.treesSunset, alt: 'Silhouettes of trees at sunset', caption: 'Evening watering round' },
  { image: PK.greenValleyRiver, alt: 'Green valley with a river', caption: 'Watershed restoration' },
];

const initials = (name) =>
  name.replace('Dr. ', '').split(' ').map((w) => w[0]).slice(0, 2).join('');

export default function AboutMore() {
  // Mounted on static routes (/about/our-journey …), so read the slug from the path.
  const slug = useLocation().pathname.split('/')[2];
  const routeId = useRouteId();
  useScrollToSlug(slug);

  return (
    <LandingPage headerOnly>
      <PageHero
        eyebrow="Our Story"
        title="Seven Years,"
        highlight="Thousands of Hands."
        text="The people, milestones and moments behind RUBABA's tree plantation drives across Pakistan."
        image={PK.northernLakeForest}
        imageAlt="A green forest beside a lake in Pakistan's northern areas"
        actions={[
          { label: 'Plant a Tree', to: `/donate-tree/${routeId}` },
          { label: 'Meet the Team', to: '/about/our-team' },
        ]}
      />
      <SectionNav group={GROUP} activeSlug={slug} />

      {/* Our Journey */}
      <Section id="our-journey" tone="soft">
        <SectionHeading eyebrow="Our Journey" title="From One Street" highlight="to Every District." text="Small steps that added up." />
        <RevealGroup as="ol" className="relative grid gap-6 border-s-2 border-primary/20 ps-6 md:grid-cols-3 md:border-s-0 md:ps-0">
          {journey.map((step) => (
            <RevealItem as="li" key={step.year} className="relative rounded-xl border border-outline-variant bg-surface-lowest p-6 shadow-sm">
              <span aria-hidden="true" className="absolute -start-[2.05rem] top-7 h-3.5 w-3.5 rounded-full border-2 border-surface bg-secondary md:hidden" />
              <span className="font-headline text-3xl font-bold text-secondary">{step.year}</span>
              <h3 className="mt-2 font-headline text-base font-bold text-primary">{step.title}</h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-on-surface-variant">{step.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* Our Team */}
      <Section id="our-team">
        <SectionHeading eyebrow="Our Team" title="The People" highlight="Behind the Saplings." text="Foresters, engineers, organisers and field teams working from Lahore, Multan and Islamabad." />
        <RevealGroup className="grid grid-cols-2 gap-5 md:grid-cols-4">
          {team.map((m) => (
            <RevealItem key={m.name} className="flex flex-col items-center rounded-xl border border-outline-variant bg-surface-lowest p-6 text-center shadow-sm transition-transform hover:-translate-y-1">
              <span className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-linear-to-br from-primary to-primary-hover font-headline text-xl font-bold text-on-primary">
                {initials(m.name)}
              </span>
              <h3 className="font-headline text-sm font-bold text-primary sm:text-base">{m.name}</h3>
              <p className="mt-1 font-body text-xs text-on-surface-variant sm:text-sm">{m.role}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* Awards & Recognitions */}
      <Section id="awards" tone="dark">
        <SectionHeading dark eyebrow="Awards & Recognitions" title="Recognised for" highlight="Real Results." />
        <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {awards.map((a) => (
            <RevealItem key={a.title} className="flex h-full flex-col gap-3 rounded-xl border border-white/15 border-t-4 border-t-secondary bg-white/8 p-6 backdrop-blur-sm">
              <a.icon className="h-8 w-8 text-secondary" aria-hidden="true" />
              <span className="font-label text-xs font-bold text-white/60">{a.year}</span>
              <h3 className="font-headline text-base font-bold text-white">{a.title}</h3>
              <p className="font-body text-sm text-white/75">{a.by}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* Media Spotlight */}
      <Section id="media">
        <SectionHeading eyebrow="Media Spotlight" title="In the" highlight="News." text="What journalists have said about our drives and volunteers." />
        <RevealGroup className="grid gap-6 md:grid-cols-3">
          {media.map((m) => (
            <ImageCard key={m.title} image={m.image} alt={m.alt} tag={m.outlet} title={m.title} text={m.date} />
          ))}
        </RevealGroup>
        <Reveal className="mt-8 flex flex-wrap items-center gap-2 font-body text-sm text-on-surface-variant">
          <Newspaper className="h-4 w-4 text-primary" aria-hidden="true" />
          Press enquiries:
          <Link to="/engage/contact-us" className="font-semibold text-primary hover:underline">contact our team</Link>
        </Reveal>
      </Section>

      {/* Gallery */}
      <Section id="gallery" tone="soft">
        <SectionHeading eyebrow="Gallery" title="Green Moments" highlight="Across Pakistan." />
        <RevealGroup className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
          {gallery.map((g, i) => (
            <RevealItem as="figure" key={g.caption} className="group relative break-inside-avoid overflow-hidden rounded-xl">
              <img
                src={pkImg(g.image, 900)}
                alt={g.alt}
                loading="lazy"
                className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${i % 3 === 0 ? 'aspect-[3/4]' : 'aspect-[4/3]'}`}
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[#062B20]/90 to-transparent p-4 pt-10 font-label text-sm font-semibold text-white">
                {g.caption}
              </figcaption>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <Section tone="dark" className="text-center">
        <Reveal className="mx-auto flex max-w-2xl flex-col items-center gap-5">
          <Leaf className="h-10 w-10 text-secondary" aria-hidden="true" />
          <h2 className="font-headline text-2xl font-bold sm:text-4xl">Be Part of the Next Chapter.</h2>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to={`/donate-tree/${routeId}`} className="inline-flex min-h-11 items-center rounded-full bg-secondary px-6 font-label text-sm font-bold text-on-secondary">Plant a Tree</Link>
            <Link to="/volunteer" className="inline-flex min-h-11 items-center rounded-full border border-white/50 px-6 font-label text-sm font-semibold text-white hover:bg-white hover:text-primary">Volunteer</Link>
          </div>
        </Reveal>
      </Section>

      <GoTopButton />
      <Footer />
    </LandingPage>
  );
}
