import { karachiTeam } from './family-city-data'
import { firm } from './legal-data'
export const propertyCityPages = {
  karachi: {
    city: 'Karachi',
    slug: 'property-lawyers-in-karachi',
    bannerAlt: 'Property Lawyers in Karachi graphic showing an apartment building and a lease or sale deed',
    title: 'Property Lawyers In Karachi | Property Lawyers for Disputes & Appeals',
    h1: 'Property Lawyers In Karachi | Property Lawyers for Trials, Appeals and Property Disputes',
    description: 'Property lawyers in Karachi for title disputes, possession, inheritance, partition, sale and transfer documents, civil trials and appeals.',
    serviceName: 'Property Lawyers In Karachi',
    phone: '+92 331 6644789',
    addresses: [firm.offices.karachiJohar.address, firm.dhaBranchAddress],
    profile: { name: 'Syed M. Akhtar Rizvi', role: 'Advocate Supreme Court of Pakistan', image: '/images/syed-akhtar-rizvi.webp', text: 'Senior counsel for complex civil, property and appellate matters. Karachi property files are assessed for the correct trial, High Court or appellate route according to the record and maintainability.' },
    team: [{ name: 'Syed M. Akhtar Rizvi', role: 'Advocate Supreme Court of Pakistan', image: '/images/syed-akhtar-rizvi.webp', text: 'Senior counsel for complex civil, property and appellate matters.' }, ...karachiTeam.filter(l => !['Shankar Lal Kataria','Zaheer Ahmed Qazi'].includes(l.name)), { name: 'Zaheer Ahmed Qazi', role: 'Advocate High Court', image: '/images/zaheer-ahmed-qazi.webp', text: 'Karachi advocate for property and civil matters before the Karachi courts.' }, { name: 'Shankar Lal Kataria', role: 'Advocate High Court', image: '/images/shankar-lal-kataria.webp', text: 'Karachi advocate for civil and property matters before the Karachi courts.' }],
    intro: 'Karachi property disputes often involve different land-owning systems, leasehold records, housing societies, cantonment areas, cooperative schemes, inherited properties and civil litigation. Our Karachi property team reviews title, possession, transfer history and the relief actually required before recommending a transaction, notice, suit, injunction or appeal.',
    localities: 'DHA Phases 1–8, Clifton, Gulistan-e-Johar Blocks 17 and 18, Gulshan-e-Iqbal, PECHS, Bahadurabad, Korangi, Malir, Federal B Area Blocks 1–21, Azizabad, Dastagir, Al-Noor, Ancholi, Karimabad, Liaquatabad, Nazimabad, North Karachi, New Karachi, Buffer Zone, Sohrab Goth and Bahria Town Karachi',
    sections: [
      ['Property Lawyers In Karachi for Title and Ownership Disputes','Start with the chain of title, not the broker’s assurance. Karachi files may involve leases, allotments, conveyances, society records, sub-leases, powers of attorney, mutation entries and previous court orders. We compare the documents, possession and the relevant authority record before advising whether a client should proceed, stop payment, issue notice or seek court protection.'],
      ['Karachi Property Litigation, Trials and Appeals','Civil property litigation may involve declaration, cancellation, possession, injunction, specific performance, partition, inheritance, tenancy or fraud allegations. Trial strategy should be built around admissible documents and the relief required. Where an appeal or revision is maintainable, the record of the lower court must be reviewed before grounds are drafted.'],
      ['Property Verification Before Purchase in Karachi','Verification depends on the property regime. DHA, cantonment, cooperative society, development authority, leasehold and revenue-record properties do not follow one universal checklist. Seller identity, authority to sell, transfer restrictions, dues, mortgages, possession and previous litigation should be checked before substantial payment.'],
      ['Inheritance, Partition and Co-Ownership in Karachi','Inherited urban property frequently remains in one person’s possession while several heirs hold legal interests. We identify the heirs, ownership documents, previous transfers and current possession before advising on succession documentation, family settlement, partition, sale or litigation.'],
      ['Illegal Possession, Dispossession and Injunctions','Urgent property cases may require immediate assessment where a transfer, demolition, construction, encroachment or dispossession is threatened. Interim relief is not automatic. The title or possessory right, urgency, previous conduct and supporting evidence must be presented accurately.'],
      ['Karachi Property Transactions and Drafting','Sale agreements, transfer documents, leases, family settlements, relinquishments and powers of attorney should reflect the actual transaction. Payment stages, possession, defaults, authority approvals and document handover should be written clearly so that the client is not forced to reconstruct the deal after a dispute arises.'],
      ['Karachi Offices and Local Property Coverage', 'Consultations are coordinated through our Gulistan-e-Johar and DHA Phase 7 offices. We handle matters across ' + 'DHA, Clifton, Gulistan-e-Johar, Gulshan-e-Iqbal, PECHS, Federal B Area, Nazimabad, North Karachi, Malir, Korangi, Sohrab Goth and Bahria Town Karachi, subject to jurisdiction and the property record.']
    ]
  },
  hyderabad: {
    city: 'Hyderabad',
    slug: 'property-lawyers-in-hyderabad',
    bannerAlt: 'Property Lawyers in Hyderabad graphic showing two family houses divided by a line and a judge’s gavel',
    title: 'Property Lawyers In Hyderabad | Property Lawyers for Disputes & Registry',
    h1: 'Property Lawyers In Hyderabad | Property Lawyers for Registry, Disputes and Litigation',
    description: 'Property lawyers in Hyderabad for registry, title review, possession, inheritance, partition, transfers, civil litigation and property appeals.',
    serviceName: 'Property Lawyers In Hyderabad',
    phone: '+92 331 6644789',
    addresses: ['Behlum Heights, Civil Court Road, Hyderabad'],
    profile: { name: 'Akhtar Bhatti', role: 'Advocate High Court', text: 'Hyderabad-based senior counsel handling property documentation, registry and transfer issues, civil disputes and practical litigation strategy for local property matters.' },
    intro: 'Hyderabad property work combines registry and transfer questions with inherited property, housing schemes, urban possession disputes and civil litigation. A sound strategy begins by identifying the actual ownership record, the authority involved and whether the client needs a transaction completed, possession protected or a disputed document challenged.',
    localities: 'Latifabad, Qasimabad, Saddar, Hirabad, Citizen Colony, Auto Bhan Road, Wadhu Wah Road and surrounding Hyderabad areas',
    sections: [
      ['Property Lawyers In Hyderabad for Registry and Title Review','Registry papers should be read with the underlying ownership history, seller authority, possession and relevant record. A registered document can still require legal review where the chain of title is incomplete, heirs are omitted, an attorney has acted, or earlier transfers are disputed.'],
      ['Hyderabad Property Disputes and Civil Court Litigation','Property suits may involve ownership, possession, declaration, cancellation, specific performance, partition, injunction or recovery. We organise the chronology and documents before pleadings are prepared so that the legal remedy matches the client’s actual grievance.'],
      ['Inheritance and Partition of Property in Hyderabad','Joint family property can become difficult where one heir controls the documents or occupies the premises. The first task is to identify the deceased owner, all heirs, previous transfers and the current use of the property. Negotiated settlement and partition litigation are considered against that record.'],
      ['Property Transfer and Sale Documentation','A Hyderabad sale or transfer should record the property description, price, payment schedule, possession, seller authority and completion obligations. Agreements should not assume that registry alone resolves every title issue.'],
      ['Possession, Encroachment and Injunction Matters','Where possession is threatened, evidence should be preserved immediately. Photographs, notices, utility records, agreements and prior orders may matter. The correct civil remedy depends on the claimant’s title, status and the manner in which possession changed.'],
      ['Housing Scheme and Builder Property Issues','Plots, files, apartments and commercial developments can involve scheme approvals, allocation records, payment histories and developer commitments. We review the contractual and title position before advising on notice, recovery, specific performance or litigation.'],
      ['Hyderabad Office and Local Coverage','Our Hyderabad office at Behlum Heights, Civil Court Road provides local access for property consultations and litigation coordination across Latifabad, Qasimabad, Saddar and surrounding areas.']
    ]
  },
  lahore: {
    city: 'Lahore',
    slug: 'property-lawyers-in-lahore',
    bannerAlt: 'Property Lawyers in Lahore graphic showing a house with a boundary wall and a registry document',
    title: 'Property Lawyers in Lahore: LDA, Registry & Rent Cases',
    h1: 'Property Lawyers in Lahore for LDA, Registry, Tenancy and Possession Disputes',
    description: 'Property lawyers in Lahore: LDA and society records, fard and mutation checks, Rent Tribunal tenancy cases, illegal occupation, inheritance and appeals.',
    serviceName: 'Property Lawyers In Lahore',
    phone: '+92 331 6644789',
    addresses: [firm.offices.islamabad.address, firm.offices.lahore.address],
    officeNote: 'Visits to the Lahore office are by appointment only. Please WhatsApp first so that a meeting can be arranged.',
    teamHeading: 'Lahore Property Lawyers on Our Team',
    team: [
      { name: 'Muhammad Junaid Kahloon', role: 'Advocate High Court', image: '/images/junaid-kahloon.webp', text: 'Lahore advocate for civil, property and tenancy cases before the Lahore civil courts and Rent Tribunals. Reviewed this page.' },
      { name: 'Fiaz Ahmed Khakh', role: 'Advocate Supreme Court of Pakistan', image: '/images/fiaz-ahmed-khakh.webp', text: 'Senior counsel for appeals, revisions and constitutional petitions before the Lahore High Court arising from property and civil decisions.' },
    ],
    profile: { name: 'Muhammad Junaid Kahloon', role: 'Advocate High Court', image: '/images/junaid-kahloon.webp', text: 'Lahore advocate for civil, property and tenancy cases.' },
    reviewer: { name: 'Muhammad Junaid Kahloon', designation: 'Advocate High Court' },
    updated: '2026-12-01',
    intro: 'Property lawyers in Lahore advise on buying, renting, inheriting and defending property, and take disputes to the civil courts, Rent Tribunals and the Lahore High Court. Lahore titles come from different record systems, including LDA schemes, private housing societies and revenue land held through fard and mutation, so we start by finding which record actually governs your property.',
    localities: 'DHA Lahore, Gulberg, Model Town, Johar Town, Cantt, Garden Town, Wapda Town, Valencia, Bahria Town Lahore, Raiwind Road and surrounding areas',
    sections: [
      ['What Do Property Lawyers in Lahore Do?', 'Property lawyers in Lahore check title before a purchase, draft sale agreements and tenancy agreements, register transfers, and represent owners, buyers, heirs and tenants in court. Typical work includes LDA and society transfers, fard and mutation problems, eviction and rent cases, illegal occupation, inheritance shares and partition. The first step is always the record that governs the property.', 'Title, Tenancy, Possession and Court Work'],
      ['How Do You Verify a Property in Lahore Before Buying?', 'Check the record that actually governs the property. For revenue land, obtain the fard from a Punjab Land Records Authority Arazi Record Centre. For an LDA scheme, check the allotment and transfer record with the Lahore Development Authority. For a private society, obtain the society’s NOC and transfer record. Then match the seller’s CNIC, possession and any litigation.', 'LDA, Society and Arazi Record Centre Checks', 'A sale of immovable property must be made by a registered instrument (Transfer of Property Act, 1882, section 54, read with section 17 of the Registration Act, 1908). A mutation under the Punjab Land Revenue Act, 1967 updates the revenue record; it does not by itself create title, so a mutation without a valid transfer behind it is a warning sign.'],
      ['Tenant and Landlord Disputes in Lahore', 'Most rented premises in Lahore city are governed by the Punjab Rented Premises Act, 2009, which requires a written tenancy agreement and sends eviction and rent disputes to the Rent Tribunal. Premises inside Lahore Cantonment and Walton Cantonment fall under the Cantonments Rent Restriction Act, 1963 instead. We act for landlords and tenants in both forums.', 'Punjab Rented Premises Act, 2009 and the Rent Tribunal', 'A landlord should not change locks, cut utilities or remove belongings to force a tenant out; eviction is ordered by the Rent Tribunal or Rent Controller. Tenants should keep the agreement, rent receipts and bank transfers, because these decide most rent cases.'],
      ['What Can You Do If Someone Occupies Your Lahore Property?', 'An owner or lawful occupier who is dispossessed can file a complaint under the Illegal Dispossession Act, 2005 before the Sessions Court, and can also bring a civil suit for possession, declaration and injunction under the Specific Relief Act, 1877 (sections 8, 9, 42 and 54). Which route fits depends on who is in possession and how they entered.', 'Illegal Dispossession Act, 2005 and Civil Suits', 'Preserve the evidence early: title papers, utility bills, photographs, police diary entries and witnesses. Do not use force to retake possession, as self-help can lead to a criminal case against the owner.'],
      ['Inheritance, Partition and Family Property in Lahore', 'Inherited property in Lahore is transferred to the heirs by inheritance mutation for revenue land, or by the LDA or society for scheme property, on the basis of the legal heirs’ shares. Where heirs cannot agree, a partition suit divides the property or its sale proceeds. Women heirs who are denied their share can also complain under the Punjab Enforcement of Women’s Property Rights Act, 2021.', 'Inheritance Mutation, Partition and Women’s Shares'],
      ['Where Are Lahore Property Cases Heard?', 'Civil property suits in Lahore are filed in the civil courts at Aiwan-e-Adl, tenancy cases before the Rent Tribunal (or the Rent Controller in cantonment areas), and illegal dispossession complaints before the Sessions Court. Appeals and revisions go up the civil hierarchy, and writ petitions are heard by the Lahore High Court. Our Lahore team appears at each level.', 'Civil Courts, Rent Tribunals and the Lahore High Court'],
    ],
    faqs: [
      ['Is a registered sale deed enough to prove ownership in Lahore?', 'It is strong evidence, but it should be read with the earlier chain of title, the fard or LDA/society record and actual possession. A registered deed from a seller who did not own the property, or who sold an heir’s share without authority, can be challenged in court.'],
      ['Where do I get a fard for land in Lahore?', 'A fard (record of rights extract) for revenue land is issued by the Punjab Land Records Authority through its Arazi Record Centres. LDA scheme plots and private society property are not proved by a fard; their own allotment and transfer records apply.'],
      ['Can a landlord in Lahore evict a tenant without going to court?', 'No. Under the Punjab Rented Premises Act, 2009 eviction is ordered by the Rent Tribunal, and in cantonment areas by the Rent Controller under the Cantonments Rent Restriction Act, 1963. Locking out a tenant or cutting utilities can expose the landlord to legal action.'],
      ['Can I walk in to your Lahore office?', 'The Lahore office at Al-Mairaj Arcade, Chauburji is open for visits by appointment only. Send the property location and documents on WhatsApp first, and a meeting with Muhammad Junaid Kahloon is arranged where needed.'],
      ['Can overseas Pakistanis handle Lahore property from abroad?', 'Yes. Review can start from scanned papers. A sale, purchase or court case usually needs a specific power of attorney executed abroad and attested as the Pakistani authorities require. Overseas Pakistanis can also use the Overseas Pakistanis Commission Punjab for property complaints.'],
      ['How are fees agreed for a Lahore property matter?', 'One agreed fee for our service, set after we see the documents. No hidden charges: you will not be asked for extra money for file movement, papers or court staff during your case. Official court fee and stamp duty, where they apply, are shown separately.'],
    ],
    related: [['Property law in Pakistan', '/property-law-in-pakistan/'], ['Rental and tenancy law', '/rental-and-tenancy-law-of-pakistan/'], ['Property lawyers in Rawalpindi', '/property-lawyers-in-rawalpindi/'], ['Family law in Lahore', '/family-law-in-lahore-divorce-khula-court-marriage-online-nikah/']],
    feeNote: 'One agreed fee for our service. No hidden charges: you will not be asked for extra money for file movement, papers or court staff during your case.',
    sources: [['Transfer of Property Act, 1882 (section 54)', 'https://pakistancode.gov.pk/pdffiles/administrator77923ce792b475e339e1f46ba0442da3.pdf'], ['Registration Act, 1908 (section 17)', 'https://pakistancode.gov.pk/pdffiles/administrator0f29bc9f1e3dfed37c0034eed1e29d53.pdf'], ['Punjab Land Revenue Act, 1967 (mutation)'], ['Punjab Rented Premises Act, 2009'], ['Cantonments Rent Restriction Act, 1963'], ['Illegal Dispossession Act, 2005'], ['Specific Relief Act, 1877 (sections 8, 9, 42 and 54)'], ['Punjab Enforcement of Women\u2019s Property Rights Act, 2021']],
  },
  islamabad: {
    city: 'Islamabad',
    slug: 'property-lawyers-in-islamabad',
    bannerAlt: 'Property Lawyers in Islamabad graphic showing a fenced residential plot with a plot number signboard',
    title: 'Property Lawyers In Islamabad | Property Lawyers for CDA & Disputes',
    h1: 'Property Lawyers In Islamabad | Property Lawyers for CDA, Title and Property Disputes',
    description: 'Property lawyers in Islamabad for CDA matters, title verification, possession, transfers, housing societies, inheritance and civil property litigation.',
    serviceName: 'Property Lawyers In Islamabad',
    phone: '+92 331 6644789',
    addresses: [firm.offices.islamabad.address],
    profile: { name: 'Kashif Mumtaz', role: 'Advocate High Court', text: 'Islamabad-based counsel for civil and property matters including title review, possession disputes, injunction proceedings and property litigation.' },
    intro: 'Islamabad property work requires attention to the legal source of the title. CDA property, private and cooperative housing schemes, revenue land, apartments and commercial projects may follow different transfer and verification routes. Our Islamabad team reviews the authority record, ownership chain and possession before advising on transaction or litigation.',
    localities: 'F sectors, G sectors, I sectors, E-11, Bani Gala, Bahria Enclave, DHA Islamabad and surrounding Islamabad areas',
    sections: [
      ['Property Lawyers In Islamabad for CDA Matters','CDA files may involve allotment, transfer, ownership particulars, dues, possession, building permissions or objections. The Estate Wing or other relevant record should be checked against the client’s documents before a legal position is assumed.'],
      ['Islamabad Property Verification and Due Diligence','A property buyer should verify the seller, title source, transfer history, possession, restrictions and pending disputes. Private societies and CDA properties should not be treated as though they use identical documentation.'],
      ['Housing Society and Apartment Disputes','Islamabad has cooperative and private housing projects where disputes may concern allotment, transfer, possession, cancellation, developer commitments or member rights. The society record and contract are central to strategy.'],
      ['Property Litigation, Injunctions and Appeals','Civil proceedings may concern declaration, cancellation, possession, specific performance, partition or injunction. The correct forum and appellate route depend on the property and the order challenged.'],
      ['Inheritance and Co-Ownership in Islamabad','Inherited homes and plots require identification of all heirs and previous transfers. A person holding possession or original papers should not automatically be treated as sole owner.'],
      ['Overseas Pakistani Property Matters','Overseas owners can begin by sending scanned records for review. A power of attorney should be purpose-specific and executed in the manner required for the intended Pakistani transaction or proceeding.'],
      ['Islamabad Office and Local Coverage','Consultations are coordinated from G-9 Markaz for property matters across the F, G and I sectors, E-11, Bani Gala, Bahria Enclave, DHA Islamabad and surrounding areas.']
    ]
  },
  rawalpindi: {
    city: 'Rawalpindi',
    slug: 'property-lawyers-in-rawalpindi',
    bannerAlt: 'Property Lawyers in Rawalpindi graphic showing a row of shops and a rent agreement',
    title: 'Property Lawyers in Rawalpindi: Cantonment & RDA Cases',
    h1: 'Property Lawyers in Rawalpindi for Cantonment, RDA, Society and Rent Disputes',
    description: 'Property lawyers in Rawalpindi: cantonment and RDA records, housing society files, rent cases in city and cantonment areas, illegal occupation and appeals.',
    serviceName: 'Property Lawyers In Rawalpindi',
    phone: '+92 331 6644789',
    addresses: [firm.offices.islamabad.address, firm.offices.rawalpindi.address],
    officeNote: 'Visits to the Rawalpindi office are by appointment only. Please WhatsApp first so that a meeting can be arranged.',
    teamHeading: 'Rawalpindi Property Lawyers on Our Team',
    team: [
      { name: 'Kashif Mumtaz', role: 'Advocate High Court', image: '/images/kashif-mumtaz.webp', text: 'Islamabad-based advocate handling Rawalpindi civil, property and rent matters, including title checks, possession cases and injunctions. Reviewed this page.' },
      { name: 'Muhammad Usman Bhatti', role: 'Advocate High Court', image: '/images/usman-bhatti.webp', text: 'Senior advocate for Islamabad and Rawalpindi civil and property litigation, including cases before the Lahore High Court Rawalpindi Bench.' },
    ],
    teamNote: 'Raja Zarb-e-Hasnain Bhatti, Advocate High Court, also assists with selected Rawalpindi civil and property cases.',
    profile: { name: 'Kashif Mumtaz', role: 'Advocate High Court', image: '/images/kashif-mumtaz.webp', text: 'Advocate for Rawalpindi civil and property matters.' },
    reviewer: { name: 'Kashif Mumtaz', designation: 'Advocate High Court' },
    updated: '2026-12-01',
    intro: 'Property lawyers in Rawalpindi deal with a city split between cantonment areas, RDA-controlled development, private housing societies and revenue land. The same street dispute can fall under a different law depending on which side of a cantonment boundary the property stands, so our Rawalpindi team first confirms who keeps the record before advising on a purchase, a rent case or a suit.',
    localities: 'Saddar, Chaklala, Satellite Town, Westridge, Gulraiz, Bahria Town Rawalpindi, DHA, Adyala Road and surrounding areas',
    sections: [
      ['What Do Property Lawyers in Rawalpindi Handle?', 'Property lawyers in Rawalpindi verify titles, draft and register sale and tenancy documents, and represent owners, buyers, heirs, landlords and tenants in disputes. In Rawalpindi this often means working across four record systems: cantonment boards, the Rawalpindi Development Authority, private housing societies and the revenue record of fard and mutation, each with its own transfer route.', 'Cantonment, RDA, Society and Revenue Property'],
      ['Is Your Rawalpindi Property in a Cantonment, RDA or Revenue Area?', 'It matters because the record-keeper decides the route. Property in Saddar and other cantonment areas is recorded by the Rawalpindi or Chaklala Cantonment Board. Approved city schemes come under the Rawalpindi Development Authority. Revenue land is shown in the fard issued by Punjab Land Records Authority centres, and society plots in the society’s own register.', 'Why the Record-Keeper Decides the Legal Route', 'Before paying a token, match the seller’s CNIC with that record, check for mortgages and court stays, and make sure the final transfer will be by a registered instrument (Transfer of Property Act, 1882, section 54; Registration Act, 1908, section 17). A mutation updates the revenue record but is not a title document on its own.'],
      ['Tenancy Disputes in Rawalpindi: Which Law Applies?', 'Two different rent laws apply in Rawalpindi. Premises in the city are governed by the Punjab Rented Premises Act, 2009, with disputes heard by the Rent Tribunal. Premises inside the Rawalpindi and Chaklala cantonments are governed by the Cantonments Rent Restriction Act, 1963, with cases before the Rent Controller. Filing in the wrong forum only causes delay.', 'Punjab Rented Premises Act 2009 or Cantonments Rent Restriction Act 1963', 'Whichever law applies, eviction needs an order; a landlord should not lock out a tenant or cut utilities. Keep the tenancy agreement, rent receipts and bank transfers ready.'],
      ['How Can You Protect a Plot or House From Illegal Occupation?', 'If your plot or house is occupied without right, you can file a complaint under the Illegal Dispossession Act, 2005 before the Sessions Court and, separately or together, a civil suit for possession, declaration and injunction under the Specific Relief Act, 1877. Keep the boundary, transfer papers and dated photographs of the plot up to date.', 'Illegal Dispossession Act, 2005 and Civil Remedies'],
      ['Buying a File or Plot in a Rawalpindi Housing Society', 'A society file is a right to a future plot, not ownership of a demarcated plot. Before buying, check whether the scheme is approved (RDA publishes notices about unapproved schemes), confirm the file or plot in the society’s register, obtain its NOC for transfer and keep a full payment trail. The agreement should say what happens if allotment or possession does not follow.', 'Society NOC, Transfer Letter and Payment Trail'],
      ['Where Are Rawalpindi Property Cases Heard?', 'Civil suits about Rawalpindi property are filed in the civil courts at the District Courts, Rawalpindi; city rent cases go to the Rent Tribunal, cantonment rent cases to the Rent Controller, and illegal dispossession complaints to the Sessions Court. Revisions, second appeals and writ petitions are heard by the Lahore High Court Rawalpindi Bench.', 'District Courts, Rent Forums and the Rawalpindi Bench'],
    ],
    faqs: [
      ['Does the Punjab Rented Premises Act apply in Rawalpindi Cantonment?', 'No. Rented premises inside the Rawalpindi and Chaklala cantonments are governed by the Cantonments Rent Restriction Act, 1963 and cases go to the Rent Controller. The Punjab Rented Premises Act, 2009 and its Rent Tribunal apply to premises in the city outside cantonment limits.'],
      ['How do I check whether a Rawalpindi housing scheme is approved?', 'Check the scheme’s approval with the Rawalpindi Development Authority, which publishes notices about unapproved schemes, and ask the society for its approval letter and layout plan. A file in an unapproved scheme carries a real risk of never becoming a plot.'],
      ['Is a mutation proof of ownership in Rawalpindi?', 'No. A mutation updates the revenue record and is useful evidence, but it does not create title. Courts look at the transaction behind it, such as a registered sale deed, gift or inheritance, together with possession.'],
      ['Someone has occupied my plot in Rawalpindi. What should I do first?', 'Collect the title papers, fard or society allotment, photographs and any police entries, and do not try to remove the occupier by force. A lawyer can then decide between a complaint under the Illegal Dispossession Act, 2005 and a civil suit for possession and injunction, or both.'],
      ['Can overseas Pakistanis manage Rawalpindi property remotely?', 'Yes. Documents can be reviewed from scans. A sale, purchase or case usually needs a specific power of attorney executed abroad and attested as required. The Overseas Pakistanis Commission Punjab also accepts property complaints from overseas Pakistanis.'],
      ['How are fees agreed for a Rawalpindi property matter?', 'One agreed fee for our service, set after we see the documents. No hidden charges: you will not be asked for extra money for file movement, papers or court staff during your case. Official court fee and stamp duty, where they apply, are shown separately.'],
    ],
    related: [['Property law in Pakistan', '/property-law-in-pakistan/'], ['Property lawyers in Islamabad', '/property-lawyers-in-islamabad/'], ['Rental and tenancy law', '/rental-and-tenancy-law-of-pakistan/'], ['Family lawyers in Rawalpindi', '/family-lawyers-in-rawalpindi/']],
    feeNote: 'One agreed fee for our service. No hidden charges: you will not be asked for extra money for file movement, papers or court staff during your case.',
    sources: [['Transfer of Property Act, 1882 (section 54)', 'https://pakistancode.gov.pk/pdffiles/administrator77923ce792b475e339e1f46ba0442da3.pdf'], ['Registration Act, 1908 (section 17)', 'https://pakistancode.gov.pk/pdffiles/administrator0f29bc9f1e3dfed37c0034eed1e29d53.pdf'], ['Punjab Land Revenue Act, 1967 (mutation)'], ['Punjab Rented Premises Act, 2009'], ['Cantonments Rent Restriction Act, 1963'], ['Illegal Dispossession Act, 2005'], ['Specific Relief Act, 1877 (sections 8, 9, 42 and 54)']],
  },
  faisalabad: {
    city: 'Faisalabad',
    slug: 'property-lawyers-in-faisalabad',
    bannerAlt: 'Property Lawyers in Faisalabad graphic showing agricultural land and an open land record (Fard)',
    title: 'Property Lawyers In Faisalabad | Property Lawyers for Title & Disputes',
    h1: 'Property Lawyers In Faisalabad | Property Lawyers for Registry, Title and Property Disputes',
    description: 'Property lawyers in Faisalabad for registry, title review, transfers, possession, inheritance, partition, housing schemes and civil litigation.',
    serviceName: 'Property Lawyers In Faisalabad',
    phone: '+92 331 6644789',
    addresses: ['Chamber No. 6, Jalal Law Chambers, Near Bakhshi Khana, District Courts, Faisalabad'],
    profile: { name: 'Rana Shafqat Rasool', role: 'M.A., LL.B., Advocate High Court', text: 'Partner advocate in Faisalabad, practising from Jalal Law Chambers at the District Courts. Handles title, registry, inheritance and civil property litigation for Faisalabad matters.' },
    intro: 'Faisalabad property disputes can arise from registry and revenue records, urban housing schemes, commercial property, inherited land, sale agreements and possession. We review the legal source of ownership and the client’s objective before choosing between due diligence, drafting, notice, settlement or civil litigation.',
    localities: 'D Ground, Peoples Colony, Madina Town, Canal Road, Wapda City, Eden Gardens, Gulberg, Jinnah Colony, Sargodha Road, Samundri Road and surrounding Faisalabad areas',
    sections: [
      ['Property Lawyers In Faisalabad for Registry and Title Review','A registry should be checked with earlier title documents, seller identity, possession and relevant revenue or authority records. Where the chain has gaps, the risk should be understood before a buyer commits funds.'],
      ['Faisalabad Property Disputes and Civil Litigation','Ownership, possession, specific performance, cancellation, injunction and partition disputes require a precise chronology. Pleadings should be built around the documents and the legal relief that can actually resolve the dispute.'],
      ['Agricultural and Urban Property Questions','Faisalabad matters can involve both urban property and land connected with revenue records. The verification and litigation route changes according to the tenure and location of the property.'],
      ['Housing Scheme and Developer Matters','Plots and houses in private developments may raise issues of allotment, transfer, possession, dues, cancellation or developer commitments. We review the written record before advising on enforcement.'],
      ['Inheritance, Partition and Family Property','Inherited houses, shops and land often require identification of heirs, previous transfers and possession. Family settlements should be documented so that the agreed distribution can be implemented.'],
      ['Sale Agreements and Transfer Documentation','The sale document should clearly define price, payment schedule, possession, title documents, transfer obligations and consequences of default. Oral understandings are a frequent source of later litigation.'],
      ['Faisalabad Local Property Coverage','Our Faisalabad legal team handles property matters across D Ground, Peoples Colony, Madina Town, Canal Road, Wapda City, Eden Gardens, Gulberg, Jinnah Colony and surrounding areas.']
    ]
  }
}

export const propertyCityKeys = Object.keys(propertyCityPages)

export function getPropertyCityPage(key) {
  return propertyCityPages[key]
}

export function propertyFaqs(page) {
  const c = page.city
  return [
    [`What do Property Lawyers in ${c} handle?`, `They handle title review, sale and transfer documentation, possession disputes, inheritance, partition, injunctions, civil litigation and related property matters according to the documents and forum.`],
    [`How should I verify property in ${c} before buying?`, `Check the seller’s identity and authority, the chain of title, possession, transfer restrictions, dues and the record of the relevant authority or revenue office before substantial payment.`],
    [`Is registry alone enough to prove ownership in ${c}?`, `Registry is important evidence but should be reviewed with the underlying transaction, earlier title documents, possession and any authority or revenue records that apply to the property.`],
    [`Can a property lawyer check a power of attorney?`, `Yes. The lawyer should examine its scope, authenticity, execution, continued validity and whether it authorises the exact transfer or litigation step proposed.`],
    [`What documents should I bring for a property consultation?`, `Bring CNIC copies, ownership documents, registry or lease papers, allotment or transfer letters, agreements, payment evidence, notices, court orders and a short chronology.`],
    [`Can I seek an injunction in a property dispute?`, `Interim relief may be available where the legal requirements are met. The court will consider the asserted right, urgency, balance of convenience and supporting record.`],
    [`How are inherited property disputes handled in ${c}?`, `The heirs, ownership record, previous transfers and possession are identified first. The available route may include settlement, succession documentation, partition or litigation.`],
    [`Can one co-owner sell the whole property?`, `A co-owner’s authority depends on the legal interest held and any valid authority from others. Possession or custody of original papers does not by itself establish authority to sell every share.`],
    [`What if someone is occupying my property?`, `The occupier’s status matters. A tenant, co-owner, licensee and alleged trespasser require different legal analysis. Preserve the evidence and avoid self-help eviction.`],
    [`Can a forged property document be challenged?`, `Potential remedies may include declaration, cancellation, possession, injunction or other civil relief. The instrument, official record, limitation and necessary parties must be reviewed.`],
    [`What is specific performance in a property case?`, `It is a remedy that may be sought in an appropriate contractual dispute where a party asks the court to enforce a binding obligation. Availability depends on the facts and law.`],
    [`Can overseas Pakistanis start a property matter remotely?`, `Yes, initial review can often begin with scanned documents and an online consultation. Later steps may require original papers, authenticated authority or attendance.`],
    [`How are property legal fees agreed?`, `Fees depend on document volume, transaction value, complexity, drafting, filing and court representation. The scope and expenses should be agreed before substantive work begins.`],
    [`How long does a property case take?`, `There is no responsible fixed duration. Timing depends on service, evidence, interim applications, court workload, appeals and the conduct of the parties.`],
    [`Can property disputes be settled without trial?`, `Many disputes can be negotiated, but the settlement should precisely identify the property, rights, payment or possession terms and the documents required to implement it.`],
    [`Do Property Lawyers in ${c} handle tenancy matters?`, `Property teams may handle landlord and tenant issues where they overlap with possession, lease interpretation, eviction or rent disputes, subject to the applicable forum.`],
    [`Can a buyer recover money after a failed property deal?`, `Possible remedies depend on the agreement, payment proof, reason for failure and relief available under the law. The documents should be reviewed before a claim is framed.`],
    [`What if original property documents are missing?`, `The reason for the missing originals should be investigated. Certified records, previous transactions and authority files may help, but risk should be assessed before transfer or litigation.`],
    [`Should I issue a legal notice before filing a property case?`, `A notice can be useful in many disputes, but it is not universally required. Counsel should decide whether a notice helps preserve rights, seek compliance or clarify the dispute.`],
    [`How do I contact the property team in ${c}?`, `Call or WhatsApp ${page.phone || '+92 331 6644789'} with the property location, a short summary and the documents available for initial review.`]
  ]
}
