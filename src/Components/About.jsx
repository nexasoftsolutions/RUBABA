import { Link, useParams } from 'react-router';
import LandingPage from '../pages/LandingPage';
import { useLayoutEffect } from 'react';
import Footer from './Footer';

const pillars = [
  {
    title: 'Plant',
    image:
      'https://images.unsplash.com/photo-1592150621744-aca64f48394a?auto=format&fit=crop&w=600&q=80',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 sm:w-6 sm:h-6 stroke-[#233D32]" fill="none" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 18v-7" />
        <path d="M12 13c-3 0-5-2-5-5 3 0 5 2 5 5z" />
        <path d="M12 11c3 0 5-2 5-5-3 0-5 2-5 5z" />
        <path d="M7 18h10l-1 3H8l-1-3z" />
      </svg>
    ),
  },
  {
    title: 'Water',
    image:
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 sm:w-6 sm:h-6 stroke-[#233D32]" fill="none" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 4.5C12 4.5 7.5 9.8 7.5 13a4.5 4.5 0 0 0 9 0c0-3.2-4.5-8.5-4.5-8.5z" />
        <circle cx="12" cy="13.5" r="1.5" />
        <path d="M4.5 16.5c-1.2.7-2 1.6-2 2.5 0 1.9 4.3 3.5 9.5 3.5s9.5-1.6 9.5-3.5c0-.9-.8-1.8-2-2.5" />
      </svg>
    ),
  },
  {
    title: 'Soil',
    image:
      'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=600&q=80',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 sm:w-6 sm:h-6 stroke-[#233D32]" fill="none" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15.5 5.5l3 3" />
        <path d="M17 4l3 3-2 2-3-3 2-2z" />
        <path d="M16 8l-5.5 5.5" />
        <path d="M7.5 12.5l4 4-2.5 2.5a2.8 2.8 0 0 1-4-4l2.5-2.5z" />
        <path d="M4 20h16" />
      </svg>
    ),
  },
  {
    title: 'Biodiversity',
    image:
      'https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=600&q=80',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 sm:w-6 sm:h-6 stroke-[#233D32]" fill="none" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 6v13" />
        <path d="M12 8c-2.5-3-7-2.5-7 1.5 0 2.2 1.8 3.2 3.5 3.2-1.5.5-2.5 2-2 3.8.6 2 3.5 2.2 5.5-.5" />
        <path d="M12 8c2.5-3 7-2.5 7 1.5 0 2.2-1.8 3.2-3.5 3.2 1.5.5 2.5 2 2 3.8-.6 2-3.5 2.2-5.5-.5" />
        <path d="M10.5 4.5L12 6l1.5-1.5" />
      </svg>
    ),
  },
  {
    title: 'Livelihoods',
    image:
      'https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&w=600&q=80',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 sm:w-6 sm:h-6 stroke-[#233D32]" fill="none" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 10v8a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-8" />
        <path d="M6 10l6 4 6-4" />
        <path d="M9 10V5h6v5" />
        <path d="M12 6.5v3" />
      </svg>
    ),
  },
  {
    title: 'Clean Energy\n& Climate',
    image:
      'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=600&q=80',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 sm:w-6 sm:h-6 stroke-[#233D32]" fill="none" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="8" cy="7.5" r="2.5" />
        <path d="M8 3v1M8 11v1M3.5 7.5h1M11.5 7.5h1M4.8 4.3l.7.7M10.5 10l.7.7M11.2 4.3l-.7.7M5.5 10l-.7.7" />
        <path d="M10 13h9l1.5 6h-12L10 13z" />
        <path d="M14.5 13v6M9.3 16h10.4" />
      </svg>
    ),
  },
  {
    title: 'Monitor &\nMeasure',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 sm:w-6 sm:h-6 stroke-[#233D32]" fill="none" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="5" width="16" height="11" rx="1.5" />
        <path d="M9 19h6M12 16v3" />
        <path d="M7 12V9M9.5 12v-2M12 12V8" />
        <circle cx="15.5" cy="10.5" r="1.8" />
      </svg>
    ),
  },
];

const futureGoals = [
  'Restore more landscapes and countries',
  'Empower more communities',
  'Innovate with better technology',
  'Create a lasting climate impact',
];

const impactStats = [
  { value: '14M+', label: 'trees planted' },
  { value: '100,000+', label: 'people\ninvolved' },
  { value: '27+', label: 'states & UTs' },
  { value: '3,000+', label: 'programs\ndelivered' },
  { value: '100%', label: 'transparency\nfocus' },
];

export default function About() {
  const { slug } = useParams();
  const isApproachPage = slug === 'our-approach';
  const isMissionPage = slug === 'our-mission';
  const isOurImpact = slug === 'our-impact';

  useLayoutEffect(() => {
    if (!isApproachPage && !isMissionPage && !isOurImpact) return;

    const section = document.getElementById(
      isMissionPage ? 'mission-vision' : isOurImpact ? 'our-impact' : 'our-approach',
    );
    if (!section) return;

    const root = document.documentElement;
    const previousScrollBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    const headerHeight = document.querySelector('header')?.getBoundingClientRect().height ?? 0;
    const sectionTop =
      section.getBoundingClientRect().top + window.scrollY - headerHeight;
    window.scrollTo(0, Math.max(0, sectionTop));
    root.style.scrollBehavior = previousScrollBehavior;
  }, [isApproachPage, isMissionPage, isOurImpact]);

  if (!isApproachPage && !isMissionPage && !isOurImpact) {
    return (
      <LandingPage headerOnly>
        <section className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center font-sans">
          <h1 className="text-3xl font-bold text-[#1F3A2E]">This About page is coming soon.</h1>
          <Link to="/" className="font-semibold text-[#196E47] hover:underline">
            Return to home
          </Link>
        </section>
      </LandingPage>
    );
  }

  return (

    <LandingPage headerOnly>

    <section className="relative w-full overflow-hidden font-sans bg-linear-to-br from-[#F7F8F7] via-[#EFEFEE] to-[#E6E5E3] border-t-[3px] border-[#0E4A30]">
      <div className="relative w-full min-h-115 sm:min-h-130 md:min-h-140 lg:min-h-155 flex items-center">
        <img
          src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1600&q=85"
          alt="Young green plant sprout growing from dark soil"
          className="
            pointer-events-none select-none
            absolute inset-0 w-full h-full
            object-cover object-[72%_bottom] sm:object-[75%_bottom] lg:object-bottom-right
          "
        />

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute inset-0
            bg-linear-to-b from-[#F5F6F5]/95 via-[#F3F4F3]/80 to-transparent
            md:bg-linear-to-r md:from-[#F6F7F6] md:via-[#F3F4F3]/90 md:to-transparent
          "
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 md:px-12 lg:px-16 pt-12 pb-44 sm:pt-16 sm:pb-52 md:py-20 lg:py-24">
          <div className="max-w-xl">
            <h1 className="text-3xl min-[380px]:text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight leading-[1.13] text-[#113C2B]">
              Restoration Begins
              <br />
              with a <span className="text-[#147A4C]">Belief.</span>
            </h1>

            <p className="mt-4 sm:mt-5 text-xs sm:text-sm md:text-[15px] text-[#5C6661] leading-[1.65] max-w-md">
              We combine people, purpose, and technology to make restoration
              visible, measurable, and lasting.
            </p>

            <div className="mt-7 sm:mt-8 flex flex-col min-[420px]:flex-row items-stretch min-[420px]:items-center gap-3 sm:gap-4">
              <a
                href="#journey"
                className="inline-flex items-center justify-center rounded-full border border-[#3E6B56] bg-white/40 backdrop-blur-[2px] px-7 sm:px-8 py-2.5 sm:py-3 text-xs sm:text-[13.5px] font-semibold text-[#113C2B] transition-all duration-200 hover:bg-[#147A4C] hover:border-[#147A4C] hover:text-white focus:outline-none focus:ring-2 focus:ring-[#147A4C]/40"
              >
                Explore Our Journey
              </a>

              <a
                href="#impact"
                className="inline-flex items-center justify-center rounded-full border border-[#3E6B56] bg-white/40 backdrop-blur-[2px] px-8 sm:px-9 py-2.5 sm:py-3 text-xs sm:text-[13.5px] font-semibold text-[#113C2B] transition-all duration-200 hover:bg-[#147A4C] hover:border-[#147A4C] hover:text-white focus:outline-none focus:ring-2 focus:ring-[#147A4C]/40"
              >
                See Our Impact
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="our-approach" className="w-full bg-white py-10 sm:py-14 md:py-16 lg:py-20 px-4 sm:px-6 md:px-10 lg:px-16 font-sans overflow-hidden">
      <div className="max-w-345 mx-auto">
        <div className="flex flex-col items-center text-center md:items-end md:text-right mb-10 sm:mb-12 lg:mb-14">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.15] lg:leading-[1.12] text-[#1F3A2E]">
            Because Planting is
            <br className="hidden xs:inline sm:inline" /> Only the{' '}
            <span className="text-[#196E47]">Beginning</span>
          </h2>
          <p className="mt-3 sm:mt-4 max-w-md md:max-w-none text-xs sm:text-sm lg:text-[15px] text-[#6E7773] font-normal tracking-wide leading-relaxed">
            Restoration is a journey that connects NATURE, PEOPLE and PLANET.
          </p>
        </div>

        <div className="grid grid-cols-1 min-[380px]:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-7 gap-x-3.5 sm:gap-x-4 gap-y-6 sm:gap-y-7 pt-2">
          {pillars.map((item, idx) => (
            <div
              key={idx}
              className={`group relative flex flex-col items-center cursor-pointer ${
                /* Center the 7th orphan card cleanly on 2-col and 3-col breakpoints */
                idx === 6
                  ? 'min-[380px]:col-span-2 min-[380px]:max-w-[calc(50%-0.4375rem)] min-[380px]:w-full min-[380px]:mx-auto sm:col-span-1 sm:col-start-2 sm:max-w-none md:col-start-auto'
                  : ''
              }`}
            >
              <div className="z-20 -mb-5 sm:-mb-6 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white flex items-center justify-center shadow-[0_2px_10px_rgba(0,0,0,0.06)] transition-transform duration-300 group-hover:-translate-y-1">
                {item.icon}
              </div>

              <div className="relative w-full h-60 min-[380px]:h-62.5 sm:h-72.5 lg:h-80 xl:h-82.5 rounded-xl overflow-hidden bg-[#132629] shadow-sm">
                <img
                  src={item.image}
                  alt={item.title.replace('\n', ' ')}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-x-0 bottom-0 h-24 sm:h-28 bg-linear-to-t from-[#122629] via-[#122629]/85 to-transparent flex items-end justify-center pb-4 sm:pb-5 px-2.5 sm:px-3 text-center">
                  <span className="text-white font-semibold text-xs sm:text-sm lg:text-[15px] leading-snug whitespace-pre-line">
                    {item.title}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section
      id="mission-vision"
      className="relative w-full overflow-hidden font-sans bg-linear-to-br from-[#0B3219] via-[#13543E] to-[#1D6D58] py-14 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-10 lg:px-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#092814]/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 w-wd h-112 rounded-full bg-[#248066]/35 blur-3xl"
      />

      <div className="relative z-10 max-w-260 mx-auto flex flex-col items-center">
        <div className="text-center max-w-xl mx-auto mb-10 sm:mb-12 lg:mb-14">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-bold tracking-tight leading-[1.12] text-white">
            What Drives us
            <br />
            <span className="text-[#F5F29E]">Forward.</span>
          </h2>
          <p className="mt-3 sm:mt-4 text-xs sm:text-sm md:text-[15px] text-white/90 font-normal tracking-wide leading-relaxed">
            Every movement needs a clear direction and a deeper belief.
          </p>
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 lg:gap-7">
          <div className="rounded-2xl bg-[#0D3C27]/85 backdrop-blur-sm border border-white/10 px-6 py-8 sm:px-9 sm:py-10 lg:px-11 lg:py-11 flex flex-col items-center text-center shadow-[0_12px_32px_rgba(0,0,0,0.16)] transition-transform duration-300 hover:-translate-y-1">
            <div className="mb-3.5 sm:mb-4">
              <svg
                viewBox="0 0 40 40"
                className="w-9 h-9 sm:w-10 sm:h-10"
                fill="none"
              >
                <circle cx="21" cy="21" r="12" fill="#D4F2B4" />
                <path
                  d="M17 11.5c2.2 0 4 1.3 4.3 3.2.2 1.3-.9 2.2-1.8 2.9-1.1.8-1.4 2.1-.6 3.2.9 1.2.4 3-.9 3.7-1.4.8-3.4.1-4.3-1.3-.9-1.4-1.2-3.4-.5-5.3.7-1.9 2.1-6.4 3.8-6.4z"
                  fill="#134E34"
                />
                <path
                  d="M26.5 14.5c1.8 1.4 3.1 3.7 3.1 6.3 0 2.5-1.2 4.7-3 6.2-.8-.9-1.1-2.2-.5-3.4.6-1.2.3-2.5-.6-3.4-.9-.9-.8-2.4.1-3.4.5-.6.7-1.4.9-2.3z"
                  fill="#134E34"
                />
                <path
                  d="M14.5 16.5C10.5 16.5 8 13.5 8 9.5c4 0 6.5 2.5 6.5 7z"
                  fill="#7BC96F"
                />
                <path
                  d="M14.5 16.5c1.5-2.5 4-4 7-4-1 3.5-3.5 5-7 4z"
                  fill="#A3E07B"
                />
              </svg>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-3">
              Mission
            </h3>
            <p className="text-xs sm:text-[13.5px] md:text-sm text-white/85 leading-[1.65] max-w-sm">
              At SankalpTaru, we use technological and ecological expertise to
              fight climate change, creating a greener planet by the people, for
              the people.
            </p>
          </div>

          <div className="rounded-2xl bg-[#DCE5EB] px-6 py-8 sm:px-9 sm:py-10 lg:px-11 lg:py-11 flex flex-col items-center text-center shadow-[0_12px_32px_rgba(0,0,0,0.14)] transition-transform duration-300 hover:-translate-y-1">
            <div className="mb-3.5 sm:mb-4">
              <svg
                viewBox="0 0 40 40"
                className="w-9 h-9 sm:w-10 sm:h-10"
                fill="none"
              >
                <path
                  d="M20 7c-5.5 0-10 4.2-10 9.5 0 3.4 1.8 6.3 4.6 8 .7.4 1.2 1.1 1.4 1.9h8c.2-.8.7-1.5 1.4-1.9 2.8-1.7 4.6-4.6 4.6-8C30 11.2 25.5 7 20 7z"
                  fill="#DDF4C6"
                  stroke="#374B43"
                  strokeWidth="1.5"
                />
                <rect
                  x="16.2"
                  y="26.5"
                  width="7.6"
                  height="2.4"
                  rx="1"
                  fill="#9EB2A8"
                  stroke="#374B43"
                  strokeWidth="1.2"
                />
                <path
                  d="M17.5 30.5h5"
                  stroke="#374B43"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <path
                  d="M20 25v-6.5"
                  stroke="#2B6E44"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <path
                  d="M20 19.5c-3 0-4.8-1.8-4.8-4.5 2.8 0 4.8 1.8 4.8 4.5z"
                  fill="#5DB868"
                />
                <path
                  d="M20 18c3 0 4.8-1.8 4.8-4.5-2.8 0-4.8 1.8-4.8 4.5z"
                  fill="#7ED179"
                />
              </svg>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-[#1B332A] tracking-tight mb-3">
              Vision
            </h3>
            <p className="text-xs sm:text-[13.5px] md:text-sm text-[#43554E] leading-[1.65] max-w-sm">
              SankalpTaru envisions a sustainable future through a
              people-powered, tech-driven approach to environmental conservation.
            </p>
          </div>
        </div>

        <div className="mt-12 sm:mt-14 md:mt-16 max-w-2xl w-full mx-auto flex flex-col items-center text-center px-2">
          <svg
            viewBox="0 0 36 28"
            className="w-7 h-6 sm:w-8 sm:h-7 fill-white mb-4 sm:mb-5 opacity-95"
            aria-hidden="true"
          >
            <path d="M14.8 14.6c0 4.8-3.3 9.6-9.5 12.6l-2.3-3.6c3.4-1.7 5.4-4.2 5.9-7.1H3.4C1.5 16.5 0 15 0 13.1V4.4C0 2.5 1.5 1 3.4 1h8c1.9 0 3.4 1.5 3.4 3.4v10.2zm20.8 0c0 4.8-3.3 9.6-9.5 12.6l-2.3-3.6c3.4-1.7 5.4-4.2 5.9-7.1h-5.5c-1.9 0-3.4-1.5-3.4-3.4V4.4c0-1.9 1.5-3.4 3.4-3.4h8c1.9 0 3.4 1.5 3.4 3.4v10.2z" />
          </svg>

          <blockquote className="text-lg sm:text-xl md:text-2xl lg:text-[26px] font-semibold text-white leading-[1.38] tracking-tight">
            We never saw tree plantation as an activity.
            <br className="hidden sm:inline" /> We saw it as the beginning of a
            relationship
            <br className="hidden sm:inline" /> — between people, planet, and
            proof.”
          </blockquote>

          <div className="mt-5 sm:mt-6 flex flex-col items-center sm:items-end sm:self-end sm:pr-4">
            <cite className="not-italic text-sm sm:text-base font-semibold text-[#0B291B]">
              — Apurva Bhandari, Founder
            </cite>
            <span className="text-xs sm:text-[13px] font-medium text-[#0B291B]/85 mt-0.5">
              SankalpTaru
            </span>
          </div>
        </div>
      </div>
    </section>

    <section className="w-full overflow-hidden font-sans bg-[#F4F6F5]">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-135 lg:min-h-150">
        <div className="flex items-center justify-center lg:justify-end bg-[#F4F6F5] px-5 py-14 sm:px-10 sm:py-16 md:px-14 lg:py-20 lg:pl-16 lg:pr-14 xl:pr-20">
          <div className="w-full max-w-135">
            <h2 className="text-3xl sm:text-4xl md:text-[42px] xl:text-[46px] font-bold tracking-tight leading-[1.15] text-[#1D352B]">
              The Future We Are{' '}
              <span className="text-[#186E47]">Growing</span>
              <br />
              Together
            </h2>

            <p className="mt-4 sm:mt-5 text-xs sm:text-sm md:text-[14.5px] text-[#5B6560] leading-[1.65] max-w-md">
              We are building a world where restoration is measurable,
              communities are thriving, and nature is resilient.
            </p>

            <div className="mt-6 sm:mt-7">
              <h3 className="text-xs sm:text-[13.5px] font-bold text-[#1D352B] mb-3">
                Future Goals:
              </h3>
              <ul className="space-y-2 sm:space-y-2.5">
                {futureGoals.map((goal, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-[13.5px] md:text-sm text-[#5B6560]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#68736E] shrink-0"
                    />
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 sm:mt-9">
              <a
                href="#approach"
                className="inline-flex items-center justify-center rounded-full border border-[#2C5E46] px-7 sm:px-8 py-2.5 sm:py-3 text-xs sm:text-[13.5px] font-semibold text-[#1D4E38] transition-colors duration-200 hover:bg-[#186E47] hover:border-[#186E47] hover:text-white focus:outline-none focus:ring-2 focus:ring-[#186E47]/40"
              >
                See Our Approach
              </a>
            </div>
          </div>
        </div>

        <div className="relative flex items-center justify-center lg:justify-start bg-[#10261B] px-5 py-12 sm:px-10 sm:py-16 md:px-14 lg:py-20 lg:pl-14 lg:pr-16 xl:pl-16">
          {/* Redwood / Forest Trunk Background Image */}
          <img
            src="https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80"
            alt="Ancient forest trees"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover object-left"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-r from-black/55 via-black/35 to-black/50"
          />

          <div className="relative z-10 w-full max-w-140 divide-y divide-white/20">
            {impactStats.map((stat, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between gap-4 py-4 sm:py-5 first:pt-0 last:pb-0"
              >
                <span className="text-2xl min-[380px]:text-3xl sm:text-4xl xl:text-[38px] font-bold text-white tracking-tight drop-shadow-sm">
                  {stat.value}
                </span>
                <span className="text-xs sm:text-sm md:text-[15px] font-semibold text-white/95 text-right leading-snug whitespace-pre-line drop-shadow-sm">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
    <Footer/>
    </LandingPage>
  );
}