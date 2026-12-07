import Image from 'next/image'
import Link from 'next/link'
import { Footer } from './legal-site'
import KarachiShortCta from './karachi-short-cta'
import { firm, firmSecpSchema } from '../lib/legal-data'
import { deathCertificatePage as page } from '../lib/death-certificate-page'
import CreditBlock, { reviewerProfiles, webPageSchema } from './credit-block'

const reviewer = reviewerProfiles.mohsin
const updated = '2026-12-04'

const url = `https://rightlaw.pk/${page.slug}/`
const lawyers = [
  { name: 'S. M. Akhtar Rizvi', designation: 'Advocate Supreme Court', image: '/images/syed-akhtar-rizvi.webp', copy: 'Senior Supreme Court advocate associated with our legal team. His senior litigation guidance is relevant where disputed civil records or connected inheritance proceedings require experienced counsel.', href: 'https://scbap.com/wp-content/uploads/2025/11/Directory-2025-26.pdf', label: 'SCBAP Directory (PDF)' },
  { name: 'Syed Mohsin Ali Shah', designation: 'Consulting Lawyer; Chairman, Qanoon Group', image: 'https://www.advocates.com.pk/Mohsin-Ali-Shah.png', copy: 'Consulting lawyer since 1985 and Chairman of Qanoon Group. Advises families on civil documentation, succession paperwork and the legal consequences of inconsistent family records, and reviewed this guide.', href: 'https://caselaw.shc.gov.pk/caselaw/view-file/MjYxNzk2Y2Ztcy1kYzgz', label: 'Sindh High Court Case-Law Record' },
]
const authorityRows = [
  ['Union Council / Union Committee', 'Local civil death registration', 'Territorial jurisdiction and entry particulars'],
  ['Municipal Or Cantonment Authority', 'Registration in the relevant administrative area', 'Applicable office and local checklist'],
  ['ICT Administration', 'Islamabad death registration process', 'Current application and collection instructions'],
  ['NADRA', 'Identity cancellation and registration infrastructure', 'Separate cancellation certificate requirements'],
]
const workRows = [
  ['New Registration', 'Death not yet entered in the civil record', 'Identity, medical/burial and informant evidence'],
  ['Verification', 'Check an existing certificate against the record', 'Certificate number and issuing office'],
  ['Correction', 'Address inconsistent official particulars', 'Original entry and reliable correction evidence'],
  ['Duplicate', 'Replace a lost or damaged issued copy', 'Existing entry and applicant authorization'],
  ['Overseas Documentation', 'Meet the receiving institution’s checklist', 'Certificate, cancellation and attestation requirements'],
]
function Table({ title, headings, rows }) {
  return <div role="region" aria-label={title} tabIndex={0} style={{overflowX:'auto',margin:'20px 0 30px'}}><table style={{width:'100%',minWidth:520,borderCollapse:'collapse'}}><caption style={{textAlign:'left',fontWeight:700,paddingBottom:12}}>{title}</caption><thead><tr>{headings.map(h=><th key={h} scope="col" style={{textAlign:'left',border:'1px solid #d9e1de',padding:12}}>{h}</th>)}</tr></thead><tbody>{rows.map(row=><tr key={row[0]}>{row.map((c,i)=>i===0?<th key={c} scope="row" style={{textAlign:'left',border:'1px solid #d9e1de',padding:12}}>{c}</th>:<td key={c} style={{border:'1px solid #d9e1de',padding:12}}>{c}</td>)}</tr>)}</tbody></table></div>
}
export default function DeathCertificateServicePage() {
  const schema = {'@context':'https://schema.org','@graph':[
    {'@type':'ImageObject','@id':`${url}#service-image`,contentUrl:'https://rightlaw.pk/images/death-certificate-document-review.webp',name:'NADRA Death Certificate Document Review',caption:'Death Certificate Document Review And Legal Assistance',description:'Death certificate registration, verification and correction assistance with Right Law Associates in Karachi.',representativeOfPage:true},
    ...lawyers.map(l=>({'@type':'ImageObject',contentUrl:l.image.startsWith('https://')?l.image:`https://rightlaw.pk${l.image}`,name:`${l.name} — ${l.designation}`,caption:`${l.name}, ${l.designation}`,description:l.copy})),
    {'@type':'LegalService','@id':`${url}#service`,name:'Death Certificate Legal And Documentation Assistance',url,serviceType:'Death certificate registration, verification, correction and duplicate assistance',areaServed:'Pakistan',provider:{'@id':'https://rightlaw.pk/#organization'}},
    {'@type':'Organization','@id':'https://rightlaw.pk/#organization',name:firm.legalName,...firmSecpSchema,url:'https://rightlaw.pk/',telephone:firm.phone},
    webPageSchema({url,name:'NADRA Death Certificate Online Check And Verification',description:page.description,reviewer,updated}),
    {'@type':['LegalService','LocalBusiness'],'@id':'https://rightlaw.pk/#head-office',name:'Right Law Associates — Head Office, Islamabad',url:'https://rightlaw.pk/contact',telephone:'+923316644789',address:{'@type':'PostalAddress',streetAddress:firm.offices.islamabad.address,addressLocality:'Islamabad',addressRegion:'Islamabad Capital Territory',addressCountry:'PK'},parentOrganization:{'@id':'https://rightlaw.pk/#organization'}},
