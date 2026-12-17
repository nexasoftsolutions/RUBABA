import { useLayoutEffect, useState } from 'react';
import LandingPage from '../pages/LandingPage';
import { useParams } from 'react-router';
import Footer from './Footer';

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

function RaisedHandIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-6 h-6 stroke-[#0A2E22]"
      fill="none"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Palm & Fingers */}
      <path d="M18 11V6a1.5 1.5 0 0 0-3 0v4" />
      <path d="M15 10V4.5a1.5 1.5 0 0 0-3 0V10" />
      <path d="M12 10.5V5.5a1.5 1.5 0 0 0-3 0V12" />
      <path d="M9 12V8.5a1.5 1.5 0 0 0-3 0V14a6 6 0 0 0 6 6h2a6 6 0 0 0 6-6v-3a1.5 1.5 0 0 0-3 0" />
      {/* Subtle Inner Palm / Heart Line Detail */}
      <path d="M10.5 14.5c1-.8 2.5-.8 3.5 0" />
    </svg>
  );
}

export default function Engage() {
  const { slug } = useParams();
  const [formData, setFormData] = useState({
    fullName: '',
    city: '',
    email: '',
    phone: '',
    organisation: '',
    reason: 'I have a general enquiry',
    message: '',
    isRobotChecked: false,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.isRobotChecked) {
      alert('Please verify that you are not a robot.');
      return;
    }
    console.log('Submitted Contact Form:', formData);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useLayoutEffect(() => {
    if (slug !== 'contact-us' && slug !== 'start-campaign' && slug !== 'testimonials') return;

    const section = document.getElementById(
      slug === 'start-campaign' ? 'start-campaign' : slug === 'testimonials' ? 'testimonials' : 'contact-us'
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
  }, [slug]);

  return (
    <LandingPage headerOnly>

    <section className="relative w-full overflow-hidden font-sans bg-[#141D14]">
      <div className="relative w-full min-h-120 sm:min-h-135 md:min-h-145 lg:min-h-155 flex items-center">
        <img
          src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1600&q=85"
          alt="Hands cradling dark soil with a growing green sapling"
          className="
            pointer-events-none select-none
            absolute inset-0 w-full h-full
            object-cover object-center
          "
        />

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute inset-0
            bg-linear-to-t from-black/80 via-black/60 to-black/45
            md:bg-linear-to-r md:from-black/75 md:via-black/45 md:to-black/25
          "
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 md:px-12 lg:px-16 py-14 sm:py-16 md:py-20 lg:py-24">
          <div className="max-w-lg">
            <h1 className="text-3xl min-[380px]:text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.13] text-white drop-shadow-xs">
              Don’t just
              <br />
              Watch Change.
              <br />
              <span className="text-[#96D13B]">Grow it.</span>
            </h1>

            <p className="mt-4 sm:mt-5 text-xs sm:text-sm md:text-[15px] text-white/90 leading-[1.65] max-w-md font-normal drop-shadow-xs">
              Change begins when someone chooses to care. Together, we can turn
              small actions into lasting impact for people and the planet.
            </p>

            <div className="mt-7 sm:mt-8 flex flex-col min-[430px]:flex-row items-stretch min-[430px]:items-center gap-3 sm:gap-4">
              <a
                href="#start-action"
                className="inline-flex items-center justify-center rounded-full border border-white/60 bg-black/25 backdrop-blur-xs px-6 sm:px-7 py-2.5 sm:py-3 text-xs sm:text-[13.5px] font-semibold text-white transition-all duration-200 hover:bg-[#96D13B] hover:border-[#96D13B] hover:text-[#11240C] focus:outline-none focus:ring-2 focus:ring-[#96D13B]/60"
              >
                Start Your Green Action
              </a>

              <a
                href="#engage"
                className="inline-flex items-center justify-center rounded-full border border-white/60 bg-black/25 backdrop-blur-xs px-6 sm:px-7 py-2.5 sm:py-3 text-xs sm:text-[13.5px] font-semibold text-white transition-all duration-200 hover:bg-white hover:border-white hover:text-[#141D14] focus:outline-none focus:ring-2 focus:ring-white/60"
              >
                Explore Ways to Engage
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="contact-us" className="w-full min-h-screen bg-[#0D663E] text-white font-sans py-12 sm:py-16 md:py-20 lg:py-24 px-5 sm:px-8 md:px-12 lg:px-16">
      <div className="max-w-395 mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-12 items-start">
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.1] text-white">
              Get in Touch
            </h1>
            <p className="mt-4 sm:mt-5 text-sm sm:text-base lg:text-[17px] text-white/95 leading-[1.6] max-w-md font-normal">
              Have a question or an idea? Let’s talk about how we can grow a
              greener planet together.
            </p>
          </div>

          <hr className="my-8 sm:my-10 lg:my-11 border-t border-white/25 max-w-md" />

          <div className="space-y-7 sm:space-y-8">
            <div className="flex items-start gap-3.5 sm:gap-4">
              <div className="mt-0.5 shrink-0 text-white/90">
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <div>
                <p className="text-xs sm:text-[13px] font-semibold text-white tracking-wide">
                  Tree Helpline
                </p>
                <a
                  href="tel:+923004829104"
                  className="block mt-1 text-2xl sm:text-[28px] lg:text-[31px] font-medium tracking-tight text-white hover:text-white/85 transition-colors"
                >
                  +92 300 4829104
                </a>
                <p className="mt-1 text-xs sm:text-[13px] text-white/85">
                  09.00 AM to 6.00 PM PKT (Monday to Saturday)
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 sm:gap-4">
              <div className="mt-1 shrink-0 text-white/90">
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </div>
              <div>
                <p className="text-xs sm:text-[13px] font-semibold text-white tracking-wide">
                  Email Us
                </p>
                <a
                  href="mailto:wishy@sankalptaru.org"
                  className="block mt-1 text-lg sm:text-xl lg:text-[22px] font-normal text-white hover:underline underline-offset-4"
                >
                  wishy@sankalptaru.org
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 w-full">
          <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div>
                <label
                  htmlFor="fullName"
                  className="block text-[11px] sm:text-xs font-bold uppercase tracking-wider text-white mb-2"
                >
                  FULL NAME <span className="text-white">*</span>
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full h-11 sm:h-12 rounded-md bg-white px-3.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/60"
                />
              </div>

              <div>
                <label
                  htmlFor="city"
                  className="block text-[11px] sm:text-xs font-bold uppercase tracking-wider text-white mb-2"
                >
                  CITY <span className="text-white">*</span>
                </label>
                <input
                  id="city"
                  name="city"
                  type="text"
                  required
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full h-11 sm:h-12 rounded-md bg-white px-3.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/60"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div>
                <label
                  htmlFor="email"
                  className="block text-[11px] sm:text-xs font-bold uppercase tracking-wider text-white mb-2"
                >
                  EMAIL ID <span className="text-white">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full h-11 sm:h-12 rounded-md bg-white px-3.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/60"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-[11px] sm:text-xs font-bold uppercase tracking-wider text-white mb-2"
                >
                  PHONE NUMBER <span className="text-white">*</span>
                </label>
                <div className="flex w-full h-11 sm:h-12 rounded-md bg-white overflow-hidden focus-within:ring-2 focus-within:ring-white/60">
                  <div className="flex items-center gap-1.5 bg-[#EAEAEA] px-3 text-xs sm:text-sm font-medium text-gray-800 select-none shrink-0 border-r border-gray-200">
                    <svg
                      viewBox="0 0 24 16"
                      className="w-5 h-3.5 rounded-[1px] shrink-0"
                      aria-hidden="true"
                    >
                      {/* Pakistan flag */}
                      <rect width="6" height="16" fill="#FFFFFF" />
                      <rect x="6" width="18" height="16" fill="#01411C" />
                      <circle cx="15.2" cy="8.4" r="4.2" fill="#FFFFFF" />
                      <circle cx="16.4" cy="7.6" r="3.6" fill="#01411C" />
                      <polygon
                        points="18.6,4.6 19,5.8 20.2,5.8 19.2,6.5 19.6,7.7 18.6,7 17.6,7.7 18,6.5 17,5.8 18.2,5.8"
                        fill="#FFFFFF"
                      />
                    </svg>
                    <span>+92</span>
                  </div>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full h-full bg-white px-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div>
                <label
                  htmlFor="organisation"
                  className="block text-[11px] sm:text-xs font-bold uppercase tracking-wider text-white mb-2"
                >
                  ORGANISATION NAME
                </label>
                <input
                  id="organisation"
                  name="organisation"
                  type="text"
                  value={formData.organisation}
                  onChange={handleChange}
                  className="w-full h-11 sm:h-12 rounded-md bg-white px-3.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/60"
                />
              </div>

              <div>
                <label
                  htmlFor="reason"
                  className="block text-[11px] sm:text-xs font-bold uppercase tracking-wider text-white mb-2"
                >
                  REASON TO CONTACT <span className="text-white">*</span>
                </label>
                <div className="relative">
                  <select
                    id="reason"
                    name="reason"
                    required
                    value={formData.reason}
                    onChange={handleChange}
                    className="w-full h-11 sm:h-12 appearance-none rounded-md bg-white pl-3.5 pr-9 text-xs sm:text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-white/60 cursor-pointer"
                  >
                    <option value="I have a general enquiry">
                      I have a general enquiry
                    </option>
                    <option value="CSR & Corporate Partnership">
                      CSR & Corporate Partnership
                    </option>
                    <option value="Plant Trees / Individual Contribution">
                      Plant Trees / Individual Contribution
                    </option>
                    <option value="Volunteering & Events">
                      Volunteering & Events
                    </option>
                    <option value="Media & Press">Media & Press</option>
                  </select>
                  <svg
                    viewBox="0 0 20 20"
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <path
                      d="M5 7.5L10 12.5L15 7.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-[11px] sm:text-xs font-bold uppercase tracking-wider text-white mb-2"
              >
                YOUR MESSAGE
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                className="w-full rounded-md bg-white p-3.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/60 resize-y"
              />
            </div>

            <div className="pt-0.5">
              <div className="inline-flex items-center justify-between w-full max-w-75.5 h-18.5 rounded-[3px] border border-[#D3D3D3] bg-[#F9F9F9] px-3.5 shadow-sm">
                <label className="flex items-center gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={formData.isRobotChecked}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        isRobotChecked: e.target.checked,
                      }))
                    }
                    className="w-6 h-6 rounded-xs border-2 border-[#C1C1C1] bg-white accent-[#0D663E] cursor-pointer"
                  />
                  <span className="text-sm font-normal text-[#222222]">
                    I'm not a robot
                  </span>
                </label>

                <div className="flex flex-col items-center justify-center text-center leading-none">
                  <svg viewBox="0 0 32 32" className="w-7 h-7 mb-1">
                    <path
                      d="M25.5 13.5A9.5 9.5 0 0 0 8.2 9.4l2.8 2A6 6 0 0 1 22 13.5h-3l4.8 4.8 4.7-4.8h-3z"
                      fill="#1C3AA9"
                    />
                    <path
                      d="M6.5 18.5a9.5 9.5 0 0 0 17.3 4.1l-2.8-2A6 6 0 0 1 10 18.5h3L8.2 13.7 3.5 18.5h3z"
                      fill="#4285F4"
                    />
                  </svg>
                  <span className="text-[9px] font-medium text-[#555555]">
                    reCAPTCHA
                  </span>
                  <span className="text-[7px] text-[#777777] mt-0.5">
                    Privacy - Terms
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-1">
              <button
                type="submit"
                className="w-full h-12 sm:h-12.5 rounded-full bg-[#09150E] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 hover:bg-[#050C08] active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-white/50 cursor-pointer"
              >
                SUBMIT
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>

    <section id="start-campaign" className="relative w-full overflow-hidden font-sans bg-[#EDF2F1] py-12 sm:py-16 md:py-20 lg:py-24 px-5 sm:px-8 md:px-12 lg:px-16">
      <div className="max-w-315 mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-12 items-center">
        <div className="lg:col-span-6 flex flex-col items-start text-left max-w-xl">
          <h1 className="text-3xl min-[380px]:text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.12] text-[#0E3A26]">
            Make Climate
            <br />
            Action Feel
            <br />
            <span className="text-[#127247]">Shareable.</span>
          </h1>

          <p className="mt-5 sm:mt-6 text-sm sm:text-base md:text-[17px] text-[#5B6661] leading-[1.65] font-normal">
            Campaigns should feel easy to join, exciting to share and meaningful
            to complete — with visuals, community moments and visible outcomes.
          </p>

          <div className="mt-7 sm:mt-9">
            <a
              href="#start-campaign"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#32614B] bg-transparent px-7 sm:px-8 py-2.5 sm:py-3 text-xs sm:text-[14px] font-semibold text-[#114830] transition-all duration-200 hover:bg-[#127247] hover:border-[#127247] hover:text-white focus:outline-none focus:ring-2 focus:ring-[#127247]/40"
            >
              <span>Start a Campaign</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 w-full">
          <div className="relative w-full aspect-[4/3.6] sm:aspect-4/3.5 lg:aspect-[1/0.94] rounded-2xl overflow-hidden bg-[#121615] shadow-[0_14px_34px_rgba(14,58,38,0.1)]">
            <img
              src="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=1200&q=85"
              alt="Community members joining hands together in unity"
              loading="lazy"
              className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
            />
          </div>
        </div>
      </div>

      <div className="mt-10 sm:mt-12 lg:mt-6 flex justify-center">
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Go to Top"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#AEB7B4]/90 hover:bg-[#95A09C] text-white px-4 py-1.5 text-[11px] sm:text-xs font-medium shadow-sm backdrop-blur-xs transition-colors duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#127247]/40"
        >
          <svg
            viewBox="0 0 16 16"
            className="w-3.5 h-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M8 12.5V3.5" />
            <path d="M4.5 7L8 3.5L11.5 7" />
          </svg>
          <span>Go to Top</span>
        </button>
      </div>
    </section>

    <section id="testimonials" className="relative w-full min-h-screen overflow-hidden font-sans bg-linear-to-br from-[#23A482] via-[#137B67] to-[#0A2740] py-14 sm:py-16 md:py-20 lg:py-24 px-5 sm:px-8 md:px-12 lg:px-16 flex flex-col justify-between">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-28 w-120 h-120 rounded-full bg-[#2BC298]/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 inset-x-0 h-64 bg-linear-to-t from-[#091832]/85 to-transparent"
      />

      <div className="relative z-10 max-w-290 w-full mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-11 sm:mb-14 lg:mb-16">
          <h2 className="text-3xl min-[380px]:text-4xl sm:text-5xl lg:text-[52px] font-bold tracking-tight leading-[1.13] text-[#09291E]">
            Real People.
            <br />
            Real <span className="text-white">Participation.</span>
          </h2>
          <p className="mt-4 sm:mt-5 text-xs sm:text-sm md:text-[15.5px] text-white/95 font-normal leading-[1.65] max-w-xl mx-auto">
            We create meaningful avenues for people to turn their intent into
            action for a greener tomorrow. Hear from those who chose to make a
            difference with us.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7">
          {testimonials.map((item, idx) => (
            <article
              key={idx}
              className={`group flex flex-col justify-between rounded-xl border border-white/25 bg-white/8 backdrop-blur-md px-6 py-7 sm:px-7 sm:py-8 lg:px-8 lg:py-9 min-h-72.5 sm:min-h-80 lg:min-h-86.25 transition-all duration-300 hover:bg-white/13 hover:border-white/40 hover:-translate-y-1 ${
                idx === 2
                  ? 'md:col-span-2 md:max-w-[calc(50%-0.75rem)] md:w-full md:mx-auto lg:col-span-1 lg:max-w-none'
                  : ''
              }`}
            >
              <div>
                <div className="mb-6 sm:mb-7 transition-transform duration-300 group-hover:scale-105 origin-left">
                  <RaisedHandIcon />
                </div>

                <blockquote className="text-sm sm:text-[15px] lg:text-[15.5px] text-white/95 font-normal leading-[1.65]">
                  {item.quote}
                </blockquote>
              </div>

              <div className="mt-7 sm:mt-8 pt-2">
                <p className="text-xs sm:text-[13.5px] font-bold text-[#09291E]">
                  {item.name}
                </p>
                <p className="mt-1 text-[11px] sm:text-xs text-white/75 leading-snug">
                  {item.role}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="relative z-10 mt-10 sm:mt-12 lg:mt-14 flex justify-center">
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Go to Top"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/15 hover:bg-white/25 text-white px-4 py-1.5 text-[11px] sm:text-xs font-medium shadow-sm backdrop-blur-md transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-white/50"
        >
          <svg
            viewBox="0 0 16 16"
            className="w-3.5 h-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M8 12.5V3.5" />
            <path d="M4.5 7L8 3.5L11.5 7" />
          </svg>
          <span>Go to Top</span>
        </button>
      </div>
    </section>
    <Footer/>
    </LandingPage>

  );
}