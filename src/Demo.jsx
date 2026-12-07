import { Heading } from './components.jsx'
import Results from './ResultsPreview.jsx'

const background = 'Built an analytics dashboard and interviewed five students to learn where they got stuck. I want to work on product discovery and learn how teams decide what to build.'
const description = 'Build an analytics dashboard. Help with product discovery by interviewing users. Applicants must graduate in 2027.'
const opportunity = {
  id: 'rolefit-sample-product-intern',
  sample: true,
  title: 'Product Intern',
  company: 'Juniper Labs (fictional)',
  location: 'Toronto',
  description,
  status: 'Considering',
  notes: '',
  analysis: {
    summary: 'Your dashboard project lines up with the work. You also have a useful example of interviewing users. Ask how much of the internship is spent on discovery.',
    overall: 80,
    coveredWeight: 100,
    scores: { skills: { score: 90, weight: 35 }, experience: { score: 60, weight: 30 }, career: { score: 90, weight: 35 } },
    skills: { confidence: 'high', explanation: 'You’ve built the kind of dashboard the posting describes.',
      evidence: [{ profile: 'Built an analytics dashboard', posting: 'Build an analytics dashboard' }], gaps: [] },
    experience: { confidence: 'medium', explanation: 'You’ve interviewed users. The profile gives limited detail on what changed afterward.',
      evidence: [{ profile: 'interviewed five students', posting: 'interviewing users' }], gaps: ['Explain how the interviews influenced a decision.'] },
    career: { confidence: 'high', explanation: 'The role includes the kind of discovery work you want to learn.',
      evidence: [{ profile: 'I want to work on product discovery', posting: 'Help with product discovery' }], gaps: [] },
    eligibility: [{ requirement: 'Graduation window', status: 'Verify', evidence: 'The posting requires graduation in 2027. The sample profile doesn’t give a graduation date.' }],
    recommendations: ['Lead with the dashboard project and describe one decision you made after talking to students.', 'Ask how the team divides time between dashboard work and product discovery.'],
  },
}

export default function Demo({ save, items }) {
  const saved = items.some((item) => item.id === sampleId)
  return <div className="stack">
    <Heading title="Try RoleFit with sample data">Walk through a fictional internship and see what you’d check before applying.</Heading>
    <div className="card stack">
      <p><strong>Sample assessment.</strong> This walkthrough uses a prepared result and makes no OpenAI request.</p>
      <details><summary>Sample profile</summary><p>{background}</p></details>
      <details><summary>Sample posting · {opportunity.title}</summary><p>{description}</p></details>
      <div className="actions">
        {saved ? <a className="button primary" href={'#opportunities/' + opportunity.id}>Open saved sample</a>
          : <button className="primary" onClick={() => save({ ...opportunity, dateAdded: new Date().toISOString() })}>Save sample role</button>}
        <a href="#opportunities">View saved opportunities</a>
      </div>
    </div>
    <Results analysis={opportunity.analysis} />
  </div>
}

const sampleId = opportunity.id
