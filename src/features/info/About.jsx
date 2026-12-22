import { PageHero, SectionNav, Section, SectionHeading, ImageCard, RevealGroup, RevealItem, Reveal, GoTopButton } from '@/components/sections/PageKit';
import { Award, BadgeCheck, Bird, Droplets, HandCoins, Leaf, Newspaper, Sprout, Star, Trophy, Wind } from 'lucide-react';
import { usePublicDonatedTreeCount } from '@/hooks/usePublicDonatedTreeCount';
import { useScrollToSlug } from '@/hooks/useScrollToSlug';
import { PK, pkImg } from '@/data/pakistanImages';
import { useLocation, Link } from 'react-router';
import { useRouteId } from '@/hooks/useRouteId';
import LandingPage from '@/features/home/LandingPage';
import { routePaths } from '@/data/navMenu';
import PageSeo from '@/components/layout/PageSeo';
import Footer from '@/components/layout/Footer';

const GROUP = {
  title: 'About',
  base: 'about',
  items: [
    { label: 'Our Approach', slug: 'our-approach' },
    { label: 'Mission & Vision', slug: 'our-mission' },
    { label: 'Our Impact', slug: 'our-impact' },
    { label: 'Our Journey', slug: 'our-journey' },
    { label: 'Our Team', slug: 'our-team' },
    { label: 'Awards & Recognitions', slug: 'awards' },
    { label: 'Media Spotlight', slug: 'media' },
    { label: 'Gallery', slug: 'gallery' },
  ],
};

export const ABOUT_MORE_PATHS = routePaths(GROUP);

const ABOUT_SEO = {
  'our-approach': ['Our Approach | RUBABA', 'Explore RUBABA’s approach to tree planting, care, verification, and lasting environmental restoration.'],
  'our-mission': ['Mission & Vision | RUBABA', 'Learn about RUBABA’s mission and vision for community-led, technology-enabled environmental conservation.'],
  'our-impact': ['Our Impact | RUBABA', 'See RUBABA’s tree planting impact, community goals, and progress toward resilient landscapes.'],
  'our-journey': ['Our Journey | RUBABA', 'Discover the milestones behind RUBABA’s community tree planting work across Pakistan.'],
  'our-team': ['Our Team | RUBABA', 'Meet the people coordinating RUBABA’s tree planting, technology, and community partnerships.'],
  awards: ['Awards & Recognition | RUBABA', 'See the awards and recognition celebrating RUBABA’s community climate action.'],
  media: ['Media Spotlight | RUBABA', 'Read about RUBABA’s tree planting drives and community work in the media.'],
  gallery: ['Gallery | RUBABA', 'Explore photos of tree planting, volunteers, and green landscapes across Pakistan.'],
};

const pillars = [
  { title: 'Plant', image: '1592150621744-aca64f48394a', icon: Sprout },
  { title: 'Water', image: '1506744038136-46273834b3fb', icon: Droplets },
  { title: 'Soil', image: '1464226184884-fa280b87c399', icon: Leaf },
  { title: 'Biodiversity', image: '1444464666168-49d633b86797', icon: Bird },
  { title: 'Livelihoods', image: '1595855759920-86582396756a', icon: HandCoins },
  { title: 'Clean Energy\n& Climate', image: '1466611653911-95081537e5b7', icon: Wind },
  { title: 'Monitor &\nMeasure', image: '1551288049-bebda4e38f71', icon: BadgeCheck },
];

const futureGoals = [
  'Restore more landscapes and countries',
  'Empower more communities',
  'Innovate with better technology',
  'Create a lasting climate impact',
];

const impactStats = [
  { value: null, label: 'trees planted', isTreeCount: true },
  { value: '1', label: 'states & UTs' },
  { value: '100%', label: 'transparency\nfocus' },
];

const journey = [
  { year: '2020', title: 'First Union Council partnership', text: 'Local councillors join in and give us space for a small community nursery.' },
  { year: '2022', title: 'Flood recovery drive', text: 'After the floods, volunteers replant riverbank belts in South Punjab.' },
  { year: '2026', title: 'Going digital', text: 'Online pledges, digital certificates and photo updates launch.' },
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
  const slug = useLocation().pathname.split('/')[2];
  const routeId = useRouteId();
  const { donatedTreeCount, treeCountError } = usePublicDonatedTreeCount();
  const [title, description] = ABOUT_SEO[slug] || [
    'About RUBABA',
    'Learn about RUBABA and its community tree planting work.',
  ];
  useScrollToSlug(slug);

  return (
    <LandingPage headerOnly>
      <PageSeo
        title={title}
        description={description}
        noindex={!ABOUT_SEO[slug]}
      />
      <PageHero
        eyebrow="Our Story & Our Approach"
        title="Restoration Begins"
        highlight="with a Belief."
        text="We combine people, purpose, and technology to make restoration visible, measurable, and lasting. Seven years and thousands of hands have shaped the people, milestones, and moments behind RUBABA's tree plantation drives across Pakistan."
        image={PK.northernLakeForest}
        imageAlt="A green forest beside a lake in Pakistan's northern areas"
        actions={[
          { label: 'Plant a Tree', to: `/donate-tree/${routeId}` },
          { label: 'Explore Our Journey', to: '/about/our-journey' },
          { label: 'See Our Impact', to: '/about/our-impact' },
          { label: 'Meet the Team', to: '/about/our-team' },
        ]}
      />
      <SectionNav group={GROUP} activeSlug={slug} />

      <Section id="our-approach" tone="soft">
        <SectionHeading
          eyebrow="Our Approach"
          title="Because Planting is"
          highlight="Only the Beginning."
          text="Restoration is a journey that connects NATURE, PEOPLE and PLANET."
        />
        <RevealGroup className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-7">
          {pillars.map(({ title, image, icon: Icon }) => (
            <RevealItem key={title} className="group relative overflow-hidden rounded-xl shadow-sm">
              <img
                src={pkImg(image, 600)}
                alt={title.replace('\n', ' ')}
                loading="lazy"
                className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-64"
              />
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-28 bg-linear-to-t from-[#122629] to-transparent" />
              <span className="absolute left-1/2 top-4 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full bg-white text-primary shadow-sm">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="absolute inset-x-2 bottom-4 text-center font-headline text-sm font-semibold text-white sm:text-base">
                {title}
              </h3>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <Section id="our-mission" tone="dark">
        <SectionHeading
          dark
          eyebrow="Mission & Vision"
          title="What Drives Us"
          highlight="Forward."
          text="Every movement needs a clear direction and a deeper belief."
        />
        <RevealGroup className="grid gap-5 md:grid-cols-2">
          <RevealItem className="rounded-2xl border border-white/10 bg-white/8 p-7 text-center backdrop-blur-sm sm:p-10">
            <Sprout className="mx-auto mb-4 h-10 w-10 text-secondary" aria-hidden="true" />
            <h3 className="mb-3 font-headline text-xl font-bold text-white sm:text-2xl">Mission</h3>
            <p className="mx-auto max-w-sm font-body text-sm leading-relaxed text-white/85">
              At RUBABA, we use technological and ecological expertise to fight climate change,
              creating a greener planet by the people, for the people.
            </p>
          </RevealItem>
          <RevealItem className="rounded-2xl bg-[#DCE5EB] p-7 text-center sm:p-10">
            <Leaf className="mx-auto mb-4 h-10 w-10 text-primary" aria-hidden="true" />
            <h3 className="mb-3 font-headline text-xl font-bold text-primary sm:text-2xl">Vision</h3>
            <p className="mx-auto max-w-sm font-body text-sm leading-relaxed text-on-surface-variant">
              RUBABA envisions a sustainable future through a people-powered, tech-driven approach
              to environmental conservation.
            </p>
          </RevealItem>
        </RevealGroup>
        <Reveal className="mx-auto mt-12 max-w-3xl text-center">
          <blockquote className="font-headline text-lg font-semibold leading-relaxed text-white sm:text-2xl">
            We never saw tree plantation as an activity. We saw it as the beginning of a relationship
            — between people, planet, and proof.
          </blockquote>
          <cite className="mt-5 block font-label text-sm font-semibold not-italic text-white/80">
            — Apurva Bhandari, Founder
          </cite>
          <span className="mt-1 block font-label text-xs text-white/60">RUBABA</span>
        </Reveal>
      </Section>

      <Section id="our-impact" tone="soft">
        <SectionHeading
          eyebrow="Our Impact"
          title="The Future We Are"
          highlight="Growing Together."
          text="We are building a world where restoration is measurable, communities are thriving, and nature is resilient."
        />
        <div className="grid gap-8 lg:grid-cols-2">
          <Reveal className="flex flex-col justify-center rounded-2xl bg-surface-lowest p-6 shadow-sm sm:p-9">
            <h3 className="font-headline text-lg font-bold text-primary">Future Goals</h3>
            <ul className="mt-4 space-y-3">
              {futureGoals.map((goal) => (
                <li key={goal} className="flex items-start gap-3 font-body text-sm text-on-surface-variant">
                  <span aria-hidden="true" className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-secondary" />
                  {goal}
                </li>
              ))}
            </ul>
            <Link
              to="/about/our-approach"
              className="mt-7 inline-flex min-h-11 w-fit items-center rounded-full border border-primary px-6 font-label text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-on-primary"
            >
              See Our Approach
            </Link>
          </Reveal>
          <RevealGroup className="divide-y divide-white/20 overflow-hidden rounded-2xl bg-primary p-6 text-white shadow-sm sm:p-9">
            {impactStats.map((stat) => {
              const value = stat.isTreeCount
                ? donatedTreeCount === null
                  ? '—'
                  : `${donatedTreeCount.toLocaleString()}+`
                : stat.value;

              return (
                <RevealItem key={stat.label} className="flex flex-col gap-2 py-4 first:pt-0 last:pb-0">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-headline text-2xl font-bold tracking-tight sm:text-3xl">{value}</span>
                    <span className="whitespace-pre-line text-right font-label text-sm font-semibold text-white/85">{stat.label}</span>
                  </div>
                  {stat.isTreeCount && treeCountError && (
                    <p role="status" className="text-right font-label text-xs text-white/75">{treeCountError}</p>
                  )}
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>
      </Section>

      <Section id="our-journey" tone="soft">
        <SectionHeading eyebrow="Our Journey" title="From One Street" highlight="to Every District." text="Small steps that added up." />
        <RevealGroup as="ol" className="relative grid gap-6 border-s-2 border-primary/20 ps-6 md:grid-cols-3 md:border-s-0 md:ps-0">
          {journey.map((step) => (
            <RevealItem as="li" key={step.year} className="relative rounded-xl border border-outline-variant bg-surface-lowest p-6 shadow-sm">
              <span aria-hidden="true" className="absolute inset-s-[-2.05rem] top-7 h-3.5 w-3.5 rounded-full border-2 border-surface bg-secondary md:hidden" />
              <span className="font-headline text-3xl font-bold text-secondary">{step.year}</span>
              <h3 className="mt-2 font-headline text-base font-bold text-primary">{step.title}</h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-on-surface-variant">{step.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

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

      <Section id="gallery" tone="soft">
        <SectionHeading eyebrow="Gallery" title="Green Moments" highlight="Across Pakistan." />
        <RevealGroup className="columns-1 gap-4 sm:columns-2 lg:columns-3 *:mb-4">
          {gallery.map((g, i) => (
            <RevealItem as="figure" key={g.caption} className="group relative break-inside-avoid overflow-hidden rounded-xl">
              <img
                src={pkImg(g.image, 900)}
                alt={g.alt}
                loading="lazy"
                className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${i % 3 === 0 ? 'aspect-3/4' : 'aspect-4/3'}`}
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