import Image from 'next/image'
import Link from 'next/link'
import { Footer } from './legal-site'
import KarachiShortCta from './karachi-short-cta'
import { firm, firmSecpSchema } from '../lib/legal-data'
import { nikahKhawanPage as page } from '../lib/nikah-khawan-page'
import CreditBlock, { reviewerProfiles, webPageSchema } from './credit-block'

const reviewer = reviewerProfiles.kataria
const updated = '2026-12-04'

const url = `https://rightlaw.pk/${page.slug}/`
const lawyers = [
  { name: 'Shankar Lal Kataria', designation: 'Advocate High Court', image: '/images/shankar-lal-kataria.webp', copy: 'Karachi advocate for family and matrimonial matters before the Karachi family courts. Reviews age, consent and Nikah Nama questions before a ceremony is booked, and reviewed this guide.', label: 'Karachi Family Courts' },
  { name: 'Syed Mohsin Ali Shah', designation: 'Consulting Lawyer; Chairman, Qanoon Group', image: 'https://www.advocates.com.pk/Mohsin-Ali-Shah.png', copy: 'Consulting lawyer since 1985 and Chairman of Qanoon Group. Advises on family law, marriage documentation and contractual rights before a Nikah appointment.', href: 'https://caselaw.shc.gov.pk/caselaw/view-file/MjYxNzk2Y2Ztcy1kYzgz', label: 'Sindh High Court Case-Law Record' },
]
const authorityRows = [
 ['Nikah Khawan / Qazi','Conducts The Marriage Ceremony','Identity, Consent And Witness Arrangements'],
 ['Licensed Nikah Registrar','Completes Registration Functions','Licence, Jurisdiction And Record Submission'],
 ['Union Council / Relevant Office','Holds The Official Registration Record','Entry, Certified Copies And Certificate Process'],
 ['Right Law Associates Lawyers','Legal Advice And Document Coordination','Mahr, Contract Terms And Individual Legal Issues'],
]
const workRows = [
 ['Before The Appointment','Identity And Marital-Status Review','CNIC / NICOP / Passport And Prior-Marriage Evidence'],
 ['Before Signatures','Agree Contract And Witness Details','Mahr, Conditions And Accurate Form Entries'],
 ['At The Ceremony','Confirm Consent And Complete Papers','Parties, Eligible Witnesses And Officiant'],
 ['After The Ceremony','Complete Registration Follow-Up','Signed Copies, Submission And Entry Information'],
 ['For Overseas Use','Check The Receiving Authority’s List','Certification, Translation Or Attestation If Required'],
]
function Table({ title, headings, rows }) {
  return <div role="region" aria-label={title} tabIndex={0} style={{overflowX:'auto',margin:'20px 0 30px'}}><table style={{width:'100%',minWidth:520,borderCollapse:'collapse'}}><caption style={{textAlign:'left',fontWeight:700,paddingBottom:12}}>{title}</caption><thead><tr>{headings.map(h=><th key={h} scope="col" style={{textAlign:'left',border:'1px solid #d9e1de',padding:12}}>{h}</th>)}</tr></thead><tbody>{rows.map(row=><tr key={row[0]}>{row.map((c,i)=>i===0?<th key={c} scope="row" style={{textAlign:'left',border:'1px solid #d9e1de',padding:12}}>{c}</th>:<td key={c} style={{border:'1px solid #d9e1de',padding:12}}>{c}</td>)}</tr>)}</tbody></table></div>
}
export default function NikahKhawanServicePage() {
  const schema = {'@context':'https://schema.org','@graph':[
    {'@type':'ImageObject','@id':`${url}#service-image`,contentUrl:'https://rightlaw.pk/images/nikah-khawan-document-review.webp',name:'Nikah Khawan And Registration Assistance',caption:'Nikah Khawan Arrangements And Marriage Registration In Karachi',description:'Nikah Khawan service illustration showing marriage documents and wedding rings for Karachi appointments.',representativeOfPage:true},
    ...lawyers.map(l=>({'@type':'ImageObject',contentUrl:l.image.startsWith('https://')?l.image:`https://rightlaw.pk${l.image}`,name:`${l.name} — ${l.designation}`,caption:`${l.name}, ${l.designation}`,description:l.copy})),
    {'@type':'LegalService','@id':`${url}#service`,name:'Nikah Khawan And Marriage Registration Assistance',url,serviceType:'Nikah Khawan arrangements, marriage contract review and registration assistance',areaServed:'Pakistan',provider:{'@id':'https://rightlaw.pk/#organization'}},
    {'@type':'Organization','@id':'https://rightlaw.pk/#organization',name:firm.legalName,...firmSecpSchema,url:'https://rightlaw.pk/',telephone:firm.phone},
    webPageSchema({url,name:'Qazi And Nikah Khawan In Karachi',description:page.description,reviewer,updated}),
    {'@type':['LegalService','LocalBusiness'],'@id':'https://rightlaw.pk/#head-office',name:'Right Law Associates — Head Office, Islamabad',url:'https://rightlaw.pk/contact',telephone:'+923316644789',address:{'@type':'PostalAddress',streetAddress:firm.offices.islamabad.address,addressLocality:'Islamabad',addressRegion:'Islamabad Capital Territory',addressCountry:'PK'},parentOrganization:{'@id':'https://rightlaw.pk/#organization'}},
