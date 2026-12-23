import { articles } from './articles'

export const EMAIL = 'info@careharbourcanada.com'

export const nav = [
  ['Compass', '/compass'], ['Wellness Exchange', '/wellness-exchange'], ['Partnership Network', '/partnership-network'],
  ['About us', '/about'], ['Contact', '/contact'],
] as const

export const footer: [string, [string, string][]][] = [
  ['Explore', [['Home', '/'], ['CareHarbour Compass', '/compass'], ['Wellness Exchange', '/wellness-exchange'], ['Partnership Network', '/partnership-network'], ['About us', '/about'], ['Contact', '/contact']]],
  ['Useful links', [['Wellness Assessment', '/compass/wellness-assessment'], ['Resource Library', '/compass/resource-library'], ['Frequently asked questions', '/contact#faq'], ['Register an organization', '/partnership-network/register-organization'], ['Register as a professional', '/partnership-network/register-professional']]],
  ['Policies', [['Privacy policy', '/privacy'], ['Terms of use', '/terms'], ['Accessibility', '/accessibility'], ['Disclaimer and safety', '/safety']]],
]

/** Every published page. The build turns each one into its own HTML file. */
export const pages: { path: string; title: string; description: string }[] = [
  { path: '/', title: 'CareHarbour Canada: Connecting People. Supporting Lives.', description: 'CareHarbour connects individuals, caregivers and care receivers with relevant information, wellness resources, professional expertise and community support.' },
  { path: '/about', title: 'About us', description: 'The vision, mission, philosophy, values and approach of CareHarbour Canada Inc.' },
  { path: '/compass', title: 'CareHarbour Compass', description: 'Find information, understand your needs and explore your support options across eight areas of support.' },
  { path: '/compass/wellness-assessment', title: 'Wellness Assessment', description: 'A 5 to 8 minute self-reflection tool that helps you see where more information or support may help. It is not a medical assessment.' },
  { path: '/compass/resource-library', title: 'Resource Library', description: 'Plain-language articles and official services for individuals, caregivers, care receivers and families.' },
  ...articles.map((a) => ({ path: `/compass/resource-library/${a.slug}`, title: a.title, description: a.intro })),
  { path: '/wellness-exchange', title: 'Wellness Exchange', description: 'Real conversations about health, caregiving, relationships, wellness and community life. Suggest a topic, ask a question or share an experience.' },
  { path: '/partnership-network', title: 'CareHarbour Partnership Network', description: 'Professionals and organizations working together to improve access to information, resources and community support.' },
  { path: '/partnership-network/register-organization', title: 'Register your organization', description: 'Tell CareHarbour about your organization and how you would like to take part in the Partnership Network.' },
  { path: '/partnership-network/register-professional', title: 'Register as a professional', description: 'Tell CareHarbour about your expertise and how you would like to take part in the Partnership Network.' },
  { path: '/contact', title: 'Contact and frequently asked questions', description: 'Send CareHarbour a question, feedback or a partnership enquiry, and read answers to common questions.' },
  { path: '/privacy', title: 'Privacy policy', description: 'What information this website collects, why, and the choices you have.' },
  { path: '/terms', title: 'Terms of use', description: 'The terms that apply when you use the CareHarbour website.' },
  { path: '/accessibility', title: 'Accessibility', description: 'How we work to make this website usable for everyone, and how to tell us about a barrier.' },
  { path: '/safety', title: 'Disclaimer and safety information', description: 'Emergency and crisis contacts, and the limits of the information on this website.' },
]
export const notFound = { path: '/404', title: 'Page not found', description: 'This page could not be found.' }

export const fullTitle = (path: string) => {
  const p = pages.find((x) => x.path === (path.replace(/\/+$/, '') || '/')) ?? notFound
  return p.path === '/' ? p.title : `${p.title} | CareHarbour Canada`
}
