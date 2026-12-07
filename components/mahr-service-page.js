import Image from 'next/image'
import SectionImage from './section-image'
import Link from 'next/link'
import { Footer } from './legal-site'
import KarachiShortCta from './karachi-short-cta'
import { firm, firmSecpSchema } from '../lib/legal-data'
import { mahrPage as page } from '../lib/mahr-page'

const url = `https://rightlaw.pk/${page.slug}/`
const lawyers = [
  { name: 'S. M. Akhtar Rizvi', designation: 'Advocate Supreme Court', image: '/images/syed-akhtar-rizvi.webp', copy: 'Senior Supreme Court advocate associated with our legal team. His litigation guidance is relevant to disputed marital status and connected family proceedings requiring experienced counsel.', href: 'https://scbap.com/wp-content/uploads/2025/11/Directory-2025-26.pdf', label: 'SCBAP Directory (PDF)' },
  { name: 'Syed Mohsin Ali Shah', designation: 'Consulting Lawyer; Chairman, Qanoon Group', image: 'https://www.advocates.com.pk/Mohsin-Ali-Shah.png', copy: 'Legal practice since 1985, with more than four decades of experience. Advises on family law, dower contracts and financial claims.', href: 'https://lawzana.com/lawyer/right-law-associates/karachi/m-mohsin-ali-shah-26902', label: 'Professional Profile' },
]
const authorityRows = [
 ['Prompt Payment','Payable Under The Agreed Immediate Terms','Amount, Due Terms And Actual Receipts'],
 ['Deferred Payment','Payment Tied To The Agreed Later Terms','Specified Event Or Date And Outstanding Balance'],
 ['Unspecified Payment Mode','Section 10 Treats Dower As Payable On Demand','Complete Nikah Nama And Any Separate Agreement'],
 ['Partly Paid Dower','Distinguish Received Amount From The Balance','Genuine Payment Evidence And Contract Wording'],
]
const workRows = [
 ['Cash Claim','Identify The Agreed Amount','Contract, Currency And Payment Records'],
 ['Gold Claim','Identify The Promised Quantity','Description, Weight And Delivery Evidence'],
 ['Property Promise','Review Title And The Obligation','Property Records And The Promisor’s Authority'],
 ['Estate Claim','Assess An Outstanding Debt','Death Record, Agreement And Estate Information'],
]
function Table({ title, headings, rows }) {
  return <div role="region" aria-label={title} tabIndex={0} style={{overflowX:'auto',margin:'20px 0 30px'}}><table style={{width:'100%',minWidth:520,borderCollapse:'collapse'}}><caption style={{textAlign:'left',fontWeight:700,paddingBottom:12}}>{title}</caption><thead><tr>{headings.map(h=><th key={h} scope="col" style={{textAlign:'left',border:'1px solid #d9e1de',padding:12}}>{h}</th>)}</tr></thead><tbody>{rows.map(row=><tr key={row[0]}>{row.map((c,i)=>i===0?<th key={c} scope="row" style={{textAlign:'left',border:'1px solid #d9e1de',padding:12}}>{c}</th>:<td key={c} style={{border:'1px solid #d9e1de',padding:12}}>{c}</td>)}</tr>)}</tbody></table></div>
}
export default function MahrServicePage() {
  const schema = {'@context':'https://schema.org','@graph':[
    {'@type':'ImageObject','@id':`${url}#service-image`,contentUrl:'https://rightlaw.pk/images/mahr-document-review.webp',name:'Mahr Contract Review And Dower Advice',caption:'Mahr Contract Review, Payment And Dower Recovery Advice',description:'Mahr legal advice illustration showing a dower contract folder and gold bracelet for payment and recovery review.',representativeOfPage:true},
    ...lawyers.map(l=>({'@type':'ImageObject',contentUrl:l.image.startsWith('https://')?l.image:`https://rightlaw.pk${l.image}`,name:`${l.name} — ${l.designation}`,caption:`${l.name}, ${l.designation}`,description:l.copy})),
    {'@type':'LegalService','@id':`${url}#service`,name:'Mahr Contract Review And Dower Recovery Advice',url,serviceType:'Mahr contract review, payment advice, dower recovery and settlement assistance',areaServed:'Pakistan',provider:{'@id':'https://rightlaw.pk/#organization'}},
    {'@type':'Organization','@id':'https://rightlaw.pk/#organization',name:firm.legalName,...firmSecpSchema,url:'https://rightlaw.pk/',telephone:firm.phone},
    {'@type':['LegalService','LocalBusiness'],'@id':'https://rightlaw.pk/#head-office',name:'Right Law Associates — Head Office, Islamabad',url:'https://rightlaw.pk/contact',telephone:'+923316644789',address:{'@type':'PostalAddress',streetAddress:firm.offices.islamabad.address,addressLocality:'Islamabad',addressRegion:'Islamabad Capital Territory',addressCountry:'PK'},parentOrganization:{'@id':'https://rightlaw.pk/#organization'}},
