import Image from 'next/image'
import SectionImage from './section-image'
import Link from 'next/link'
import { Footer } from './legal-site'
import KarachiShortCta from './karachi-short-cta'
import { firm, firmSecpSchema } from '../lib/legal-data'
import { misyarPage as page } from '../lib/misyar-page'
import CreditBlock, { reviewerProfiles, webPageSchema } from './credit-block'
const UPDATED = '2026-12-01'

const url = `https://rightlaw.pk/${page.slug}/`
const lawyers = [
  { name: 'Shankar Lal Kataria', designation: 'Advocate High Court', image: '/images/shankar-lal-kataria.webp', copy: 'Karachi advocate for family and matrimonial matters. Checks Nikah Nama entries, consent and registration for Karachi Nikah files.', href: 'https://advocates.sindhbarcouncil.org/verification/enrollments_list.php?q=(pre_reg_no~equals~10017)(adv_name~contains~Shankar%20Lal)&page=undefined', label: 'Sindh Bar Council Verification' },
  { name: 'Syed Mohsin Ali Shah', designation: 'Consulting Lawyer; Chairman, Qanoon Group', image: 'https://www.advocates.com.pk/Mohsin-Ali-Shah.png', copy: 'Legal practice since 1985, with more than four decades of experience. Advises on family law, marriage documentation and proposed contractual terms.', href: 'https://lawzana.com/lawyer/right-law-associates/karachi/m-mohsin-ali-shah-26902', label: 'Professional Profile' },
]
const authorityRows = [
 ['Religious Question','Answered By A Qualified Mufti, Not By Us','The Specific Question And The Scholar Consulted'],
 ['Pakistani Legal Review','Assesses Local Statutory And Contract Issues','Eligibility, Registration And The Actual Terms'],
 ['Registration Process','Creates The Relevant Official Record','Officiant, Licensed Registrar And Entry'],
 ['Foreign Recognition','Depends On The Receiving Country','Written Checklist And Accurate Relationship Evidence'],
]
const workRows = [
 ['Eligibility','Identity, Age And Marital Status','Reliable Identity And Prior-Marriage Records'],
 ['Contract Terms','Mahr, Residence And Support','Full Draft And Separate Agreements'],
 ['Registration','Responsibilities And Recordkeeping','Registrar Particulars And Signed Copies'],
 ['Existing Dispute','The Claim And Evidence','Payments, Correspondence And Complete Orders'],
]
function Table({ title, headings, rows }) {
  return <div role="region" aria-label={title} tabIndex={0} style={{overflowX:'auto',margin:'20px 0 30px'}}><table style={{width:'100%',minWidth:520,borderCollapse:'collapse'}}><caption style={{textAlign:'left',fontWeight:700,paddingBottom:12}}>{title}</caption><thead><tr>{headings.map(h=><th key={h} scope="col" style={{textAlign:'left',border:'1px solid #d9e1de',padding:12}}>{h}</th>)}</tr></thead><tbody>{rows.map(row=><tr key={row[0]}>{row.map((c,i)=>i===0?<th key={c} scope="row" style={{textAlign:'left',border:'1px solid #d9e1de',padding:12}}>{c}</th>:<td key={c} style={{border:'1px solid #d9e1de',padding:12}}>{c}</td>)}</tr>)}</tbody></table></div>
}
export default function MisyarServicePage() {
  const schema = {'@context':'https://schema.org','@graph':[
    {'@type':'ImageObject','@id':`${url}#service-image`,contentUrl:'https://rightlaw.pk/images/misyar-document-review.webp',name:'Misyar Marriage Nikah And Documentation Assistance',caption:'Misyar Marriage Nikah, Registration And Documentation Assistance',description:'Misyar marriage Nikah and document assistance illustrated through a consultation desk, contract and separate visitor chairs.',representativeOfPage:true},
    ...lawyers.map(l=>({'@type':'ImageObject',contentUrl:l.image.startsWith('https://')?l.image:`https://rightlaw.pk${l.image}`,name:`${l.name} — ${l.designation}`,caption:`${l.name}, ${l.designation}`,description:l.copy})),
    {'@type':'LegalService','@id':`${url}#service`,name:'Misyar Marriage Nikah And Documentation Services',url,serviceType:'Misyar marriage Nikah arrangements, Nikah Nama preparation, registration and marriage documentation assistance',areaServed:'Pakistan',provider:{'@id':'https://rightlaw.pk/#organization'}},
    {'@type':'Organization','@id':'https://rightlaw.pk/#organization',name:firm.legalName,...firmSecpSchema,url:'https://rightlaw.pk/',telephone:firm.phone},
    {'@type':['LegalService','LocalBusiness'],'@id':'https://rightlaw.pk/#head-office',name:'Right Law Associates — Head Office, Islamabad',url:'https://rightlaw.pk/contact',telephone:'+923316644789',address:{'@type':'PostalAddress',streetAddress:firm.offices.islamabad.address,addressLocality:'Islamabad',addressRegion:'Islamabad Capital Territory',addressCountry:'PK'},parentOrganization:{'@id':'https://rightlaw.pk/#organization'}},
