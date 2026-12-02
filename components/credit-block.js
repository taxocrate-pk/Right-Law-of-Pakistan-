// SEO DNA 3.0 credit block: Reviewed by · Published by · Last updated.
// Reviewers follow NetWork-Picture data/RULES.md (owner order 30 Nov 2026).
export const reviewerProfiles = {
  mohsin: { name: 'Mohsin Ali Shah', designation: 'Consulting Lawyer; Chairman, Qanoon Group', url: 'https://caselaw.shc.gov.pk/caselaw/view-file/MjYxNzk2Y2Ztcy1kYzgz' },
  kataria: { name: 'Shankar Lal Kataria', designation: 'Advocate High Court', url: 'https://advocates.sindhbarcouncil.org/verification/enrollments_list.php?q=(pre_reg_no~equals~10017)(adv_name~contains~Shankar%20Lal)&page=undefined' },
}

export function reviewerSchema(reviewer) {
  return { '@type': 'Person', name: reviewer.name, jobTitle: reviewer.designation, ...(reviewer.url ? { sameAs: [reviewer.url] } : {}), worksFor: { '@id': 'https://rightlaw.pk/#organization' } }
}

export function webPageSchema({ url, name, description, reviewer, updated }) {
  return {
    '@type': 'WebPage', '@id': `${url}#webpage`, url, name, description,
    isPartOf: { '@id': 'https://rightlaw.pk/#organization' },
    dateModified: updated,
    reviewedBy: reviewerSchema(reviewer),
    publisher: { '@id': 'https://rightlaw.pk/#organization' },
  }
}

export function formatUpdated(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  return `${d} ${months[m - 1]} ${y}`
}

export default function CreditBlock({ reviewer, updated, note }) {
  return (
    <section style={{ marginTop: 36, padding: 24, background: '#eef4f1', borderLeft: '3px solid #173b35' }}>
      <h2 style={{ marginTop: 0 }}>Review And Publication</h2>
      <p style={{ margin: '0 0 6px' }}><strong>Reviewed by:</strong> {reviewer.url ? <a href={reviewer.url} target="_blank" rel="noopener noreferrer">{reviewer.name}</a> : reviewer.name}, {reviewer.designation}</p>
      <p style={{ margin: '0 0 6px' }}><strong>Published by:</strong> Right Law Associates (Pvt) Limited, RightLaw.pk</p>
      <p style={{ margin: '0 0 12px' }}><strong>Last updated:</strong> <time dateTime={updated}>{formatUpdated(updated)}</time></p>
      {note && <p style={{ margin: 0 }}>{note}</p>}
    </section>
  )
}
