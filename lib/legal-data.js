export const firm = {
  name: 'Right Law Associates',
  legalName: 'Right Law Associates (Pvt) Limited',
  shortName: 'RightLaw.pk',
  tagline: 'Clarity in law. Confidence in action.',
  email: 'info@rightlaw.pk',
  phone: '+92 333 1127835',
  whatsapp: '923331127835',
  dhaBranchAddress: 'Main Jami Commercial, Phase 7, DHA, Karachi',
  offices: {
    islamabad: { label: 'Head Office — Islamabad', address: 'Laraib Plaza, Karachi Company, G-9 Markaz, Islamabad' },
    karachiDha: { label: 'Karachi Branch — DHA', address: 'Main Jami Commercial, Phase 7, DHA, Karachi' },
    karachiJohar: { label: 'Karachi Branch — Gulistan-e-Jauhar', address: 'Supreme Corner, Johar Chowrangi, Block 18, Gulistan-e-Jauhar, Karachi' },
    rawalpindi: { label: 'Rawalpindi Branch', address: 'Al-Hameed Plaza, Marir Hassan Chowk, Rashid Minhas Road, Off Murree Road, Rawalpindi 46000' },
    lahore: { label: 'Lahore Branch', address: 'Al-Mairaj Arcade, Near Surayya Azeem Trust Hospital, Chauburji Chowk, Lahore' },
  },
}

// SECP registration (owner approved 2 Dec 2026): legal name and CUIN for the Organization JSON-LD.
export const firmSecpSchema = { legalName: 'Right Law Associates (Private) Limited', identifier: { '@type': 'PropertyValue', propertyID: 'SECP CUIN', value: '0190567' } }

export const practiceAreas = [
  { name: 'Family Law', slug: 'family-law', route: '/family-law/', description: 'Divorce, khula, maintenance, dower, guardianship and family court representation.', icon: 'family' },
  { name: 'Divorce & Khula', slug: 'divorce-khula', route: '/divorce-law/', description: 'Advice and representation for talaq, khula, dissolution and related family claims.', icon: 'scale' },
  { name: 'Child Custody', slug: 'child-custody', route: '/child-custody/', description: 'Custody, visitation, guardianship and child welfare proceedings before the relevant courts.', icon: 'custody' },
  { name: 'Property & Inheritance', slug: 'property-inheritance', route: '/property-law-in-pakistan/', description: 'Property disputes, inheritance, succession, partition, title review and documentation.', icon: 'building' },
  { name: 'Corporate & Tax', slug: 'corporate-tax', route: '/corporate-tax-law-services/', description: 'Company, business, compliance, taxation and commercial legal advisory.', icon: 'briefcase' },
  { name: 'Civil Law', slug: 'civil-law', route: '/civil-law/', description: 'Civil litigation, injunctions, recovery, contracts and court representation.', icon: 'gavel' },
  { name: 'Criminal Law', slug: 'criminal-law', route: '/criminal-law-in-pakistan/', description: 'Criminal defence, bail, complaints and representation in criminal proceedings.', icon: 'shield' },
  { name: 'Intellectual Property', slug: 'intellectual-property', route: '/intellectual-property-in-pakistan/', description: 'Trademark, copyright and design registration, oppositions and infringement action.', icon: 'idea' },
  { name: 'Civil Certificates', slug: 'civil-certificates', route: '/civil-certificates-in-pakistan/', description: 'Succession, guardianship, marriage and divorce certificates, and NADRA record corrections.', icon: 'file' },
]

export const cities = [
  { name: 'Karachi', phone: '+92 333 1127835', route: '/family-lawyers-in-karachi/' },
  { name: 'Lahore', phone: '+92 333 1127835', route: '/family-law-in-lahore-divorce-khula-court-marriage-online-nikah/' },
  { name: 'Islamabad', phone: '+92 333 1127835', route: '/family-lawyers-in-islamabad/' },
  { name: 'Rawalpindi', phone: '+92 333 1127835', route: '/family-lawyers-in-rawalpindi/' },
  { name: 'Faisalabad', phone: firm.phone, route: '/family-lawyers-in-faisalabad/' },
  { name: 'Hyderabad', phone: firm.phone, route: '/family-lawyers-in-hyderabad/' },
]

export const articles = [
  { category: 'Family law', title: 'Understanding The Khula Process In Pakistan', date: '12 September 2026', slug: 'understanding-khula-process', route: '/dissolution-of-marriage-in-pakistan/' },
  { category: 'Property law', title: 'Property Law, Disputes And Title Protection In Pakistan', date: '27 September 2026', slug: 'property-law-in-pakistan', route: '/property-law-in-pakistan/' },
  { category: 'Corporate law', title: 'Company Registration And Corporate Legal Services', date: '27 September 2026', slug: 'company-registration-service-karachi', route: '/company-registration-service-karachi/' },
]

export const faqs = [
  { question: 'How do I arrange an initial consultation?', answer: 'Send a WhatsApp message to +92 333 1127835 or use the consultation form. We will ask for a brief outline of your matter and direct it to the appropriate legal team.' },
  { question: 'Does Right Law Associates assist overseas Pakistanis?', answer: 'Yes. We assist overseas clients with selected family, property, succession, corporate and documentation matters in Pakistan, subject to the facts, jurisdiction and documents available.' },
  { question: 'Which court hears a khula or divorce case in Pakistan?', answer: 'The Family Court. Section 5 of the West Pakistan Family Courts Act, 1964 and its Schedule give Family Courts exclusive jurisdiction over dissolution of marriage including khula, dower, maintenance, custody and guardianship. A wife can file for dissolution or dower where she ordinarily resides under rule 6 of the Family Courts Rules, 1965.' },
  { question: 'Who reviews the legal information on this website?', answer: 'Pages are reviewed by Mohsin Ali Shah, Consulting Lawyer and Chairman of Qanoon Group, or by the city lawyer named in each page’s review block. The information is general; your own matter needs a review of your documents.' },
  { question: 'Does a talaq have to be notified to the Union Council?', answer: 'Yes. Under section 7(1) of the Muslim Family Laws Ordinance, 1961, a husband who pronounces talaq must give written notice to the Chairman of the Union Council and send a copy to the wife. The talaq takes effect ninety days after the Chairman receives the notice, unless revoked earlier, and the divorce certificate follows.' },
]

export const siteUrl = 'https://rightlaw.pk'

export function iconFor(name) {
  return name
}

export function practicePath(slug) {
  return practiceAreas.find((item) => item.slug === slug)?.route || '/contact/'
}

export function cityPath(name) {
  return cities.find((item) => item.name === name)?.route || '/contact/'
}
