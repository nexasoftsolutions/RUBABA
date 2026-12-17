// Menu groups for the NEW section pages. Each item opens `/${base}/${slug}`,
// and that page scrolls to the section whose id equals the slug.
// The original About / Engage pages keep their own routes and are not listed here.

export const ABOUT_MORE_GROUP = {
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

export const TECHNOLOGY_GROUP = {
  title: 'Technology & Research',
  base: 'technology',
  items: [
    { label: 'Our Technology', slug: 'our-technology' },
    { label: 'Tools & Platforms', slug: 'tools-platforms' },
    { label: 'MRV Framework', slug: 'mrv-framework' },
    { label: 'R&D and Training Hubs', slug: 'training-hubs' },
    { label: 'Research, Publications & Conferences', slug: 'research' },
  ],
};

export const ENGAGE_MORE_GROUP = {
  title: 'Engage',
  base: 'engage',
  items: [
    { label: 'Ways to Engage', slug: 'ways-to-engage' },
    { label: 'Blog', slug: 'blog' },
    { label: 'Careers', slug: 'careers' },
    { label: 'Start Here', slug: 'start-here' },
  ],
};

export const navPath = (group, item) => `/${group.base}/${item.slug}`;

const routePaths = (group) => group.items.map((item) => navPath(group, item));

export const ABOUT_MORE_PATHS = routePaths(ABOUT_MORE_GROUP);
export const ENGAGE_MORE_PATHS = routePaths(ENGAGE_MORE_GROUP);
