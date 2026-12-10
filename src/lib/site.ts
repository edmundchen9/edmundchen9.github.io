export const site = {
  name: 'Edmund Chen',
  tagline: 'Product designer and full-stack developer',
  description:
    'Portfolio of Edmund Chen, a product designer and full-stack developer in Fairfax, VA. Case studies in UX and product design, plus photography and fashion work.',
  email: 'edmundchendesign@gmail.com',
  location: 'Fairfax, VA',
  resume: '/Edmund-Chen-Resume.pdf',
  social: {
    linkedin: 'https://www.linkedin.com/in/edmundchen9/',
    github: 'https://github.com/edmundchen9',
    instagram: 'https://www.instagram.com/styl_eddy',
    tiktok: 'https://www.tiktok.com/@styl_eddy',
  },
} as const;

export interface NavItem {
  label: string;
  href: string;
}

/** The work. Always first, always dominant. */
export const primaryNav: NavItem[] = [
  { label: 'Work', href: '/work/' },
  { label: 'About', href: '/about/' },
  { label: 'Resume', href: '/resume/' },
  { label: 'Hobby Corner', href: '/hobby-corner/' },
  { label: 'Contact', href: '/contact/' },
];

/** Creative side. Visible, but set apart so it never competes with the work. */
export const secondaryNav: NavItem[] = [
  { label: 'Photography', href: '/photography/' },
  { label: 'Fashion', href: '/fashion/' },
];
