import LegalSite from '../components/legal-site'
import { faqs, firmSecpSchema } from '../lib/legal-data'
import { reviewerProfiles, webPageSchema } from '../components/credit-block'

export const metadata = {
  title: { absolute: 'Right Law Associates – Family & Property Lawyers in Pakistan' },
  description: 'Family lawyers in Pakistan for divorce, Khula and custody, and property lawyers in Pakistan for title and inheritance disputes. Corporate and tax lawyers too.',
  alternates: { canonical: 'https://rightlaw.pk/' },
  openGraph: {
    title: 'Right Law Associates – Family & Property Lawyers in Pakistan',
    description: 'Family lawyers in Pakistan for divorce, Khula and custody, and property lawyers in Pakistan for title and inheritance disputes. Corporate and tax lawyers too.',
    url: 'https://rightlaw.pk/',
    siteName: 'Right Law Associates',
    type: 'website',
  },
}

export default function Page() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://rightlaw.pk/#organization',
        name: 'Right Law Associates (Pvt) Limited',
        ...firmSecpSchema,
        alternateName: 'RightLaw.pk',
        url: 'https://rightlaw.pk/',
        telephone: '+92 331 6644789',
      },
      {
        '@type': 'LegalService',
        '@id': 'https://rightlaw.pk/#legalservice',
        name: 'Right Law Associates',
        url: 'https://rightlaw.pk/',
        areaServed: 'Pakistan',
        telephone: '+92 331 6644789',
        provider: { '@id': 'https://rightlaw.pk/#organization' },
        serviceType: ['Family Law', 'Property Law', 'Corporate Law', 'Tax Law', 'Civil Law', 'Succession Law'],
      },
      webPageSchema({ url: 'https://rightlaw.pk/', name: 'Right Law Associates – Family & Property Lawyers in Pakistan', description: metadata.description, reviewer: reviewerProfiles.mohsin, updated: '2026-11-30' }),
      { '@type': 'FAQPage', '@id': 'https://rightlaw.pk/#faq', mainEntity: faqs.map(({ question, answer }) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) },
      {
        '@type': 'WebSite',
        '@id': 'https://rightlaw.pk/#website',
        name: 'RightLaw.pk',
        url: 'https://rightlaw.pk/',
        publisher: { '@id': 'https://rightlaw.pk/#organization' },
      },
    ],
  }

  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} /><LegalSite /></>
}
