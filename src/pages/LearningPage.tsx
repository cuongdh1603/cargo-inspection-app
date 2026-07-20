import { PageHeader } from '../components/layout/PageHeader';

const topics = [
  {
    icon: 'pi-box',
    title: 'What is a ULD?',
    body: 'A Unit Load Device (ULD) is a container or pallet that lets airlines load baggage, cargo, and mail into an aircraft as pre-built units instead of loose pieces. This speeds up loading and keeps weight organized.',
  },
  {
    icon: 'pi-th-large',
    title: 'Common ULD types',
    body: 'AKE containers are small, igloo-shaped units common on narrow-body aircraft. DPE containers are taller. AAP and similar pallets are flat platforms covered with a net. Each has different inspection points.',
  },
  {
    icon: 'pi-lock',
    title: 'Why locks and restraint matter',
    body: 'A ULD is only safe to fly if it is fully secured. An unengaged locking point or a loose restraint net can let cargo shift during flight, which is why these are checked closely.',
  },
  {
    icon: 'pi-sitemap',
    title: 'Retake vs. review vs. rework',
    body: 'Retake means the photo itself could not be evaluated (for example, it was blurry). Manual review means the AI was not confident enough to decide. Rework means a physical issue was found that must be corrected before the ULD can pass.',
  },
  {
    icon: 'pi-users',
    title: 'Role of AI and human review',
    body: 'The simulated AI in this demo helps triage evidence quickly, but it does not make the final call alone. Low-confidence or serious findings are routed to a supervisor, who is accountable for the final decision.',
  },
];

export function LearningPage() {
  return (
    <div>
      <PageHeader
        title="Learning center"
        description="Short explanations for anyone new to ULD inspection concepts used in this demo."
      />
      <div className="grid">
        {topics.map((topic) => (
          <div key={topic.title} className="col-12 md:col-6">
            <div className="sf-surface h-full" style={{ padding: '1.1rem' }}>
              <i className={`pi ${topic.icon}`} style={{ color: 'var(--sf-blue)', fontSize: '1.3rem' }} />
              <div style={{ fontWeight: 700, marginTop: 8 }}>{topic.title}</div>
              <p className="sf-muted" style={{ fontSize: '0.85rem', marginTop: 6, lineHeight: 1.55 }}>
                {topic.body}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
