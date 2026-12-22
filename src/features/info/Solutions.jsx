import { Sprout, ShieldCheck, BadgeCheck, Wind, ThermometerSun, Droplets, Wheat, Bird, Waves, Camera, Bell, Link2, CheckCircle2, Heart, MessageCircle} from 'lucide-react';
import { PageHero, SectionNav, Section, SectionHeading, ImageCard, IconCard, RevealGroup, RevealItem, Reveal, GoTopButton } from '@/Components/sections/PageKit';
import { useScrollToSlug } from '@/hooks/useScrollToSlug';
import { PK, pkImg } from '@/data/pakistanImages';
import { useRouteId } from '@/hooks/useRouteId';
import LandingPage from '@/features/home/LandingPage';
import { useParams, Link } from 'react-router';
import PageSeo from '@/Components/layout/PageSeo';
import Footer from '@/Components/layout/Footer';

export const SOLUTIONS_GROUP = {
  title: 'Solutions',
  base: 'solutions',
  items: [
    { label: 'Our Pillars', slug: 'our-pillars' },
    { label: 'Across Landscapes', slug: 'across-landscapes' },
    { label: 'Green Gram', slug: 'green-gram' },
    { label: 'Impact Areas', slug: 'impact-areas' },
    { label: 'Blockchain', slug: 'blockchain' },
  ],
};

const GROUP = SOLUTIONS_GROUP;

const SOLUTIONS_SEO = {
  'our-pillars': ['Our Environmental Solutions | RUBABA', 'Learn how RUBABA plants, protects, and verifies trees for lasting environmental benefits.'],
  'across-landscapes': ['Tree Planting Across Landscapes | RUBABA', 'Explore RUBABA planting approaches for city streets, farms, riverbanks, hills, and dry lands.'],
  'green-gram': ['Green Gram | RUBABA', 'Learn about RUBABA’s Green Gram initiative and community participation in tree planting.'],
  'impact-areas': ['Environmental Impact Areas | RUBABA', 'Discover how tree planting can support cleaner air, cooler cities, water security, and biodiversity.'],
  blockchain: ['Transparent Tree Records | RUBABA', 'Learn how RUBABA records and verifies tree planting for transparent impact tracking.'],
};

const pillars = [
  { icon: Sprout, title: 'Plant', text: 'Native, climate-ready saplings from local Union Council nurseries, planted at the right time of year.' },
  { icon: ShieldCheck, title: 'Protect', text: 'Tree guards, watering rounds and caretakers through the hardest first two summers.' },
  { icon: BadgeCheck, title: 'Prove', text: 'Photo updates and survival checks so every donor can see their tree is alive.' },
];

const landscapes = [
  { title: 'City Streets & Parks', image: PK.lahoreParkPath, alt: 'A brick path through a park in Lahore', text: 'Shade corridors along roads, canals and parks to fight urban heat islands.' },
  { title: 'Farm Boundaries', image: PK.villageFields, alt: 'Village houses beside green fields', text: 'Shisham, Sukh Chain and fruit trees along field edges as windbreaks and extra income.' },
  { title: 'Riverbanks', image: PK.punjabRiverTrees, alt: 'Trees along a river in Punjab', text: 'Deep-rooted belts that slow erosion and soften the impact of floods.' },
  { title: 'Hills & Watersheds', image: PK.greenMountain, alt: 'A green mountain under white clouds', text: 'Native pine and oak on slopes that feed the springs and streams below.' },
  { title: 'Dry Lands', image: PK.datePalms, alt: 'Date palm trees in a dry landscape', text: 'Kikar, Beri, Jand and date palms for the Thal and Cholistan fringes.' },
  { title: 'Schools & Campuses', image: PK.peopleInPark, alt: 'People walking through a green park', text: 'Mini-forests where students plant, name and look after their own trees.' },
];

const feed = [
  { image: PK.punjabLoneTree, alt: 'A young tree in a field', when: '2 days ago', place: 'UC-112, Lahore', text: 'Your Neem is 1.4 m tall now. Watered this morning.' },
  { image: PK.punjabPondTree, alt: 'A tree beside a pond', when: '3 months ago', place: 'UC-112, Lahore', text: 'Survived its first monsoon — new leaves on every branch.' },
];

const impactAreas = [
  { icon: Wind, title: 'Cleaner Air', text: 'Trees trap dust and smog particles along our busiest roads.' },
  { icon: ThermometerSun, title: 'Cooler Cities', text: 'Shaded streets can be several degrees cooler in peak summer.' },
  { icon: Droplets, title: 'Water Security', text: 'Roots help rainwater soak into the ground and recharge wells.' },
  { icon: Wheat, title: 'Food & Income', text: 'Fruit and fodder trees give families something to harvest and sell.' },
  { icon: Bird, title: 'Biodiversity', text: 'Native trees bring back sparrows, bees and butterflies.' },
  { icon: Waves, title: 'Flood Resilience', text: 'Green belts hold soil in place when rivers rise.' },
];

const chainSteps = [
  { icon: Heart, title: 'Pledge', text: 'You choose a tree and a Union Council.' },
  { icon: Sprout, title: 'Plant & Record', text: 'The field team plants it and records the species, date and Union Council.' },
  { icon: CheckCircle2, title: 'Verify Anytime', text: 'Anyone can check that the record matches your certificate.' },
];

export default function Solutions() {
  const { slug } = useParams();
  const routeId = useRouteId();
  const [title, description] = SOLUTIONS_SEO[slug] || [
    'RUBABA Environmental Solutions',
    'Explore RUBABA tree planting and environmental restoration solutions.',
  ];
  useScrollToSlug(slug);

  return (
    <LandingPage headerOnly>
      <PageSeo title={title} description={description} noindex={!SOLUTIONS_SEO[slug]} />
      <PageHero
        eyebrow="Solutions"
        title="Right Tree. Right Place."
        highlight="Right Care."
        text="From Lahore's busiest roads to the riverbanks of South Punjab, we design planting for the land, the weather and the people who live there."
        image={PK.greenValleyRiver}
        imageAlt="A green valley with a river running through it"
        actions={[
          { label: 'Plant a Tree', to: `/donate-tree/${routeId}` },
          { label: 'Explore Landscapes', to: '/solutions/across-landscapes' },
        ]}
      />
      <SectionNav group={GROUP} activeSlug={slug} />

      <Section id="our-pillars">
        <SectionHeading
          eyebrow="Our Pillars"
          title="Four Ps That Keep"
          highlight="Trees Alive."
          text="Every plantation we run is built on the same four commitments."
        />
        <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <div key={p.title} className="relative">
              <span aria-hidden="true" className="absolute -top-4 inset-e-4 z-10 font-headline text-5xl font-bold text-secondary/25">
                0{i + 1}
              </span>
              <IconCard {...p} />
            </div>
          ))}
        </RevealGroup>
      </Section>

      <Section id="across-landscapes" tone="soft">
        <SectionHeading
          eyebrow="Across Landscapes"
          title="One Country,"
          highlight="Many Landscapes."
          text="Pakistan stretches from deserts to glaciers. Our species and methods change with the ground beneath them."
        />
        <RevealGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {landscapes.map((l) => <ImageCard key={l.title} {...l} />)}
        </RevealGroup>
      </Section>

      <Section id="green-gram">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Green Gram"
              title="Watch Your Tree"
              highlight="Grow Up."
              text="Green Gram is your tree's own photo feed. Our field teams post fresh photos so you can follow its growth from sapling to shade."
            />
            <RevealGroup as="ul" className="flex flex-col gap-4">
              {[
                { icon: Camera, text: 'New photos after every caretaker visit' },
                { icon: Bell, text: 'WhatsApp alerts on birthdays and milestones' },
              ].map((f) => (
                <RevealItem as="li" key={f.text} className="flex items-center gap-3 font-body text-sm text-on-surface sm:text-base">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-container text-primary">
                    <f.icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {f.text}
                </RevealItem>
              ))}
            </RevealGroup>
            <Reveal className="mt-8">
              <Link to={`/auth/login/${routeId}`} className="inline-flex min-h-11 items-center rounded-full bg-primary px-6 font-label text-sm font-bold text-on-primary hover:bg-primary-hover">
                Open My Trees
              </Link>
            </Reveal>
          </div>

          <Reveal className="mx-auto w-full max-w-sm">
            <div className="rounded-4xl border-8 border-[#062B20] bg-surface shadow-2xl">
              <div className="flex items-center gap-3 border-b border-outline-variant px-4 py-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-on-primary">
                  <Sprout className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-label text-sm font-bold text-primary">TREE-2026-00451</p>
                  <p className="font-body text-xs text-on-surface-variant">Neem · planted Jul 2026</p>
                </div>
              </div>
              {feed.map((post) => (
                <article key={post.when} className="border-b border-outline-variant last:border-b-0">
                  <img src={pkImg(post.image, 600)} alt={post.alt} loading="lazy" className="aspect-4/3 w-full object-cover" />
                  <div className="flex flex-col gap-1.5 p-4">
                    <div className="flex items-center gap-3 text-primary">
                      <Heart className="h-4 w-4" aria-hidden="true" />
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <p className="font-body text-sm text-on-surface">{post.text}</p>
                    <p className="font-label text-[11px] text-outline">{post.when} · {post.place}</p>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      <Section id="impact-areas" tone="dark">
        <SectionHeading
          dark
          eyebrow="Impact Areas"
          title="What One Tree"
          highlight="Really Changes."
          text="The benefits reach far beyond the patch of ground where it stands."
        />
        <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {impactAreas.map((a) => <IconCard key={a.title} dark {...a} />)}
        </RevealGroup>
      </Section>

      <Section id="blockchain" tone="soft">
        <div className="grid items-start gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <SectionHeading
              eyebrow="Blockchain"
              title="A Record"
              highlight="Nobody Can Fake."
              text="Each tree's planting data is fingerprinted and stored on a public ledger. Once written, it can't be quietly changed — by us or anyone else."
            />
            <RevealGroup as="ol" className="flex flex-col gap-4">
              {chainSteps.map((s, i) => (
                <RevealItem as="li" key={s.title} className="flex gap-4 rounded-xl border border-outline-variant bg-surface-lowest p-4 shadow-sm">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary font-label text-sm font-bold text-on-primary">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="flex items-center gap-2 font-headline text-sm font-bold text-primary sm:text-base">
                      <s.icon className="h-4 w-4 text-secondary" aria-hidden="true" /> {s.title}
                    </h3>
                    <p className="mt-1 font-body text-sm text-on-surface-variant">{s.text}</p>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>

          <Reveal className="rounded-2xl bg-linear-to-br from-[#062B20] via-[#0D3D25] to-[#1B5E20] p-6 font-mono text-sm text-white shadow-2xl sm:p-8 lg:sticky lg:top-40">
            <div className="mb-5 flex items-center gap-2 font-label text-xs font-bold uppercase tracking-wider text-secondary">
              <Link2 className="h-4 w-4" aria-hidden="true" /> Ledger record
            </div>
            <dl className="flex flex-col gap-3">
              {[
                ['Tree ID', 'TREE-2026-00451'],
                ['Species', 'Neem (Azadirachta indica)'],
                ['Union Council', 'UC-112, Lahore'],
                ['Planted', '14 Jul 2026'],
                ['Fingerprint', '0x7f3a…c91e'],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-white/10 pb-2">
                  <dt className="text-white/60">{k}</dt>
                  <dd className="text-end font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-xs text-white/85">
              <CheckCircle2 className="h-4 w-4 text-secondary" aria-hidden="true" /> Matches certificate
            </p>
          </Reveal>
        </div>
      </Section>

      <GoTopButton />
      <Footer />
    </LandingPage>
  );
}