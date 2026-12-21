// Curated reference notes the agent must cite from, so feedback points to real
// UK sources instead of model-invented citations. Focused on England & Wales.
export const UK_LAW = [
  {
    id: 'late-payment',
    title: 'Late payment of commercial debts',
    citation: 'Late Payment of Commercial Debts (Interest) Act 1998; Late Payment of Commercial Debts Regulations 2013',
    keywords: ['payment', 'invoice', 'days', 'late', 'interest', 'remit', 'fees', 'net'],
    summary:
      'In business-to-business contracts, a supplier can claim statutory interest on late payment at 8% above the Bank of England base rate, plus fixed compensation (£40, £70 or £100 depending on debt size) and reasonable recovery costs. If no payment date is agreed, payment is due 30 days after the later of the invoice or delivery. Where an agreed payment period exceeds 60 days, that term is not effective if it is grossly unfair to the supplier. A contract can only replace statutory interest with a "substantial remedy".',
  },
  {
    id: 'copyright-ownership',
    title: 'Copyright ownership and assignment',
    citation: 'Copyright, Designs and Patents Act 1988, ss.11, 90(3), 91',
    keywords: ['ip', 'intellectual property', 'copyright', 'rights', 'vest', 'assign', 'own', 'work product', 'licence', 'license'],
    summary:
      'The author is the first owner of copyright, unless the work is made by an employee in the course of employment (s.11). Freelancers and contractors therefore own what they create unless they assign it. An assignment is only effective if it is in writing and signed by the assignor (s.90(3)). Future copyright can be assigned in advance (s.91). Assignment can be made conditional, for example on payment, and a licence can be granted instead of an assignment.',
  },
  {
    id: 'moral-rights',
    title: 'Moral rights',
    citation: 'Copyright, Designs and Patents Act 1988, ss.77–80, 87',
    keywords: ['moral rights', 'attribution', 'credit', 'waive', 'integrity', 'derogatory'],
    summary:
      'Authors have the right to be identified (once asserted) and to object to derogatory treatment of their work. Moral rights cannot be assigned but can be waived in writing (s.87). Clients often ask for a blanket waiver; a creator may negotiate to keep the right to credit or portfolio use.',
  },
  {
    id: 'ucta',
    title: 'Limits on excluding liability',
    citation: 'Unfair Contract Terms Act 1977, ss.2, 3, 11 and Sch.2',
    keywords: ['liability', 'exclude', 'limit', 'cap', 'negligence', 'loss', 'damages', 'consequential', 'standard terms'],
    summary:
      'Liability for death or personal injury caused by negligence cannot be excluded (s.2(1)). Other negligence exclusions, and exclusions in one party\'s written standard terms of business, are only valid if they satisfy the reasonableness test (ss.2(2), 3, 11), judged by factors such as bargaining power and whether insurance was available. Uncapped liability for one side while the other is capped is a common negotiation point.',
  },
  {
    id: 'indemnities',
    title: 'Indemnities',
    citation: 'Common law: strict construction of indemnities (e.g. Canada Steamship Lines v The King [1952]; Persimmon Homes v Ove Arup [2017] EWCA Civ 373)',
    keywords: ['indemnify', 'indemnity', 'hold harmless', 'claims', 'third party'],
    summary:
      'An indemnity creates a debt-like obligation to reimburse losses and can extend beyond what ordinary damages for breach would cover, often without a duty on the other side to mitigate. Courts construe indemnities strictly, and clear words are needed for an indemnity to cover the other party\'s own negligence. One-sided, uncapped indemnities are high risk; common fixes are making them mutual, limiting them to losses caused by a party\'s own breach or negligence, and capping them.',
  },
  {
    id: 'restraint-of-trade',
    title: 'Non-compete and restrictive covenants',
    citation: 'Common law doctrine of restraint of trade (e.g. Nordenfelt v Maxim Nordenfelt [1894]; Tillman v Egon Zehnder [2019] UKSC 32)',
    keywords: ['non-compete', 'non compete', 'compete', 'competitor', 'restrict', 'solicit', 'exclusive', 'exclusivity'],
    summary:
      'Restrictive covenants are void as a restraint of trade unless they protect a legitimate business interest and are no wider than reasonably necessary in scope, duration and geography. Courts are stricter where the restricted party has less bargaining power. Overly wide restrictions may be struck out entirely, though offending words can sometimes be severed (Tillman v Egon Zehnder).',
  },
  {
    id: 'penalties',
    title: 'Penalty clauses and liquidated damages',
    citation: 'Cavendish Square Holding v Makdessi; ParkingEye v Beavis [2015] UKSC 67',
    keywords: ['penalty', 'liquidated damages', 'fine', 'deduct', 'service credit', 'kill fee', 'cancellation fee'],
    summary:
      'A clause requiring payment on breach is an unenforceable penalty if it imposes a detriment out of all proportion to any legitimate interest of the innocent party in performance. Genuine pre-agreed sums such as liquidated damages or reasonable kill fees are generally enforceable.',
  },
  {
    id: 'termination',
    title: 'Termination and payment for work done',
    citation: 'Common law of contract; Supply of Goods and Services Act 1982, ss.13–15',
    keywords: ['terminate', 'termination', 'notice', 'cancel', 'at will', 'without cause', 'end', 'convenience'],
    summary:
      'Parties can agree a right to terminate for convenience on notice. If the contract does not deal with payment on termination, recovering payment for work in progress can be disputed. Clear terms for payment of work done, expenses and any agreed kill fee reduce this risk. In business service contracts, terms are implied that the supplier uses reasonable care and skill, performs within a reasonable time and, where no price is fixed, is paid a reasonable charge (SGSA 1982, ss.13–15).',
  },
  {
    id: 'confidentiality',
    title: 'Confidentiality and trade secrets',
    citation: 'Equitable duty of confidence (Coco v A N Clark [1969]); Trade Secrets (Enforcement, etc.) Regulations 2018',
    keywords: ['confidential', 'confidentiality', 'nda', 'secret', 'disclose', 'non-disclosure'],
    summary:
      'Confidential information is protected in equity where it has the necessary quality of confidence and was shared in circumstances importing an obligation of confidence. Contractual clauses should define what is confidential, include standard exclusions (public information, already known, independently developed, legally required disclosure) and state how long the duty lasts, often surviving termination for trade secrets.',
  },
  {
    id: 'data-protection',
    title: 'Personal data processing',
    citation: 'UK GDPR, Art.28; Data Protection Act 2018',
    keywords: ['data', 'personal data', 'gdpr', 'privacy', 'processor', 'controller', 'customer data'],
    summary:
      'Where one party processes personal data on behalf of another, UK GDPR Art.28 requires a written contract covering instructions, confidentiality, security, sub-processors, assistance with data subject rights, deletion or return at the end, and audit. Missing data protection terms are a compliance risk for both sides.',
  },
  {
    id: 'ir35',
    title: 'Off-payroll working (IR35)',
    citation: 'Income Tax (Earnings and Pensions) Act 2003, Part 2, Chapters 8 and 10',
    keywords: ['ir35', 'employment status', 'off-payroll', 'contractor', 'limited company', 'substitution', 'control', 'tax', 'employee'],
    summary:
      'Where a worker provides services through their own intermediary (such as a limited company), the off-payroll rules can treat them as an employee for tax. For medium and large private-sector clients and public bodies, the client must decide status and issue a Status Determination Statement (Chapter 10); for small clients the intermediary decides (Chapter 8). Contract terms on control, substitution and mutuality of obligation are relevant but actual working practices also matter.',
  },
  {
    id: 'variation',
    title: 'Variations and entire agreement',
    citation: 'Rock Advertising v MWB Business Exchange Centres [2018] UKSC 24',
    keywords: ['variation', 'amend', 'change', 'scope', 'entire agreement', 'written', 'oral', 'change request'],
    summary:
      'No-oral-modification clauses are enforceable, so changes agreed only verbally may not bind the parties. Scope changes should be recorded in writing as the contract requires. Entire agreement clauses can exclude earlier promises not written into the contract.',
  },
  {
    id: 'governing-law',
    title: 'Governing law and jurisdiction',
    citation: 'Retained Rome I Regulation (contracts); Civil Jurisdiction and Judgments Act 1982',
    keywords: ['governing law', 'jurisdiction', 'courts', 'england', 'wales', 'scotland', 'dispute', 'arbitration'],
    summary:
      'Parties can choose the governing law and courts. England & Wales, Scotland and Northern Ireland are separate legal systems, so the chosen law matters. A contract with no governing law clause, or one choosing a foreign law, can make disputes costlier for a UK freelancer.',
  },
  {
    id: 'limitation',
    title: 'Time limits for claims',
    citation: 'Limitation Act 1980, ss.5, 8',
    keywords: ['limitation', 'time limit', 'claims period', 'deed', 'warranty period'],
    summary:
      'In England & Wales, claims for breach of a simple contract must usually be brought within 6 years of the breach, and 12 years for a contract executed as a deed. Contracts can shorten these periods, subject to reasonableness where UCTA applies.',
  },
  {
    id: 'consumer-terms',
    title: 'Unfair terms in consumer contracts',
    citation: 'Consumer Rights Act 2015, Part 2',
    keywords: ['consumer', 'individual', 'customer', 'unfair', 'b2c'],
    summary:
      'Where one party is a consumer (an individual acting outside their trade), terms that cause a significant imbalance to the consumer\'s detriment contrary to good faith are not binding, and terms must be transparent and prominent. This does not apply to business-to-business contracts.',
  },
]

export function searchUkLaw(query) {
  const q = query.toLowerCase()
  const words = q.split(/[^a-z0-9-]+/).filter((w) => w.length > 2)
  const ranked = UK_LAW.map((entry) => {
    const haystack = `${entry.title} ${entry.keywords.join(' ')}`.toLowerCase()
    const score = entry.keywords.reduce((s, k) => s + (q.includes(k) ? 3 : 0), 0) +
      words.reduce((s, w) => s + (haystack.includes(w) ? 1 : 0), 0)
    return { entry, score }
  }).sort((a, b) => b.score - a.score)
  const best = ranked[0]?.score ?? 0
  return ranked
    .filter((r) => r.score > 0 && r.score >= best / 2)
    .slice(0, 3)
    .map(({ entry }) => ({ id: entry.id, title: entry.title, citation: entry.citation, summary: entry.summary }))
}
