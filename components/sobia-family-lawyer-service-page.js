import Image from 'next/image'
import Link from 'next/link'
import { Footer } from './legal-site'
import KarachiShortCta from './karachi-short-cta'
import { firm, firmSecpSchema } from '../lib/legal-data'
import { sobiaFamilyLawyerPage as page } from '../lib/sobia-family-lawyer-page'
import CreditBlock, { webPageSchema } from './credit-block'
const UPDATED = '2026-12-01'
const REVIEWER = { name: 'Shankar Lal Kataria', designation: 'Advocate High Court', url: 'https://advocates.sindhbarcouncil.org/verification/enrollments_list.php?q=(pre_reg_no~equals~10017)(adv_name~contains~Shankar%20Lal)&page=undefined' }

const url = `https://rightlaw.pk/${page.slug}/`
const lawyers = [
  { name: 'Sobia Mohsin', designation: 'Advocate And Director Legal', image: 'https://lawzana.com/storage/branches/9201/associates/26903/16746838381248.jpg', copy: 'Family lawyer in Karachi handling consultations concerning divorce, khula, child custody and matrimonial documentation. Also works in corporate taxation. Clients can request a consultation with Sobia Mohsin through the office.', href: 'https://lawzana.com/lawyer/right-law-associates/karachi/sobia-mohsin-26903', label: 'Professional Profile' },
  { name: 'S. M. Akhtar Rizvi', designation: 'Advocate Supreme Court', image: '/images/syed-akhtar-rizvi.webp', copy: 'Senior Supreme Court advocate associated with our legal team. His litigation guidance is relevant to disputed marital status and connected family proceedings requiring experienced counsel.', href: 'https://scbap.com/wp-content/uploads/2025/11/Directory-2025-26.pdf', label: 'SCBAP Directory (PDF)' },
]
const authorityRows = [
 ['Khula / Dissolution','End The Marriage Through The Appropriate Route','Nikah Nama, Facts And Existing Proceedings'],
 ['Custody / Visitation','Seek Child-Centred Arrangements','Child Records And Current Orders'],
 ['Maintenance','Assess Support And Arrears','Expenses, Payments And Relevant Income Evidence'],
 ['Mahr / Dowry Articles','Review Distinct Financial Claims','Contract Terms, Receipts And Property Details'],
]
const workRows = [
 ['First Consultation','Identify Your Objective','Chronology And Complete Documents'],
 ['Case Preparation','Assess Claims And Evidence','Instructions, Supporting Records And Drafts'],
 ['Representation','Handle Agreed Court Work','Service, Hearings And Evidence Requirements'],
 ['After An Order','Review Compliance Or Further Steps','Complete Order, Dates And Relevant Records'],
]
function Table({ title, headings, rows }) {
  return <div role="region" aria-label={title} tabIndex={0} style={{overflowX:'auto',margin:'20px 0 30px'}}><table style={{width:'100%',minWidth:520,borderCollapse:'collapse'}}><caption style={{textAlign:'left',fontWeight:700,paddingBottom:12}}>{title}</caption><thead><tr>{headings.map(h=><th key={h} scope="col" style={{textAlign:'left',border:'1px solid #d9e1de',padding:12}}>{h}</th>)}</tr></thead><tbody>{rows.map(row=><tr key={row[0]}>{row.map((c,i)=>i===0?<th key={c} scope="row" style={{textAlign:'left',border:'1px solid #d9e1de',padding:12}}>{c}</th>:<td key={c} style={{border:'1px solid #d9e1de',padding:12}}>{c}</td>)}</tr>)}</tbody></table></div>
}
export default function SobiaFamilyLawyerServicePage() {
  const schema = {'@context':'https://schema.org','@graph':[
    {'@type':'ImageObject','@id':`${url}#service-image`,contentUrl:'https://rightlaw.pk/images/sobia-family-lawyer-document-review.webp',name:'Sobia Mohsin Family Lawyer Consultation',caption:'Family Lawyer Consultation With Advocate Sobia Mohsin In Karachi',description:'Family lawyer consultation illustration for divorce, khula, custody and maintenance advice in Karachi.',representativeOfPage:true},
    ...lawyers.map(l=>({'@type':'ImageObject',contentUrl:l.image.startsWith('https://')?l.image:`https://rightlaw.pk${l.image}`,name:`${l.name} — ${l.designation}`,caption:`${l.name}, ${l.designation}`,description:l.copy})),
    {'@type':'LegalService','@id':`${url}#service`,name:'Family Lawyer Sobia Mohsin Consultation And Representation',url,serviceType:'Family lawyer consultation, khula, divorce, custody, maintenance and dower representation',areaServed:'Pakistan',provider:{'@id':'https://rightlaw.pk/#organization'}},
    {'@type':'Organization','@id':'https://rightlaw.pk/#organization',name:firm.legalName,...firmSecpSchema,url:'https://rightlaw.pk/',telephone:firm.phone},
    {'@type':['LegalService','LocalBusiness'],'@id':'https://rightlaw.pk/#head-office',name:'Right Law Associates — Head Office, Islamabad',url:'https://rightlaw.pk/contact',telephone:'+923316644789',address:{'@type':'PostalAddress',streetAddress:firm.offices.islamabad.address,addressLocality:'Islamabad',addressRegion:'Islamabad Capital Territory',addressCountry:'PK'},parentOrganization:{'@id':'https://rightlaw.pk/#organization'}},
