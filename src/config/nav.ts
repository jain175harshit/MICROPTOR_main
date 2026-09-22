export type NavItem = { label: string; href: string; children?: NavItem[] };

export const primaryNav: NavItem[] = [
  {
    label: 'Platforms',
    href: '/platforms',
    children: [
      { label: 'HeatViper', href: '/heatviper' },
      { label: 'All platforms', href: '/platforms' },
    ],
  },
  {
    label: 'Solutions',
    href: '/solutions',
    children: [
      { label: 'Industrial inspection', href: '/solutions/industrial-inspection' },
      { label: 'Perimeter security', href: '/solutions/perimeter-security' },
      { label: 'Emergency response', href: '/solutions/emergency-response' },
    ],
  },
  { label: 'Technology', href: '/technology' },
  { label: 'Compliance', href: '/compliance' },
  { label: 'About', href: '/about' },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: 'Platforms',
    items: [
      { label: 'HeatViper', href: '/heatviper' },
      { label: 'All platforms', href: '/platforms' },
      { label: 'Technology', href: '/technology' },
    ],
  },
  {
    title: 'Solutions',
    items: [
      { label: 'Industrial inspection', href: '/solutions/industrial-inspection' },
      { label: 'Perimeter security', href: '/solutions/perimeter-security' },
      { label: 'Emergency response', href: '/solutions/emergency-response' },
    ],
  },
  {
    title: 'Company',
    items: [
      { label: 'About', href: '/about' },
      { label: 'Compliance', href: '/compliance' },
      { label: 'Insights', href: '/insights' },
      { label: 'Careers', href: '/careers' },
    ],
  },
  {
    title: 'Contact',
    items: [
      { label: 'Contact us', href: '/contact' },
      { label: 'Capability brief', href: '/capability-brief' },
      { label: 'Privacy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
    ],
  },
];
