import { useEffect, useMemo, useState } from 'react';

type Challenge = {
  id: string;
  label: string;
  title: string;
  summary: string;
  cause: string;
  action: string;
  outcome: string;
};

type Metric = {
  label: string;
  value: number;
  suffix: string;
  note: string;
};

const challengeCards: Challenge[] = [
  {
    id: 'water',
    label: 'Water loss',
    title: 'Irrigation that wastes water and time',
    summary:
      'Keep moisture on target with zone-level recommendations, rainfall forecasts, and field-by-field watering schedules.',
    cause: 'Soil conditions change faster than manual irrigation schedules can keep up.',
    action: 'Switch on adaptive irrigation timing and water only the zones that need it.',
    outcome: 'Lower water use, healthier roots, and fewer yield dips during hot spells.',
  },
  {
    id: 'pests',
    label: 'Pest pressure',
    title: 'Crops under attack before problems are visible',
    summary:
      'Spot pest risk early with image-based scouting, outbreak alerts, and treatment guidance tailored to the crop.',
    cause: 'Manual scouting often misses the first wave of damage across large fields.',
    action: 'Use image capture, threshold alerts, and treatment plans by crop stage.',
    outcome: 'Earlier intervention, lower chemical cost, and less crop loss.',
  },
  {
    id: 'prices',
    label: 'Price swings',
    title: 'Harvest sold at the wrong time',
    summary:
      'Track market signals, storage options, and local demand so farmers can sell with better timing and confidence.',
    cause: 'Market prices move quickly while many farmers only see yesterday’s numbers.',
    action: 'Monitor live price ranges and trigger sell-or-hold recommendations.',
    outcome: 'More stable income and stronger bargaining power at the mandi.',
  },
  {
    id: 'storage',
    label: 'Post-harvest waste',
    title: 'Harvest loss after the field is done',
    summary:
      'Reduce spoilage with storage reminders, transport coordination, and simple quality tracking from farm to buyer.',
    cause: 'Delays, humidity, and poor handling quietly eat into margins after harvest.',
    action: 'Coordinate pickup, storage, and quality checks from one workflow.',
    outcome: 'Less spoilage, faster dispatch, and better grade retention.',
  },
];

const metrics: Metric[] = [
  { label: 'Water saved', value: 38, suffix: '%', note: 'with adaptive irrigation schedules' },
  { label: 'Early pest alerts', value: 72, suffix: 'h', note: 'before visible damage spreads' },
  { label: 'Post-harvest waste cut', value: 26, suffix: '%', note: 'through coordinated logistics' },
  { label: 'Faster selling decisions', value: 4, suffix: 'x', note: 'using market timing signals' },
];

const features = [
  {
    title: 'Field intelligence',
    copy: 'Combine crop data, weather, and scouting notes into one live dashboard built for quick decisions.',
  },
  {
    title: 'Smart recommendations',
    copy: 'Turn noisy farm data into practical actions for watering, spraying, harvesting, and storage.',
  },
  {
    title: 'Community channels',
    copy: 'Share localized alerts, co-op demand, and best practices across growers in the same region.',
  },
  {
    title: 'Mobile-first workflows',
    copy: 'Designed for field use with offline-friendly screens, large touch targets, and low-bandwidth layouts.',
  },
];

const steps = [
  'Capture the current field condition with a phone, sensor, or manual check-in.',
  'The system compares crop stage, weather, and market context in real time.',
  'You get a short recommendation instead of a generic report.',
  'Actions are tracked so the next decision gets smarter than the last one.',
];

const liveSignals = [
  'Rain chance rising in the north block',
  'Leaf-scan confidence improved to 96%',
  'Mandi price trend turning upward',
  'Irrigation queue optimized for dusk',
  'Storage humidity under target threshold',
];

function useProgressiveNumber(target: number, active: boolean) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) {
      setValue(0);
      return;
    }

    const duration = 900;
    const startTime = performance.now();

    const frame = (time: number) => {
      const progress = Math.min((time - startTime) / duration, 1);
      setValue(Math.round(target * progress));

      if (progress < 1) {
        requestAnimationFrame(frame);
      }
    };

    requestAnimationFrame(frame);
  }, [active, target]);

  return value;
}

function MetricCard({ metric, active }: { metric: Metric; active: boolean }) {
  const animatedValue = useProgressiveNumber(metric.value, active);

  return (
    <article className="metric-card">
      <strong>
        {animatedValue}
        {metric.suffix}
      </strong>
      <span>{metric.label}</span>
      <p>{metric.note}</p>
    </article>
  );
}

function App() {
  const [selectedChallenge, setSelectedChallenge] = useState(challengeCards[0].id);
  const [heroPhraseIndex, setHeroPhraseIndex] = useState(0);
  const [signalIndex, setSignalIndex] = useState(0);
  const [isMetricsVisible, setIsMetricsVisible] = useState(false);
  const [heroGlow, setHeroGlow] = useState({ x: 50, y: 50 });

  const heroPhrases = useMemo(
    () => ['save water', 'detect pests early', 'sell at better prices', 'reduce post-harvest loss'],
    [],
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroPhraseIndex((current) => (current + 1) % heroPhrases.length);
    }, 2800);

    return () => window.clearInterval(timer);
  }, [heroPhrases.length]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSignalIndex((current) => (current + 1) % liveSignals.length);
    }, 2200);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const section = document.querySelector<HTMLElement>('[data-observe="metrics"]');
    if (!section) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsMetricsVisible(true);
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const selected = challengeCards.find((challenge) => challenge.id === selectedChallenge) ?? challengeCards[0];

  const handleHeroMove = (event: React.PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    setHeroGlow({
      x: Math.max(0, Math.min(100, x)),
      y: Math.max(0, Math.min(100, y)),
    });
  };

  return (
    <div className="page-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="ambient ambient-three" />

      <header className="topbar">
        <div>
          <p className="brand">AgriNova</p>
          <p className="brand-subtitle">Smarter farming for every acre</p>
        </div>
        <nav className="topnav" aria-label="Primary">
          <a href="#problems">Problems</a>
          <a href="#workflow">Workflow</a>
          <a href="#results">Results</a>
        </nav>
      </header>

      <main>
        <section className="hero" onPointerMove={handleHeroMove} style={{ ['--glow-x' as string]: `${heroGlow.x}%`, ['--glow-y' as string]: `${heroGlow.y}%` }}>
          <div className="hero-orb hero-orb-one" />
          <div className="hero-orb hero-orb-two" />
          <div className="hero-copy">
            <span className="eyebrow">AI-powered farm operations</span>
            <h1>
              Help farmers <span className="hero-highlight">{heroPhrases[heroPhraseIndex]}</span> with one smart
              platform.
            </h1>
            <p className="hero-text">
              AgriNova turns weather, field data, pest signals, and market movement into clear actions that help
              growers protect crop value from sowing to sale.
            </p>
            <div className="hero-actions">
              <a className="primary-action" href="#problems">
                Explore solutions
              </a>
              <a className="secondary-action" href="#results">
                See outcomes
              </a>
            </div>

            <div className="hero-pill-row" aria-label="Key capabilities">
              <span>Smart irrigation</span>
              <span>Early pest alerts</span>
              <span>Market timing</span>
            </div>

            <div className="live-strip" aria-live="polite">
              <span className="live-dot" />
              <strong>Live signal</strong>
              <p>{liveSignals[signalIndex]}</p>
            </div>
          </div>

          <div className="hero-dashboard" aria-label="Farm intelligence preview">
            <div className="dashboard-top">
              <div>
                <p className="dashboard-label">Today’s field pulse</p>
                <h2>Live recommendations for a 120-acre mixed farm</h2>
              </div>
              <div className="status-chip">Operational</div>
            </div>

            <div className="dashboard-grid">
              <article className="dashboard-card wide">
                <p>Next irrigation window</p>
                <strong>05:40 - 06:20</strong>
                <span>Moisture is dropping faster in the south block.</span>
              </article>
              <article className="dashboard-card">
                <p>Pest risk</p>
                <strong>Low</strong>
                <span>Scout the upper ridge in 18 hours.</span>
              </article>
              <article className="dashboard-card">
                <p>Sell signal</p>
                <strong>Hold</strong>
                <span>Market trend favors waiting two more days.</span>
              </article>
            </div>

            <div className="signal-bar">
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>

            <div className="dashboard-microfeed" aria-label="Operational snapshot">
              <div>
                <span>Field scan</span>
                <strong>3 zones updated</strong>
              </div>
              <div>
                <span>Alerts</span>
                <strong>2 actions pending</strong>
              </div>
              <div>
                <span>Confidence</span>
                <strong>Very high</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="problem-section" id="problems">
          <div className="section-heading">
            <span className="eyebrow">What farmers are fighting</span>
            <h2>One interface for the problems that reduce yield and income.</h2>
          </div>

          <div className="challenge-layout">
            <div className="challenge-list" role="tablist" aria-label="Farm challenges">
              {challengeCards.map((challenge) => (
                <button
                  key={challenge.id}
                  className={`challenge-card ${selectedChallenge === challenge.id ? 'selected' : ''}`}
                  onClick={() => setSelectedChallenge(challenge.id)}
                  role="tab"
                  aria-selected={selectedChallenge === challenge.id}
                  type="button"
                >
                  <span>{challenge.label}</span>
                  <strong>{challenge.title}</strong>
                </button>
              ))}
            </div>

              <article className="challenge-detail challenge-gradient">
              <p className="detail-label">Focused support</p>
              <h3>{selected.title}</h3>
              <p className="detail-summary">{selected.summary}</p>

              <div className="detail-grid">
                <div>
                  <span>Why it happens</span>
                  <strong>{selected.cause}</strong>
                </div>
                <div>
                  <span>Recommended action</span>
                  <strong>{selected.action}</strong>
                </div>
                <div>
                  <span>Expected outcome</span>
                  <strong>{selected.outcome}</strong>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="metrics-section" id="results" data-observe="metrics">
          <div className="section-heading compact">
            <span className="eyebrow">Results that matter</span>
            <h2>Numbers that show how better decisions compound across the season.</h2>
          </div>

          <div className="metrics-grid">
            {metrics.map((metric) => (
              <MetricCard key={metric.label} metric={metric} active={isMetricsVisible} />
            ))}
          </div>
        </section>

        <section className="workflow-section" id="workflow">
          <div className="section-heading compact">
            <span className="eyebrow">How it works</span>
            <h2>Simple enough for the field, advanced enough for real operations.</h2>
          </div>

          <div className="workflow-grid">
            {steps.map((step, index) => (
              <article className="workflow-card" key={step}>
                <span>0{index + 1}</span>
                <p>{step}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="features-section">
          <div className="section-heading compact">
            <span className="eyebrow">Built for modern agriculture</span>
            <h2>Tools that feel like a control room, not another complicated app.</h2>
          </div>

          <div className="features-grid">
            {features.map((feature) => (
              <article className="feature-card" key={feature.title}>
                <h3>{feature.title}</h3>
                <p>{feature.copy}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer-cta">
        <div>
          <span className="eyebrow">Ready to launch?</span>
          <h2>Give your farming audience a page that shows clear value in seconds.</h2>
        </div>
        <a className="primary-action" href="mailto:hello@agrinova.example">
          Start the conversation
        </a>
      </footer>
    </div>
  );
}

export default App;
