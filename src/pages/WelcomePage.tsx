import { Button } from 'primereact/button';
import { useNavigate } from 'react-router-dom';

const stages = [
  { icon: 'pi-id-card', title: 'Identify', text: 'Confirm the ULD code, type, and owner match the flight assignment.' },
  { icon: 'pi-check-square', title: 'Inspect', text: 'Work through a guided checklist and capture required evidence photos.' },
  { icon: 'pi-sparkles', title: 'Analyze', text: 'Photos upload in the background and a simulated AI reviews each one.' },
  { icon: 'pi-verified', title: 'Clear', text: 'A supervisor resolves open questions before the ULD is cleared to load.' },
];

const introCards = [
  {
    icon: 'pi-box',
    title: 'What is a ULD?',
    text: 'A Unit Load Device is a container or pallet used to load cargo and baggage into an aircraft efficiently and safely.',
  },
  {
    icon: 'pi-shield',
    title: 'Why inspection matters',
    text: 'A damaged panel, an unengaged lock, or a loose net can become a safety hazard in flight. Inspection catches issues before departure.',
  },
  {
    icon: 'pi-desktop',
    title: 'What this demo simulates',
    text: 'A simplified, browser-based version of capture, upload, AI review, and supervisor sign-off. No real aircraft rules are applied.',
  },
];

export function WelcomePage() {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100vh', background: 'var(--sf-bg)', color: 'var(--sf-text)' }}>
      <div style={{ maxWidth: 1040, margin: '0 auto', padding: '3rem 1.5rem' }}>
        <div className="sf-disclaimer mb-4">
          <i className="pi pi-info-circle mr-2" />
          Educational simulation only. This demo does not implement real airline operational rules
          and must not be used as a production safety system.
        </div>

        <div className="flex flex-column align-items-start gap-3" style={{ padding: '2rem 0' }}>
          <div className="flex align-items-center gap-2">
            <i className="pi pi-shield" style={{ color: 'var(--sf-green)', fontSize: '2rem' }} />
            <span style={{ fontWeight: 800, fontSize: '1.1rem' }}>ULD SafeFlow Demo</span>
          </div>
          <h1 style={{ fontSize: '2.4rem', fontWeight: 800, margin: 0, lineHeight: 1.15 }}>
            Learn how ULD inspection flows from capture to clearance.
          </h1>
          <p className="sf-muted" style={{ fontSize: '1.05rem', maxWidth: 620 }}>
            Walk through how an airline cargo team might inspect, photograph, submit, review, and
            approve Unit Load Devices before they are loaded onto an aircraft.
          </p>
          <Button label="Start demo" icon="pi pi-arrow-right" iconPos="right" size="large" onClick={() => navigate('/flights')} />
        </div>

        <div className="grid mt-4">
          {stages.map((stage, index) => (
            <div key={stage.title} className="col-12 sm:col-6 lg:col-3">
              <div className="sf-surface h-full" style={{ padding: '1.1rem' }}>
                <div className="flex align-items-center gap-2 mb-2">
                  <span
                    className="flex align-items-center justify-content-center"
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: '50%',
                      background: 'var(--sf-blue-bg)',
                      color: 'var(--sf-blue)',
                      fontWeight: 800,
                      fontSize: '0.8rem',
                    }}
                  >
                    {index + 1}
                  </span>
                  <i className={`pi ${stage.icon}`} style={{ color: 'var(--sf-blue)' }} />
                  <span style={{ fontWeight: 700 }}>{stage.title}</span>
                </div>
                <p className="sf-muted" style={{ fontSize: '0.82rem', margin: 0 }}>
                  {stage.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid mt-2">
          {introCards.map((card) => (
            <div key={card.title} className="col-12 md:col-4">
              <div className="sf-surface h-full" style={{ padding: '1.1rem' }}>
                <i className={`pi ${card.icon}`} style={{ color: 'var(--sf-green)', fontSize: '1.3rem' }} />
                <div style={{ fontWeight: 700, marginTop: 8 }}>{card.title}</div>
                <p className="sf-muted" style={{ fontSize: '0.85rem', marginTop: 4 }}>
                  {card.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-content-center mt-5">
          <Button label="Start demo" icon="pi pi-arrow-right" iconPos="right" onClick={() => navigate('/flights')} />
        </div>
      </div>
    </div>
  );
}
