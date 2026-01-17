import TweakDashboard from '@/components/TweakDashboard';

export default function HomePage() {
  return (
    <main>
      <div className="grid-background" aria-hidden />
      <div className="blur-glow blur-glow--primary" style={{ top: '15%', left: '20%', width: '420px', height: '420px' }} />
      <div className="blur-glow blur-glow--secondary" style={{ top: '65%', left: '80%', width: '360px', height: '360px' }} />

      <div className="page-shell">
        <div className="page-container">
          <section className="hero">
            <h1 className="hero-title">Ultimate FPS & Low Ping Playbook</h1>
            <p className="hero-subtitle">
              A curated checklist of high-impact tweaks for Ethernet and Wi-Fi competitors. Work through
              the categories, track your progress, and keep your rig tuned for zero-delay gunfights and
              buttery frametimes.
            </p>
            <div className="hero-metrics">
              <div className="hero-metric">
                <strong>+12%</strong>
                <span>Average frametime stability gain from power & scheduling tweaks.</span>
              </div>
              <div className="hero-metric">
                <strong>-8&nbsp;ms</strong>
                <span>Measured input latency reduction on Ethernet tuned stacks.</span>
              </div>
              <div className="hero-metric">
                <strong>3 Paths</strong>
                <span>Wired, Wi-Fi, and monitoring workflows ready to deploy.</span>
              </div>
            </div>
          </section>

          <TweakDashboard />
        </div>
      </div>
    </main>
  );
}
