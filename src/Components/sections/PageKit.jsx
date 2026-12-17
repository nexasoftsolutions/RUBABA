import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { navPath } from '../../data/navMenu';
import { pkImg } from '../../data/pakistanImages';

/* ── Motion ──────────────────────────────────────────────────────── */
const EASE = [0.22, 1, 0.36, 1];
const VP = { once: true, margin: '-60px' };
const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };

export function Reveal({ as = 'div', className = '', children, ...rest }) {
  const Tag = motion[as];
  return (
    <Tag variants={fadeUp} initial="hidden" whileInView="show" viewport={VP} className={className} {...rest}>
      {children}
    </Tag>
  );
}

export function RevealGroup({ as = 'div', className = '', children }) {
  const Tag = motion[as];
  return (
    <Tag variants={stagger} initial="hidden" whileInView="show" viewport={VP} className={className}>
      {children}
    </Tag>
  );
}

export const RevealItem = ({ as = 'div', className = '', children, ...rest }) => {
  const Tag = motion[as];
  return (
    <Tag variants={fadeUp} className={className} {...rest}>
      {children}
    </Tag>
  );
};

/* ── Building blocks ─────────────────────────────────────────────── */
export function PageHero({ eyebrow, title, highlight, text, image, imageAlt, actions = [] }) {
  return (
    <section className="relative isolate flex min-h-[26rem] items-center overflow-hidden bg-[#062B20] sm:min-h-[32rem]">
      <img
        src={pkImg(image, 2000)}
        alt={imageAlt}
        className="absolute inset-0 -z-10 h-full w-full object-cover"
        style={{ animation: 'hero-bg-zoom 24s ease-in-out infinite alternate' }}
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-[#062B20]/90 via-[#0D3D25]/65 to-[#1B5E20]/20" />
      <div className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:px-12">
        <RevealGroup className="max-w-2xl text-on-primary">
          {eyebrow && (
            <RevealItem as="p" className="mb-4 inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-1.5 font-label text-xs font-bold uppercase tracking-[0.18em] backdrop-blur-sm">
              {eyebrow}
            </RevealItem>
          )}
          <RevealItem as="h1" className="font-headline text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            {title} {highlight && <span className="text-secondary">{highlight}</span>}
          </RevealItem>
          {text && (
            <RevealItem as="p" className="mt-5 max-w-xl font-body text-sm leading-relaxed text-white/85 sm:text-base">
              {text}
            </RevealItem>
          )}
          {actions.length > 0 && (
            <RevealItem className="mt-8 flex flex-wrap gap-3">
              {actions.map((action, i) => (
                <Link
                  key={action.label}
                  to={action.to}
                  className={
                    i === 0
                      ? 'inline-flex min-h-11 items-center rounded-full bg-secondary px-6 font-label text-sm font-bold text-on-secondary shadow-lg transition-transform hover:-translate-y-0.5'
                      : 'inline-flex min-h-11 items-center rounded-full border border-white/50 bg-white/10 px-6 font-label text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-primary'
                  }
                >
                  {action.label}
                </Link>
              ))}
            </RevealItem>
          )}
        </RevealGroup>
      </div>
    </section>
  );
}

/** Sticky chip bar listing every section of the group's page. */
export function SectionNav({ group, activeSlug }) {
  return (
    <nav
      data-section-nav
      aria-label={`${group.title} sections`}
      className="sticky top-16 z-20 border-b border-outline-variant bg-surface-lowest/95 backdrop-blur md:top-20"
    >
      <ul className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-3 sm:px-8 lg:px-12 [scrollbar-width:none]">
        {group.items.map((item) => {
          const active = item.slug === activeSlug;
          return (
            <li key={item.slug} className="shrink-0">
              <Link
                to={navPath(group, item)}
                aria-current={active ? 'location' : undefined}
                className={`inline-flex min-h-9 items-center rounded-full px-4 font-label text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-low text-on-surface-variant hover:bg-primary-container hover:text-primary'
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

const TONES = {
  light: 'bg-surface-lowest text-on-surface',
  soft: 'bg-surface-container-low text-on-surface',
  dark: 'bg-linear-to-br from-[#062B20] via-[#0D3D25] to-[#1B5E20] text-on-primary',
};

export function Section({ id, tone = 'light', className = '', children }) {
  return (
    <section id={id} className={`relative overflow-hidden px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24 ${TONES[tone]} ${className}`}>
      <div className="relative mx-auto max-w-7xl">{children}</div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, highlight, text, align = 'left', dark = false }) {
  const alignClass = align === 'center' ? 'mx-auto text-center items-center' : 'items-start';
  return (
    <RevealGroup className={`mb-10 flex max-w-3xl flex-col gap-3 sm:mb-12 ${alignClass}`}>
      {eyebrow && (
        <RevealItem
          as="span"
          className={`font-label text-xs font-bold uppercase tracking-[0.18em] ${dark ? 'text-secondary' : 'text-primary-hover'}`}
        >
          {eyebrow}
        </RevealItem>
      )}
      <RevealItem
        as="h2"
        className={`font-headline text-2xl font-bold leading-tight tracking-tight sm:text-4xl ${dark ? 'text-white' : 'text-primary'}`}
      >
        {title} {highlight && <span className={dark ? 'text-secondary' : 'text-secondary'}>{highlight}</span>}
      </RevealItem>
      {text && (
        <RevealItem as="p" className={`font-body text-sm leading-relaxed sm:text-base ${dark ? 'text-white/80' : 'text-on-surface-variant'}`}>
          {text}
        </RevealItem>
      )}
    </RevealGroup>
  );
}

export function ImageCard({ image, alt, title, text, tag, className = '' }) {
  return (
    <RevealItem
      as="article"
      className={`group overflow-hidden rounded-xl border border-outline-variant bg-surface-lowest shadow-sm transition-shadow hover:shadow-xl ${className}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-surface-container">
        <img
          src={pkImg(image, 800)}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {tag && (
          <span className="absolute start-3 top-3 rounded-full bg-secondary px-3 py-1 font-label text-[11px] font-bold text-on-secondary">
            {tag}
          </span>
        )}
      </div>
      <div className="flex flex-col gap-2 p-5">
        <h3 className="font-headline text-base font-bold text-primary">{title}</h3>
        {text && <p className="font-body text-sm leading-relaxed text-on-surface-variant">{text}</p>}
      </div>
    </RevealItem>
  );
}

export function IconCard({ icon: Icon, title, text, dark = false }) {
  return (
    <RevealItem
      className={`flex h-full flex-col gap-3 rounded-xl p-6 transition-transform duration-300 hover:-translate-y-1 ${
        dark
          ? 'border border-white/15 bg-white/8 backdrop-blur-sm'
          : 'border border-outline-variant bg-surface-lowest shadow-sm hover:shadow-lg'
      }`}
    >
      <span
        className={`flex h-11 w-11 items-center justify-center rounded-lg ${
          dark ? 'bg-secondary text-on-secondary' : 'bg-primary-container text-primary'
        }`}
      >
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <h3 className={`font-headline text-base font-bold ${dark ? 'text-white' : 'text-primary'}`}>{title}</h3>
      <p className={`font-body text-sm leading-relaxed ${dark ? 'text-white/75' : 'text-on-surface-variant'}`}>{text}</p>
    </RevealItem>
  );
}

export function GoTopButton() {
  return (
    <div className="flex justify-center bg-surface py-8">
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="inline-flex min-h-10 items-center gap-2 rounded-full border border-outline-variant bg-surface-lowest px-5 font-label text-xs font-semibold text-primary shadow-sm transition-colors hover:bg-primary hover:text-on-primary"
      >
        <ArrowUp className="h-4 w-4" aria-hidden="true" />
        Go to Top
      </button>
    </div>
  );
}
