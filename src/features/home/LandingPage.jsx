import { Trees, User, Sun, BadgeCheck, MapPin, Sprout, Award, Plus, Minus, ArrowRight, ArrowLeft, Menu, X } from 'lucide-react';
import { usePublicDonatedTreeCount } from '@/hooks/usePublicDonatedTreeCount';
import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { TECHNOLOGY_GROUP } from '@/features/info/Technology';
import { SOLUTIONS_GROUP } from '@/features/info/Solutions';
import { supabase  } from '@/lib/supabaseClient';
import { Link, useLocation } from 'react-router';
import { useRouteId } from '@/hooks/useRouteId';
import PageSeo from '@/components/PageSeo';
import { navPath } from '@/data/navMenu';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';

const fadeUp   = { hidden: { opacity: 0, y: 36 },  show: { opacity: 1, y: 0,  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } } };
const fadeIn   = { hidden: { opacity: 0 },           show: { opacity: 1,       transition: { duration: 0.5,  ease: 'easeOut' } } };
const slideL   = { hidden: { opacity: 0, x: -44 },  show: { opacity: 1, x: 0,  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } } };
const slideR   = { hidden: { opacity: 0, x: 44 },   show: { opacity: 1, x: 0,  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } } };
const scaleIn  = { hidden: { opacity: 0, scale: 0.88 }, show: { opacity: 1, scale: 1, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } } };
const stagger  = { hidden: {}, show: { transition: { staggerChildren: 0.11 } } };
const staggerSlow = { hidden: {}, show: { transition: { staggerChildren: 0.16 } } };
const VP = { once: true, margin: '-72px' };

const ABOUT_MENU_ITEMS = [
  { label: 'Our Approach', slug: 'our-approach' },
  { label: 'Mission & Vision', slug: 'our-mission' },
  { label: 'Our Journey', slug: 'our-journey' },
  { label: 'Our Impact', slug: 'our-impact' },
  { label: 'Our Team', slug: 'our-team' },
  { label: 'Awards & Recognitions', slug: 'awards' },
  { label: 'Media Spotlight', slug: 'media' },
  { label: 'Gallery', slug: 'gallery' },
];

const ENGAGE_MENU_ITEMS = [
  { label: 'Corporate Partnerships', path: '/engage/contact-us' },
  { label: 'Ways to Engage', path: '/engage/ways-to-engage' },
  { label: 'Start a Campaign', path: '/engage/start-campaign' },
  { label: 'Testimonials', path: '/engage/testimonials' },
  { label: 'Contact Us', path: '/engage/contact-us' },
  { label: 'Blog', path: '/engage/blog' },
  { label: 'Careers', path: '/engage/careers' },
  { label: 'Start Here', path: '/engage/start-here' },
];

const NEW_MENU_GROUPS = [SOLUTIONS_GROUP, TECHNOLOGY_GROUP];

function NewMenuGroups({ variant, onNavigate }) {
  const mobile = variant === 'mobile';
  return NEW_MENU_GROUPS.map((group) => (
    <nav
      key={group.base}
      aria-label={group.title}
      className={mobile ? 'flex flex-col gap-1 border-t border-outline-variant pt-4' : 'flex flex-col gap-1'}
    >
      <h2 className={mobile ? 'px-4 pb-1 font-headline text-lg font-bold text-primary' : 'pb-2 font-headline text-lg font-bold text-primary'}>
        {group.title}
      </h2>
      {group.items.map((item) => (
        <Link
          key={item.slug}
          to={navPath(group, item)}
          onClick={onNavigate}
          className={
            mobile
              ? 'rounded-xl px-4 py-2.5 font-label text-sm font-medium text-on-surface hover:bg-primary-container hover:text-primary'
              : 'py-2 font-label text-sm font-medium text-on-surface-variant transition-colors hover:text-primary'
          }
        >
          {item.label}
        </Link>
      ))}
    </nav>
  ));
}

const TRANSLATIONS = {
  en: {
    brandName: 'RUBABA',
    myTreesLink: 'My Trees',
    loginLink: 'Log In',
    seasonBadge: 'Monsoon Drive 2026',
    heroTitle: 'Plant a Tree, Grow Our Future',
    heroSubtitle:
      'Pledge a native sapling in your Union Council in under two minutes and receive a verified digital certificate to share on WhatsApp.',
    giftTitleLineOne: 'A Tree is a Gift to an',
    giftTitleLineTwo: 'Ecosystem.',
    giftSubtitle:
      'Shelter for birds. Food for pollinators. Shade for the life beneath it.',
    giftEmphasis: 'Extend this gift in someone’s name.',
    giftCta: 'Gift a Tree',
    survivalTitleLineOne: 'Globally, 40% of',
    survivalTitleLineTwo: 'Saplings Don’t Survive',
    survivalTitleLineThree: 'Next Year.',
    survivalSubtitle: 'We make sure yours does.',
    survivalCtaLineOne: 'Plant a Tree Online.',
    survivalCtaLineTwo: 'Stay Connected to its Journey.',
    volunteerTitleLineOne: 'Join Hands for',
    volunteerTitleLineTwo: 'Greener Tomorrow',
    volunteerBannerCta: 'Become a Volunteer',
    footerCtaTitle: 'Start with One Tree',
    footerCtaButton: 'Plant Now',
    footerCtaCaption: 'SMALL STEP FOR YOU... BIG CHANGE FOR OUR PLANET!',
    goToTop: 'Go to Top',
    donateCta: 'Donate a Tree',
    volunteerCta: 'Volunteer',
    treesForAreaCta: 'Trees for My Area',
    howCta: 'How It Works',
    counterBadge: 'Live Impact Counter',
    treesPlantedLabel: 'Trees Planted',
    leaderBadge: 'Leadership Message',
    leaderName: 'Tariq Mehmood',
    leaderRole: 'Campaign Convenor, Sabz Civic',
    leaderQuote:
      '"Every sapling pledged on this platform is planted by our local Union Council teams. Join your neighbours today and help bring shade and cleaner air back to our streets."',
    howTitle: 'How It Works',
    howSubtitle: 'Three simple steps from pledge to verified plantation.',
    step1Title: '1. Choose Your Area',
    step1Desc: 'Select your Tehsil and Union Council so saplings reach your neighbourhood.',
    step2Title: '2. Pick a Tree',
    step2Desc: 'Choose free native shade trees or sponsor fruit-bearing saplings.',
    step3Title: '3. Get Your Certificate',
    step3Desc: 'Download your personalized certificate and share it on WhatsApp.',
    faqHeading: 'Frequently Asked Questions',
    faqSubtitle: 'Everything you need to know about tree pledges and local tracking.',
    faqs: [
      {
        q: 'Are trees free or paid?',
        a: 'Native shade saplings like Neem and Shisham are free to pledge through our civic sponsor pool, while fruit-bearing trees like Grafted Mango carry a small PKR 250 nursery contribution.',
      },
      {
        q: 'How is plantation tracked in my area?',
        a: 'Every confirmed order receives a unique Order ID (e.g. TREE-2026-00451) grouped by Union Council so our local planting partner assigns saplings directly to your selected neighbourhood.',
      },
      {
        q: "Can I plant a tree in someone's name?",
        a: "Yes. During the pledge step you can enter a loved one's name and occasion, and their name will appear on your downloadable digital certificate.",
      },
      {
        q: 'When do I receive my digital certificate?',
        a: 'Immediately on the thank-you screen after confirming your tree, with one-tap download and WhatsApp sharing plus an email copy.',
      },
      {
        q: 'Can I choose which tree species is planted?',
        a: 'You choose from the trees offered for your Union Council. We only list species that suit the local soil and climate and that the nearby nursery has in stock, so your sapling has the best chance of surviving.',
      },
      {
        q: 'How soon after my pledge is the tree planted?',
        a: 'Saplings are planted in the next suitable planting window, mainly the monsoon (July–August) and spring (February–March) seasons. Planting outside these windows puts young trees at risk, so we wait for the right weather.',
      },
      {
        q: 'What happens if my sapling dies?',
        a: 'Local caretakers water and protect saplings through their first two summers. If a sapling still does not survive, it is replaced free of charge in the next planting season.',
      },
      {
        q: 'My payment was deducted but I got no confirmation. What should I do?',
        a: 'First check My Trees on your dashboard, as confirmation can take a few minutes. If the payment failed, your bank normally reverses it within a few working days. If it still does not appear, email us with your order ID and payment reference and we will sort it out.',
      },
    ],
    footerTagline: 'Verified civic plantation across local Union Councils.',
    footerDonate: 'Donate a Tree',
    footerLogin: 'Log In',
    footerCopy:
      '© 2026 RUBABA • Verified by Local Union Council Nurseries',
  },
  ur: {
    brandName: 'RUBABA',
    myTreesLink: 'میرے درخت',
    loginLink: 'لاگ ان',
    seasonBadge: 'مون سون مہم 2026',
    heroTitle: 'درخت لگائیں، مستقبل سنواریں',
    heroSubtitle:
      'دو منٹ سے کم وقت میں اپنی یونین کونسل میں مقامی پودا بک کریں اور واٹس ایپ پر شیئر کرنے کے لیے تصدیق شدہ ڈیجیٹل سرٹیفکیٹ حاصل کریں۔',
    giftTitleLineOne: 'ایک درخت ماحولیاتی نظام کے لیے',
    giftTitleLineTwo: 'تحفہ ہے۔',
    giftSubtitle:
      'پرندوں کے لیے پناہ۔ جرگ افشانی کرنے والوں کے لیے خوراک۔ اس کے نیچے زندگی کے لیے سایہ۔',
    giftEmphasis: 'یہ تحفہ کسی کے نام سے آگے بڑھائیں۔',
    giftCta: 'درخت تحفے میں دیں',
    survivalTitleLineOne: 'دنیا بھر میں 40 فیصد',
    survivalTitleLineTwo: 'پودے اگلے سال تک',
    survivalTitleLineThree: 'زندہ نہیں رہتے۔',
    survivalSubtitle: 'ہم آپ کے پودے کی بقا یقینی بناتے ہیں۔',
    survivalCtaLineOne: 'آن لائن درخت لگائیں۔',
    survivalCtaLineTwo: 'اس کے سفر سے جڑے رہیں۔',
    volunteerTitleLineOne: 'سرسبز مستقبل کے لیے',
    volunteerTitleLineTwo: 'ہاتھ ملائیں',
    volunteerBannerCta: 'رضاکار بنیں',
    footerCtaTitle: 'ایک درخت سے آغاز کریں',
    footerCtaButton: 'ابھی درخت لگائیں',
    footerCtaCaption: 'آپ کا چھوٹا قدم... ہمارے سیارے کے لیے بڑی تبدیلی!',
    goToTop: 'اوپر جائیں',
    donateCta: 'درخت عطیہ کریں',
    treesForAreaCta: 'میرے علاقے کے لیے درخت',
    howCta: 'طریقہ کار',
    counterBadge: 'لائیو امپیکٹ کاؤنٹر',
    treesPlantedLabel: 'درخت لگائے جا چکے',
    leaderBadge: 'قیادت کا پیغام',
    leaderName: 'طارق محمود',
    volunteerCta: 'وولونٹیر',
    leaderRole: 'مہم کنوینر، سبز سِوک',
    leaderQuote:
      '”اس پلیٹ فارم پر بک کیا گیا ہر پودا ہماری مقامی یونین کونسل ٹیمیں لگاتی ہیں۔ آج ہی اپنے پڑوسیوں کے ساتھ شامل ہوں اور گلیوں میں سایہ اور صاف ہوا واپس لائیں۔“',
    howTitle: 'یہ کیسے کام کرتا ہے',
    howSubtitle: 'پودا بک کرنے سے لے کر ڈیجیٹل سرٹیفکیٹ تک تین آسان مراحل۔',
    step1Title: '1. اپنا علاقہ چنیں',
    step1Desc: 'اپنی تحصیل اور یونین کونسل منتخب کریں تاکہ پودے آپ کے علاقے میں لگیں۔',
    step2Title: '2. درخت منتخب کریں',
    step2Desc: 'مفت مقامی سایہ دار پودے یا پھل دار درختوں کا انتخاب کریں۔',
    step3Title: '3. ڈیجیٹل سرٹیفکیٹ لیں',
    step3Desc: 'اپنا تصدیق شدہ سرٹیفکیٹ ڈاؤن لوڈ کریں اور واٹس ایپ پر شیئر کریں۔',
    faqHeading: 'اکثر پوچھے گئے سوالات',
    faqSubtitle: 'درختوں کے عطیہ اور مقامی شجرکاری سے متعلق اہم معلومات۔',
    faqs: [
      {
        q: 'کیا درخت مفت ہیں یا ان کی قیمت ہے؟',
        a: 'نیم اور شیشم جیسے مقامی سایہ دار پودے مفت ہیں، جبکہ قلمی آم جیسے پھل دار پودوں کے لیے 250 روپے نرسری تعاون رکھا گیا ہے۔',
      },
      {
        q: 'میرے علاقے میں شجرکاری کی نگرانی کیسے ہوتی ہے؟',
        a: 'ہر آرڈر کو ایک منفرد آرڈر نمبر ملتا ہے اور یونین کونسل کے حساب سے مقامی ٹیم کو پودے فراہم کیے جاتے ہیں۔',
      },
      {
        q: 'کیا میں کسی عزیز کے نام پر درخت لگا سکتا ہوں؟',
        a: 'جی ہاں، تفصیلات کے مرحلے میں آپ اپنے عزیز کا نام اور موقع لکھ سکتے ہیں جو سرٹیفکیٹ پر شائع ہوگا۔',
      },
      {
        q: 'مجھے ڈیجیٹل سرٹیفکیٹ کب ملے گا؟',
        a: 'درخت کی تصدیق کے فوراً بعد شکریہ اسکرین پر، جہاں سے آپ اسے ڈاؤن لوڈ اور واٹس ایپ پر شیئر کر سکتے ہیں۔',
      },
      {
        q: 'کیا میں درخت کی قسم خود منتخب کر سکتا ہوں؟',
        a: 'آپ اپنی یونین کونسل کے لیے دستیاب درختوں میں سے انتخاب کرتے ہیں۔ ہم صرف وہی اقسام دکھاتے ہیں جو مقامی مٹی اور موسم کے مطابق ہوں اور قریبی نرسری میں موجود ہوں، تاکہ آپ کا پودا زندہ رہ سکے۔',
      },
      {
        q: 'عطیہ کے بعد درخت کتنی جلدی لگایا جاتا ہے؟',
        a: 'پودے اگلے موزوں موسم میں لگائے جاتے ہیں، خاص طور پر مون سون (جولائی تا اگست) اور بہار (فروری تا مارچ) میں۔ دوسرے موسموں میں لگانے سے ننھے پودوں کو خطرہ ہوتا ہے، اس لیے ہم مناسب موسم کا انتظار کرتے ہیں۔',
      },
      {
        q: 'اگر میرا پودا سوکھ جائے تو کیا ہوگا؟',
        a: 'مقامی نگران پہلی دو گرمیوں تک پودوں کو پانی دیتے اور ان کی حفاظت کرتے ہیں۔ اگر پھر بھی پودا نہ بچ سکے تو اگلے موسم میں اسے مفت تبدیل کر دیا جاتا ہے۔',
      },
      {
        q: 'میری رقم کٹ گئی لیکن تصدیق نہیں ملی، اب کیا کروں؟',
        a: 'پہلے اپنے ڈیش بورڈ پر "میرے درخت" دیکھیں، کیونکہ تصدیق میں چند منٹ لگ سکتے ہیں۔ اگر ادائیگی ناکام ہوئی ہو تو بینک عموماً چند کاروباری دنوں میں رقم واپس کر دیتا ہے۔ پھر بھی مسئلہ رہے تو اپنا آرڈر آئی ڈی اور ادائیگی کا حوالہ ای میل کریں، ہم مدد کریں گے۔',
      },
    ],
    footerTagline: 'مقامی یونین کونسلز میں تصدیق شدہ شجرکاری مہم۔',
    footerDonate: 'درخت عطیہ کریں',
    footerLogin: 'لاگ ان کریں',
    footerCopy:
      '© 2026 سبز سِوک شجرکاری مہم • مقامی یونین کونسل نرسریوں سے تصدیق شدہ',
  },
};

export default function HomePage({ headerOnly = false, children }) {
  const { donatedTreeCount, treeCountError } = usePublicDonatedTreeCount(!headerOnly);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [ucCount, setUcCount] = useState(0);
  const [lang, setLang] = useState('en');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileMenuTriggerRef = useRef(null);
  const mobileMenuCloseRef = useRef(null);
  const mobileNavigationRef = useRef(null);
  const id = useRouteId();
  const location = useLocation();

  useLayoutEffect(() => {
    if (headerOnly || !location.hash) return undefined;
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      const section = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (!section) return;
      const headerHeight = document.querySelector('header')?.getBoundingClientRect().height ?? 0;
      const top = section.getBoundingClientRect().top + window.scrollY - headerHeight;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    });
    return () => {
      cancelled = true;
    };
  }, [headerOnly, location.hash, location.key]);

  const t = TRANSLATIONS[lang];
  const isUrdu = lang === 'ur';

  useEffect(() => {
    const previousLang = document.documentElement.lang;
    const previousDir = document.documentElement.dir;

    document.documentElement.lang = lang;
    document.documentElement.dir = isUrdu ? 'rtl' : 'ltr';

    return () => {
      document.documentElement.lang = previousLang;
      document.documentElement.dir = previousDir;
    };
  }, [lang, isUrdu]);

  useEffect(() => {
    if (headerOnly) return undefined;

    let isMounted = true;

    async function fetchImpactStats() {
      const ucResult = await supabase
        .from('union_councils')
        .select('id', { count: 'exact', head: true })
        .eq('province', 'Punjab')
        .eq('is_active', true);

      if (!isMounted) return;

      if (ucResult.error) {
        console.error('Error fetching union councils:', ucResult.error.message);
      } else {
        setUcCount(ucResult.count || 0);
      }
    }

    void fetchImpactStats();
    return () => {
      isMounted = false;
    };
  }, [headerOnly]);

  const toggleFaq = (index) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  useEffect(() => {
    if (!isMobileMenuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    const menuTrigger = mobileMenuTriggerRef.current;
    document.body.style.overflow = 'hidden';
    const firstFocusable = Array.from(
      mobileNavigationRef.current?.querySelectorAll(
        'a[href], button:not([disabled])',
      ) || [],
    ).find((item) => item.getClientRects().length > 0);
    firstFocusable?.focus();

    const handleMenuKeydown = (event) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
        return;
      }

      if (event.key !== 'Tab') return;

      const focusableItems = Array.from(
        mobileNavigationRef.current?.querySelectorAll(
          'a[href], button:not([disabled])',
        ) || [],
      ).filter((item) => item.getClientRects().length > 0);
      if (!focusableItems.length) return;

      const firstItem = focusableItems[0];
      const lastItem = focusableItems[focusableItems.length - 1];
      if (event.shiftKey && document.activeElement === firstItem) {
        event.preventDefault();
        lastItem.focus();
      } else if (!event.shiftKey && document.activeElement === lastItem) {
        event.preventDefault();
        firstItem.focus();
      }
    };

    window.addEventListener('keydown', handleMenuKeydown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleMenuKeydown);
      if (menuTrigger?.isConnected) {
        menuTrigger.focus();
      }
    };
  }, [isMobileMenuOpen]);

  return (
    <div
      dir={isUrdu ? 'rtl' : 'ltr'}
      className={`min-h-screen flex flex-col overflow-x-clip bg-surface text-on-surface antialiased ${
        isUrdu ? 'font-urdu' : ''
      }`}
    >
      {!headerOnly && (
        <PageSeo
          description="Plant or sponsor a tree with RUBABA in Rahim Yar Khan. Choose your area, support local planting, and follow your tree’s impact."
        />
      )}
      <header className="sticky top-0 z-30 bg-linear-to-r from-[#062B20] via-[#0D3D25] to-[#1B5E20] text-on-primary shadow-md backdrop-blur-sm border-b border-white/10">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center gap-3 sm:gap-4">
          <Link
            to="/"
            className="flex min-w-0 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-on-primary rounded-md shrink-0"
          >
            <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-lg bg-[#003426] shrink-0 sm:h-12 sm:w-12 md:h-14 md:w-14">
              <img
                src="/logo.jpeg"
                alt="RUBABA logo"
                className="h-full w-full object-contain"
              />
            </span>
            <span className="font-headline text-base md:text-lg font-bold leading-none">
              {t.brandName}
            </span>
          </Link>

          <button
            ref={mobileMenuTriggerRef}
            type="button"
            onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            className="inline-flex h-10 w-10 items-center cursor-pointer justify-center rounded-lg border border-white/20 bg-white/10 text-on-primary transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-primary shrink-0"
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>

          <span className="hidden md:inline font-label text-sm md:text-base font-bold uppercase leading-tight">
            Plant or gift a tree
          </span>

          <div className="ms-auto flex items-center gap-2 sm:gap-3 shrink-0">
            <div
              role="group"
              aria-label="Language toggle"
              className="hidden md:inline-flex items-center p-1 rounded-full bg-on-primary/10 border border-on-primary/20"
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`px-2.5 sm:px-3 py-1 rounded-full font-label text-xs font-semibold transition-colors duration-150 ${
                  lang === 'en'
                    ? 'bg-on-primary text-primary'
                    : 'text-on-primary/80 hover:text-on-primary'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('ur')}
                aria-pressed={lang === 'ur'}
                className={`px-2.5 sm:px-3 py-1 rounded-full font-label text-xs font-semibold transition-colors duration-150 ${
                  lang === 'ur'
                    ? 'bg-on-primary text-primary'
                    : 'text-on-primary/80 hover:text-on-primary'
                }`}
              >
                اردو
              </button>
            </div>

            <Link
              to={`/auth/login/${id}`}
              className="hidden md:inline-flex items-center gap-1.5 px-3 sm:px-4 min-h-10 rounded-full text-on-primary hover:bg-on-primary/10 font-label text-xs sm:text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-on-primary"
            >
              <User className="w-4 h-4" aria-hidden="true" />
              <span>{t.myTreesLink}</span>
            </Link>

            <Link
              to={id ? `/track-order/${id}` : '/track-order'}
              aria-label="Track your order"
              className="inline-flex min-h-10 min-w-10 items-center justify-center gap-1.5 rounded-full px-2 sm:px-3 font-label text-xs font-semibold text-on-primary transition-colors duration-150 hover:bg-on-primary/10 focus-visible:outline-2 focus-visible:outline-on-primary"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span className="hidden md:inline">Track Order</span>
            </Link>

            <Link
              to={`/donate-tree/${id}`}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 min-h-10 rounded-full bg-on-primary text-primary hover:bg-primary-container font-label text-xs sm:text-sm font-semibold transition-colors duration-150 shadow-sm"
            >
              <Trees className="h-4 w-4" aria-hidden="true" />
              <span className="hidden md:inline">{t.donateCta}</span>
            </Link>
          </div>
        </div>
      </header>

      {isMobileMenuOpen && (
        <div className="pointer-events-none fixed inset-0 z-50">
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-label="Close navigation menu"
            className="pointer-events-auto absolute inset-0 bg-black/40 xl:top-20"
          />
          <aside
            ref={mobileNavigationRef}
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className={`pointer-events-auto absolute inset-y-0 ${
              isUrdu ? 'right-0' : 'left-0'
            } flex w-[min(88vw,22rem)] flex-col overflow-y-auto bg-surface-lowest p-5 shadow-2xl xl:inset-x-4 xl:inset-y-auto xl:top-20 xl:mx-auto xl:grid xl:w-auto xl:max-w-7xl xl:grid-cols-[minmax(220px,0.6fr)_3fr] xl:overflow-hidden xl:rounded-b-2xl xl:p-0`}
          >
            <div className="flex items-center justify-between border-b border-outline-variant pb-5 xl:hidden">
              <Link
                to="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-2.5 rounded-md"
              >
                <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-lg bg-[#003426]">
                  <img
                    src="/logo.jpeg"
                    alt=""
                    aria-hidden="true"
                    className="h-full w-full object-contain"
                  />
                </span>
                <span className="font-headline text-base font-bold text-primary">
                  {t.brandName}
                </span>
              </Link>
              <button
                ref={mobileMenuCloseRef}
                type="button"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-primary"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="hidden xl:flex flex-col justify-between gap-8 bg-primary p-8 text-on-primary">
              <div className="flex flex-col gap-3">
                <span className="font-label text-xs font-bold uppercase tracking-[0.18em] text-on-primary/70">
                  RUBABA
                </span>
                <h2 className="font-headline text-2xl font-bold leading-tight">
                  Grow a greener local community.
                </h2>
                <p className="font-body text-sm leading-relaxed text-on-primary/80">
                  Choose a tree, support local planting, and follow your impact.
                </p>
              </div>
              <div className="flex flex-col items-start gap-3">
                <Link
                  to={`/donate-tree/${id}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-on-primary px-5 font-label text-sm font-semibold text-primary transition-colors hover:bg-primary-container"
                >
                  <Trees className="h-4 w-4" aria-hidden="true" />
                  {t.donateCta}
                </Link>
                <Link
                  to="/volunteer"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-2 py-2 font-label text-sm font-semibold text-on-primary hover:underline"
                >
                  {t.volunteerCta}
                </Link>
                <Link
                  to={id ? `/track-order/${id}` : '/track-order'}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="inline-flex min-h-10 items-center gap-2 rounded-full px-2 font-label text-sm font-semibold text-on-primary transition-colors hover:bg-on-primary/10"
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  Track Order
                </Link>
              </div>
            </div>

            <div className="flex flex-col gap-5 py-5 xl:hidden">
              <nav aria-label="About RUBABA" className="flex flex-col gap-1">
                <h2 className="px-4 pb-1 font-headline text-lg font-bold text-primary">
                  About
                </h2>
                {ABOUT_MENU_ITEMS.map((item) => {
                  const className =
                    'rounded-xl px-4 py-2.5 font-label text-sm font-medium text-on-surface hover:bg-primary-container hover:text-primary';
                  if (item.slug) {
                    return (
                      <Link
                        key={item.label}
                        to={`/about/${item.slug}`}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={className}
                      >
                        {item.label}
                      </Link>
                    );
                  }
                  if (item.href) {
                    return (
                      <Link
                        key={item.label}
                        to={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={className}
                      >
                        {item.label}
                      </Link>
                    );
                  }
                  return (
                    <span
                      key={item.label}
                      title="Details coming soon"
                      className="flex items-center justify-between gap-3 rounded-xl px-4 py-2.5 font-label text-sm font-medium text-on-surface-variant"
                    >
                      {item.label}
                      <span className="shrink-0 text-[10px] font-medium text-outline">
                        Coming soon
                      </span>
                    </span>
                  );
                })}
              </nav>
              <NewMenuGroups variant="mobile" onNavigate={() => setIsMobileMenuOpen(false)} />
              <nav aria-label="Engage with RUBABA" className="flex flex-col gap-1 border-t border-outline-variant pt-4">
                <h2 className="px-4 pb-1 font-headline text-lg font-bold text-primary">
                  Engage
                </h2>
                {ENGAGE_MENU_ITEMS.map((item) => {
                  const className =
                    'rounded-xl px-4 py-2.5 font-label text-sm font-medium text-on-surface hover:bg-primary-container hover:text-primary';
                  if (item.path) {
                    return (
                      <Link
                        key={item.label}
                        to={item.path}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={className}
                      >
                        {item.label}
                      </Link>
                    );
                  }
                  return (
                    <span
                      key={item.label}
                      title="Details coming soon"
                      className="flex items-center justify-between gap-3 rounded-xl px-4 py-2.5 font-label text-sm font-medium text-on-surface-variant"
                    >
                      {item.label}
                      <span className="shrink-0 text-[10px] font-medium text-outline">
                        Coming soon
                      </span>
                    </span>
                  );
                })}
              </nav>
              <div className="flex flex-col gap-1 border-t border-outline-variant pt-4">
                <Link
                  to={id ? `/track-order/${id}` : '/track-order'}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="rounded-xl px-4 py-2.5 font-label text-sm font-semibold text-primary hover:bg-primary-container"
                >
                  Track Order
                </Link>
                <Link
                  to="/#how-it-works"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="rounded-xl px-4 py-2.5 font-label text-sm font-medium text-on-surface hover:bg-primary-container hover:text-primary"
                >
                  {t.howTitle}
                </Link>
                <Link
                  to="/#faq"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="rounded-xl px-4 py-2.5 font-label text-sm font-medium text-on-surface hover:bg-primary-container hover:text-primary"
                >
                  {t.faqHeading}
                </Link>
              </div>
            </div>

            <div className="hidden flex-1 grid-cols-4 gap-8 bg-surface-lowest p-8 xl:grid">
              <nav aria-label="About RUBABA" className="flex flex-col gap-1">
                <h2 className="pb-2 font-headline text-lg font-bold text-primary">
                  About
                </h2>
                {ABOUT_MENU_ITEMS.map((item) => {
                  const className =
                    'py-2 font-label text-sm font-medium text-on-surface-variant transition-colors hover:text-primary';
                  if (item.slug) {
                    return (
                      <Link
                        key={item.label}
                        to={`/about/${item.slug}`}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={className}
                      >
                        {item.label}
                      </Link>
                    );
                  }
                  if (item.href) {
                    return (
                      <Link
                        key={item.label}
                        to={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={className}
                      >
                        {item.label}
                      </Link>
                    );
                  }
                  return (
                    <span
                      key={item.label}
                      title="Details coming soon"
                      className="flex items-center justify-between gap-3 py-2 font-label text-sm font-medium text-on-surface-variant"
                    >
                      {item.label}
                      <span className="text-[10px] font-medium text-outline">
                        Coming soon
                      </span>
                    </span>
                  );
                })}
                <Link
                  to="/#how-it-works"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="py-2 font-label text-sm font-medium text-on-surface-variant transition-colors hover:text-primary"
                >
                  {t.howTitle}
                </Link>
                <Link
                  to="/#faq"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="py-2 font-label text-sm font-medium text-on-surface-variant transition-colors hover:text-primary"
                >
                  {t.faqHeading}
                </Link>
              </nav>
              <NewMenuGroups variant="desktop" onNavigate={() => setIsMobileMenuOpen(false)} />
              <nav aria-label="Engage with RUBABA" className="flex flex-col gap-1">
                <h2 className="pb-2 font-headline text-lg font-bold text-primary">
                  Engage
                </h2>
                {ENGAGE_MENU_ITEMS.map((item) => {
                  const className =
                    'py-2 font-label text-sm font-medium text-on-surface-variant transition-colors hover:text-primary';
                  if (item.path) {
                    return (
                      <Link
                        key={item.label}
                        to={item.path}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={className}
                      >
                        {item.label}
                      </Link>
                    );
                  }
                  return (
                    <span
                      key={item.label}
                      title="Details coming soon"
                      className="flex items-center justify-between gap-3 py-2 font-label text-sm font-medium text-on-surface-variant"
                    >
                      {item.label}
                      <span className="text-[10px] font-medium text-outline">
                        Coming soon
                      </span>
                    </span>
                  );
                })}
              </nav>
            </div>

            <div className="mt-auto flex flex-col gap-4 border-t border-outline-variant pt-5 xl:hidden">
              <div
                role="group"
                aria-label="Language toggle"
                className="inline-flex w-fit items-center p-1 rounded-full bg-surface-container-low border border-outline-variant"
              >
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  aria-pressed={lang === 'en'}
                  className={`px-3 py-1.5 rounded-full font-label text-xs font-semibold transition-colors duration-150 ${
                    lang === 'en'
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLang('ur')}
                  aria-pressed={lang === 'ur'}
                  className={`px-3 py-1.5 rounded-full font-label text-xs font-semibold transition-colors duration-150 ${
                    lang === 'ur'
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  اردو
                </button>
              </div>
              <Link
                to={`/auth/login/${id}`}
                onClick={() => setIsMobileMenuOpen(false)}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary-container px-4 font-label text-sm font-semibold text-on-primary-container hover:bg-outline-variant"
              >
                <User className="h-4 w-4" aria-hidden="true" />
                <span>{t.myTreesLink}</span>
              </Link>
              <Link
                to={`/auth/login/${id}`}
                onClick={() => setIsMobileMenuOpen(false)}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-4 font-label text-sm font-semibold text-on-primary hover:bg-primary-hover"
              >
                <Trees className="h-4 w-4" aria-hidden="true" />
                <span>{t.donateCta}</span>
              </Link>
            </div>
          </aside>
        </div>
      )}

      {headerOnly ? children : (
        <>
          <section
            aria-labelledby="gift-ecosystem-title"
            className="relative isolate flex min-h-140 items-center overflow-hidden bg-[#123B27] sm:min-h-160 lg:min-h-[min(800px,calc(100vh-5rem))]"
          >
            <img
              src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=2400&q=85"
              alt=""
              aria-hidden="true"
              className="hero-bg-img absolute inset-0 h-full w-full object-cover object-[55%_40%]"
              style={{ animation: 'hero-bg-zoom 22s ease-in-out infinite alternate' }}
            />

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-r from-[#0B321D]/78 via-[#0B321D]/40 to-transparent"
            />
            <div
              aria-hidden="true"
              className="hero-shimmer-ol absolute inset-0 bg-linear-to-r from-[#1B5E20]/15 via-transparent to-transparent"
              style={{ animation: 'hero-shimmer 7s ease-in-out infinite' }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-t from-[#0B321D]/30 via-transparent to-transparent"
            />

            <div
              aria-hidden="true"
              className="hero-glow absolute right-[10%] top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-[#4ADE80]/15 blur-3xl"
              style={{ animation: 'hero-glow-pulse 5s ease-in-out infinite' }}
            />

            <div
              aria-hidden="true"
              className="hero-particle pointer-events-none absolute inset-y-0 left-[8%] w-16 -skew-x-12 bg-linear-to-b from-white/0 via-white/6 to-white/0 blur-sm"
              style={{ animation: 'light-ray 14s ease-in-out infinite', animationDelay: '4s' }}
            />
            <div
              aria-hidden="true"
              className="hero-particle pointer-events-none absolute inset-y-0 left-[8%] w-8 -skew-x-12 bg-linear-to-b from-white/0 via-white/9 to-white/0 blur-[2px]"
              style={{ animation: 'light-ray 14s ease-in-out infinite', animationDelay: '4.3s' }}
            />

            {[
              { left: '5%',  size: 20, color: '#86EFAC', delay: '0s',    dur: '9s',   anim: 'leaf-fall-a' },
              { left: '14%', size: 14, color: '#4ADE80', delay: '3.2s',  dur: '11s',  anim: 'leaf-fall-b' },
              { left: '24%', size: 18, color: '#BEF264', delay: '6.5s',  dur: '8.5s', anim: 'leaf-fall-c' },
              { left: '36%', size: 11, color: '#86EFAC', delay: '1.8s',  dur: '10s',  anim: 'leaf-fall-a' },
              { left: '48%', size: 22, color: '#4ADE80', delay: '8s',    dur: '12s',  anim: 'leaf-fall-b' },
              { left: '58%', size: 15, color: '#BEF264', delay: '4.5s',  dur: '9.5s', anim: 'leaf-fall-c' },
              { left: '68%', size: 13, color: '#86EFAC', delay: '7.2s',  dur: '10s',  anim: 'leaf-fall-a' },
              { left: '78%', size: 19, color: '#4ADE80', delay: '2.1s',  dur: '11.5s',anim: 'leaf-fall-b' },
              { left: '88%', size: 16, color: '#BEF264', delay: '5.5s',  dur: '8s',   anim: 'leaf-fall-c' },
              { left: '94%', size: 12, color: '#86EFAC', delay: '0.6s',  dur: '9.5s', anim: 'leaf-fall-a' },
              { left: '42%', size: 10, color: '#4ADE80', delay: '10s',   dur: '10s',  anim: 'leaf-fall-c' },
              { left: '20%', size: 17, color: '#BEF264', delay: '11.5s', dur: '9s',   anim: 'leaf-fall-b' },
            ].map((leaf, i) => (
              <svg
                key={i}
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="hero-particle pointer-events-none absolute top-0"
                style={{
                  left: leaf.left,
                  width: leaf.size,
                  height: leaf.size,
                  color: leaf.color,
                  opacity: 0,
                  animation: `${leaf.anim} ${leaf.dur} ease-in-out infinite`,
                  animationDelay: leaf.delay,
                  filter: 'drop-shadow(0 1px 4px rgba(0,0,0,0.25))',
                }}
                fill="currentColor"
              >
                <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-.29C6.57 20.63 8.38 15.65 15 14c-2.08 2.08-3.3 5.02-3.5 8h2c.08-2.4 1.1-5.08 3-7 2.84-2.84 2.5-6.5 2.5-6.5S19.84 5.16 17 8z"/>
              </svg>
            ))}

            <div className="relative mx-auto w-full max-w-375 px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
              <motion.div
                className="max-w-3xl text-start text-white"
                variants={stagger} initial="hidden" animate="show"
              >
                <motion.h1
                  id="gift-ecosystem-title"
                  variants={fadeUp}
                  className="text-3xl font-semibold leading-[1.1] tracking-tight text-balance sm:text-4xl md:text-5xl lg:text-[56px] xl:text-[64px]"
                >
                  <span className="block">{t.giftTitleLineOne}</span>
                  <span className="block">{t.giftTitleLineTwo}</span>
                </motion.h1>
                <motion.p variants={fadeUp} className="mt-6 max-w-2xl text-base leading-relaxed text-white/95 sm:mt-8 sm:text-lg md:text-xl">
                  {t.giftSubtitle}
                </motion.p>
                <motion.p variants={fadeUp} className="mt-2 text-base font-medium leading-relaxed text-white/90 sm:text-lg md:text-xl">
                  {t.giftEmphasis}
                </motion.p>
                <motion.div variants={fadeUp}>
                  <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} className="inline-block mt-7 sm:mt-9">
                    <Link
                      to={`/donate-tree/${id}`}
                      className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border-2 border-white bg-[#0B6A4D] px-7 text-base font-semibold text-white transition-colors hover:bg-[#09563E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:min-w-62.5 sm:text-lg"
                    >
                      <Sprout className="h-6 w-6" aria-hidden="true" />
                      <span>{t.giftCta}</span>
                    </Link>
                  </motion.div>
                </motion.div>
              </motion.div>
            </div>
          </section>

          <main
            id="top"
            className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 lg:py-14 flex flex-col gap-10 sm:gap-14 lg:gap-20"
          >
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
          <motion.div
            className="lg:col-span-6 flex flex-col justify-between gap-6 order-2 lg:order-1"
            variants={stagger} initial="hidden" whileInView="show" viewport={VP}
          >
            <motion.div variants={slideL} className="bg-surface-lowest rounded-2xl p-6 sm:p-8 lg:p-10 shadow-[0_4px_20px_rgba(0,0,0,0.05)] flex flex-col gap-5">
              <div>
                <span
                  role="status"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-xs font-semibold"
                >
                  <Sun className="w-4 h-4" aria-hidden="true" />
                  <span>{t.seasonBadge}</span>
                </span>
              </div>

              <div className="flex flex-col gap-3">
                <h1 className="font-display text-3xl sm:text-4xl xl:text-[44px] xl:leading-13 font-extrabold tracking-tight text-primary text-balance">
                  {t.heroTitle}
                </h1>
                <p className="font-body text-sm sm:text-base lg:text-lg text-on-surface-variant text-pretty max-w-prose">
                  {t.heroSubtitle}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <Link
                  to={`/auth/login/${id}`}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 min-h-12 px-7 py-3 rounded-xl bg-primary text-on-primary font-label text-base font-semibold hover:bg-primary-hover active:scale-[0.99] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary shadow-[0_4px_20px_rgba(0,0,0,0.05)]"
                >
                  <Trees className="h-5 w-5" aria-hidden="true" />
                  <span>{t.donateCta}</span>
                  {isUrdu ? (
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  )}
                </Link>

                <a
                  href="#how-it-works"
                  className="inline-flex items-center justify-center min-h-12 px-6 py-3 rounded-xl border border-outline-variant bg-surface-lowest hover:bg-surface-container-low text-primary font-label text-sm sm:text-base font-semibold transition-colors"
                >
                  {t.howCta}
                </a>
              </div>
            </motion.div>

            <article id="our-impact" className="w-full scroll-mt-24 bg-primary-container text-on-primary-container rounded-2xl p-6 sm:p-7 flex flex-col gap-4">
              <header className="flex items-center justify-between gap-2">
                <span
                  role="status"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-lowest text-primary font-label text-xs font-semibold"
                >
                  <BadgeCheck className="w-4 h-4" aria-hidden="true" />
                  <span>{t.counterBadge}</span>
                </span>
                <span className="font-label text-xs sm:text-sm font-semibold text-on-primary-container tabular-nums">
                  {ucCount} Union Councils
                </span>
              </header>

              <div className="flex items-baseline justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <p className="font-display text-3xl sm:text-4xl font-extrabold tabular-nums text-primary leading-none">
                    {donatedTreeCount === null
                      ? '—'
                      : `${donatedTreeCount.toLocaleString()}+`}
                  </p>
                  <p className="font-title text-sm sm:text-base font-semibold text-on-primary-container">
                    {t.treesPlantedLabel}
                  </p>
                  {treeCountError && (
                    <p role="status" className="font-label text-xs text-on-primary-container">
                      {treeCountError}
                    </p>
                  )}
                </div>
              </div>

            </article>
          </motion.div>

          <motion.div
            className="lg:col-span-6 order-1 lg:order-2"
            variants={slideR} initial="hidden" whileInView="show" viewport={VP}
          >
            <motion.div
              className="relative h-56 sm:h-72 lg:h-full min-h-60 w-full overflow-hidden rounded-2xl border border-white/70 bg-primary-container shadow-[0_12px_36px_rgba(10,45,25,0.16)]"
              whileHover={{ scale: 1.02, boxShadow: '0 20px 48px rgba(10,45,25,0.22)' }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                src="https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1600&q=85"
                alt="A green forest filled with mature trees"
                className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-linear-to-t from-[#082A1E]/45 via-transparent to-[#082A1E]/10" />
            </motion.div>
          </motion.div>
        </section>

        <section
          aria-labelledby="sapling-survival-title"
          className="relative left-1/2 grid w-screen -translate-x-1/2 grid-cols-1 items-stretch bg-white text-[#073827] lg:grid-cols-2"
        >
          <motion.div
            className="relative min-h-80 overflow-hidden bg-[#E8ECE9] sm:min-h-110 lg:min-h-155"
            variants={slideL} initial="hidden" whileInView="show" viewport={VP}
          >
            <img
              src="https://images.unsplash.com/photo-1592150621744-aca64f48394a?auto=format&fit=crop&w=1600&q=85"
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.04]"
            />
          </motion.div>

          <motion.div
            className="flex items-center justify-center px-6 py-12 text-center sm:px-10 sm:py-16 lg:justify-end lg:px-12 lg:py-20 lg:text-right xl:px-20"
            variants={slideR} initial="hidden" whileInView="show" viewport={VP}
          >
            <motion.div className="max-w-2xl" variants={stagger} initial="hidden" whileInView="show" viewport={VP}>
              <motion.h2
                id="sapling-survival-title"
                variants={fadeUp}
                className="text-3xl font-bold leading-[1.08] tracking-tight text-[#073827] text-balance sm:text-4xl md:text-5xl xl:text-[54px]"
              >
                <span className="block">{t.survivalTitleLineOne}</span>
                <span className="block text-[#0C7653]">{t.survivalTitleLineTwo}</span>
                <span className="block">{t.survivalTitleLineThree}</span>
              </motion.h2>

              <motion.p variants={fadeUp} className="mt-6 text-xl font-normal leading-relaxed text-[#123D2D] sm:mt-8 sm:text-2xl md:text-3xl">
                {t.survivalSubtitle}
              </motion.p>

              <motion.div variants={fadeUp} className="mt-8 flex justify-center lg:justify-end">
                <Link
                  to={`/donate-tree/${id}`}
                  className="group inline-flex min-h-14 items-center gap-4 rounded-full text-[#08734F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#08734F]"
                >
                  <span className="flex flex-col text-sm font-bold leading-tight sm:text-base">
                    <span>{t.survivalCtaLineOne}</span>
                    <span>{t.survivalCtaLineTwo}</span>
                  </span>
                  <motion.span
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#08734F] text-white"
                    whileHover={{ x: isUrdu ? -4 : 4, scale: 1.1 }}
                    transition={{ duration: 0.2 }}
                  >
                    {isUrdu ? (
                      <ArrowLeft className="h-6 w-6" aria-hidden="true" />
                    ) : (
                      <ArrowRight className="h-6 w-6" aria-hidden="true" />
                    )}
                  </motion.span>
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </section>

        <section
          aria-labelledby="how-different-title"
          className="relative left-1/2 w-screen -translate-x-1/2 bg-[#8BAE96]"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

              <motion.div
                className="flex flex-col gap-7"
                variants={slideL} initial="hidden" whileInView="show" viewport={VP}
              >
                <h2
                  id="how-different-title"
                  className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.05] tracking-tight"
                >
                  How We Are<br />Different?
                </h2>
                <div className="flex items-center gap-5">
                  <p className="text-white/90 font-medium text-base sm:text-lg leading-snug">
                    Live Impact from<br className="hidden sm:block" /> Your Neighbourhood
                  </p>
                  <motion.a
                    href="#our-impact"
                    aria-label="See our live impact"
                    className="shrink-0 w-14 h-14 rounded-full border-2 border-white/50 flex items-center justify-center text-white focus-visible:outline-2 focus-visible:outline-white"
                    whileHover={{ scale: 1.12, backgroundColor: 'rgba(255,255,255,0.2)' }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                  >
                    {isUrdu ? (
                      <ArrowLeft className="w-6 h-6" aria-hidden="true" />
                    ) : (
                      <ArrowRight className="w-6 h-6" aria-hidden="true" />
                    )}
                  </motion.a>
                </div>
              </motion.div>

              <motion.div
                className="flex flex-col"
                variants={staggerSlow} initial="hidden" whileInView="show" viewport={VP}
              >
                {[
                  {
                    Icon: BadgeCheck,
                    title: 'UC Verified',
                    subtitle: 'Transparent Planting',
                    desc: 'Every sapling is registered to your Union Council. Local nursery teams confirm and track each plantation.',
                  },
                  {
                    Icon: Award,
                    title: 'Digital Certificate',
                    subtitle: 'Instant Proof',
                    desc: 'Download your personalized plantation certificate the moment your pledge is confirmed.',
                  },
                  {
                    Icon: MapPin,
                    title: 'Community Driven',
                    subtitle: 'Local Impact',
                    desc: 'Saplings planted by neighbourhood volunteer teams, right in your Union Council streets.',
                  },
                ].map(({ Icon, title, subtitle, desc }, idx) => (
                  <motion.div
                    key={title}
                    variants={slideR}
                    whileHover={{ x: isUrdu ? -4 : 4, backgroundColor: 'rgba(255,255,255,0.05)' }}
                    transition={{ duration: 0.25 }}
                    className={`grid grid-cols-[52px_1fr] sm:grid-cols-[64px_1fr_1.1fr] gap-x-4 gap-y-1 py-7 items-start rounded-xl px-2${idx !== 0 ? ' border-t border-white/20' : ''}`}
                  >
                    <div className="row-span-2 sm:row-span-1 flex items-start pt-1">
                      <Icon
                        className="w-10 h-10 sm:w-12 sm:h-12 text-[#1B4A30]"
                        strokeWidth={1.3}
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-lg sm:text-xl leading-tight">{title}</h3>
                      <p className="text-white/75 text-sm mt-0.5 font-medium">{subtitle}</p>
                    </div>
                    <p className="col-start-2 sm:col-start-3 text-white/80 text-sm leading-relaxed">{desc}</p>
                  </motion.div>
                ))}
              </motion.div>

            </div>
          </div>
        </section>

        <section
          id="how-it-works"
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch scroll-mt-24"
        >
          <motion.article
            className="lg:col-span-5 bg-surface-lowest text-on-surface-lowest rounded-2xl p-6 sm:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.05)] flex flex-col justify-between gap-5"
            variants={slideL} initial="hidden" whileInView="show" viewport={VP}
            whileHover={{ y: -4, boxShadow: '0 20px 48px rgba(0,0,0,0.1)' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex flex-col gap-4">
              <span className="self-start px-3 py-1 rounded-full bg-primary-container text-primary font-label text-xs font-semibold">
                {t.leaderBadge}
              </span>

              <blockquote className="font-body text-sm sm:text-base lg:text-[17px] leading-relaxed text-on-surface text-pretty">
                {t.leaderQuote}
              </blockquote>
            </div>

            <footer className="flex items-center gap-3.5 pt-3 border-t border-outline-variant">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&q=80"
                alt={t.leaderName}
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-primary-container shrink-0"
              />
              <div className="flex flex-col gap-0.5">
                <h2 className="font-title text-base sm:text-lg font-bold text-on-surface">
                  {t.leaderName}
                </h2>
                <p className="font-label text-xs sm:text-sm font-medium text-primary">
                  {t.leaderRole}
                </p>
              </div>
            </footer>
          </motion.article>

          <motion.div
            className="lg:col-span-7 bg-surface-lowest rounded-2xl p-6 sm:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.05)] flex flex-col justify-between gap-6"
            variants={slideR} initial="hidden" whileInView="show" viewport={VP}
          >
            <motion.div className="flex flex-col gap-1" variants={fadeUp}>
              <h2 className="font-headline text-xl sm:text-2xl font-bold text-primary">
                {t.howTitle}
              </h2>
              <p className="font-body text-sm text-on-surface-variant">
                {t.howSubtitle}
              </p>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5"
              variants={stagger} initial="hidden" whileInView="show" viewport={VP}
            >
              {[
                { icon: <MapPin className="w-5 h-5" aria-hidden="true" />, iconBg: 'bg-primary-container text-primary', title: t.step1Title, desc: t.step1Desc },
                { icon: <Sprout className="w-5 h-5" aria-hidden="true" />, iconBg: 'bg-primary-container text-primary', title: t.step2Title, desc: t.step2Desc },
                { icon: <Award className="w-5 h-5" aria-hidden="true" />,  iconBg: 'bg-secondary-container text-on-secondary-container', title: t.step3Title, desc: t.step3Desc },
              ].map((step) => (
                <motion.div
                  key={step.title}
                  variants={fadeUp}
                  whileHover={{ y: -6, boxShadow: '0 12px_32px rgba(27,94,32,0.12)' }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="p-4 sm:p-5 rounded-xl bg-surface-container-low border border-outline-variant/60 flex sm:flex-col items-start gap-3.5 cursor-default"
                >
                  <span className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 ${step.iconBg}`}>
                    {step.icon}
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="font-title text-sm sm:text-base font-bold text-on-surface">{step.title}</h3>
                    <p className="font-body text-xs sm:text-sm text-on-surface-variant">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </section>

        <section
          aria-labelledby="volunteer-callout-title"
          className="relative left-1/2 grid w-screen -translate-x-1/2 grid-cols-1 items-stretch bg-white text-[#073827] lg:grid-cols-2"
        >
          <motion.div
            className="flex items-center px-6 py-12 sm:px-10 sm:py-16 lg:justify-start lg:px-12 lg:py-20 xl:px-20"
            variants={slideL} initial="hidden" whileInView="show" viewport={VP}
          >
            <motion.div className="mx-auto w-full max-w-162.5 text-center lg:mx-0 lg:text-start" variants={stagger} initial="hidden" whileInView="show" viewport={VP}>
              <motion.h2
                id="volunteer-callout-title"
                variants={fadeUp}
                className="text-4xl font-bold leading-[1.08] tracking-tight text-[#073827] text-balance sm:text-5xl md:text-6xl"
              >
                <span className="block">{t.volunteerTitleLineOne}</span>
                <span className="block text-[#0C7653]">{t.volunteerTitleLineTwo}</span>
              </motion.h2>
              <motion.div variants={fadeUp}>
                <Link
                  to="/volunteer"
                  className="group mt-7 inline-flex min-h-14 items-center gap-4 rounded-full text-base font-semibold text-[#08734F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#08734F] sm:mt-9 sm:text-lg"
                >
                  <span>{t.volunteerBannerCta}</span>
                  <motion.span
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#08734F] text-white"
                    whileHover={{ x: isUrdu ? -4 : 4, scale: 1.1 }}
                    transition={{ duration: 0.2 }}
                  >
                    {isUrdu ? (
                      <ArrowLeft className="h-6 w-6" aria-hidden="true" />
                    ) : (
                      <ArrowRight className="h-6 w-6" aria-hidden="true" />
                    )}
                  </motion.span>
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div
            className="relative min-h-75 overflow-hidden bg-[#F4F6F4] sm:min-h-105 lg:min-h-155"
            variants={slideR} initial="hidden" whileInView="show" viewport={VP}
          >
            <img
              src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1600&q=85"
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-[72%_bottom] transition-transform duration-700 hover:scale-[1.04]"
            />
          </motion.div>
        </section>

        <motion.section
          id="faq"
          className="w-full max-w-4xl mx-auto flex flex-col gap-5 sm:gap-6 scroll-mt-24"
          variants={stagger} initial="hidden" whileInView="show" viewport={VP}
        >
          <motion.div variants={fadeUp} className="flex flex-col gap-1 sm:text-center">
            <h2 className="font-headline text-xl sm:text-2xl lg:text-3xl font-bold text-primary">
              {t.faqHeading}
            </h2>
            <p className="font-body text-sm sm:text-base text-on-surface-variant">
              {t.faqSubtitle}
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="bg-surface-lowest rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] divide-y divide-outline-variant overflow-hidden">
            {t.faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <motion.div
                  key={index}
                  className="faq-item"
                  whileHover={{ backgroundColor: 'rgba(232,245,233,0.5)' }}
                  transition={{ duration: 0.2 }}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(index)}
                    className={`w-full px-5 sm:px-8 py-4 sm:py-5 flex items-center justify-between gap-4 transition-colors duration-150 ${
                      isUrdu ? 'text-right' : 'text-left'
                    }`}
                  >
                    <span className="font-title text-base sm:text-lg font-semibold text-on-surface">
                      {faq.q}
                    </span>
                    <motion.span
                      className="w-8 h-8 rounded-full bg-primary-container/70 text-primary flex items-center justify-center shrink-0"
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {isOpen ? (
                        <Minus className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Plus className="w-4 h-4" aria-hidden="true" />
                      )}
                    </motion.span>
                  </button>

                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="px-5 sm:px-8 pb-5 sm:pb-6"
                    >
                      <p className="font-body text-sm sm:text-base text-on-surface-variant leading-relaxed text-pretty">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </motion.div>
        </motion.section>
          </main>

          <section
            aria-labelledby="footer-plant-cta-title"
            className="relative isolate flex min-h-110 flex-col items-center justify-center overflow-hidden bg-[#062B20] px-5 py-16 text-center text-white sm:min-h-130 sm:px-8 sm:py-20 lg:min-h-160 lg:py-24"
          >
            <img
              src="https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=2200&q=85"
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[#003426]/75"
            />

            <motion.div
              className="relative z-10 flex w-full max-w-195 flex-col items-center"
              variants={stagger} initial="hidden" whileInView="show" viewport={VP}
            >
              <motion.h2
                id="footer-plant-cta-title"
                variants={scaleIn}
                className="text-4xl font-bold tracking-tight text-white text-balance sm:text-5xl md:text-6xl"
              >
                {t.footerCtaTitle}
              </motion.h2>
              <motion.div variants={fadeUp} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="mt-7 sm:mt-9 w-full max-w-175">
                <Link
                  to={`/donate-tree/${id}`}
                  className="inline-flex min-h-14 w-full items-center justify-center rounded-full border-2 border-white px-6 text-base font-semibold text-white transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-lg"
                >
                  {t.footerCtaButton}
                </Link>
              </motion.div>

              <motion.div variants={fadeIn} className="mt-8 flex w-full max-w-180 items-center justify-center gap-3 sm:gap-4">
                <span className="hidden h-px flex-1 bg-white/80 min-[440px]:block" />
                <p className="text-[10px] font-semibold tracking-wide text-white sm:text-xs md:text-sm">
                  {t.footerCtaCaption}
                </p>
                <span className="hidden h-px flex-1 bg-white/80 min-[440px]:block" />
              </motion.div>
            </motion.div>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="absolute bottom-5 left-1/2 z-10 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/40 bg-white/20 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <svg
                viewBox="0 0 16 16"
                className="h-3.5 w-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M8 12.5V3.5" />
                <path d="M4.5 7L8 3.5L11.5 7" />
              </svg>
              {t.goToTop}
            </button>
          </section>

          <Footer />
        </>
      )}
    </div>
  );
}