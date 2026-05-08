import { useState, useEffect, useRef } from 'react';

export default function DataSimulation() {
  const [activeTab, setActiveTab] = useState<'flow' | 'card' | 'split'>('flow');
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) e.target.classList.add('visible'); }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="data" ref={ref} className="section-card bg-white py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="text-sm font-semibold text-blue-600 uppercase tracking-widest">Section 04</span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-2 mb-4">Data & Simulation</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 rounded-full" />
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-8 bg-slate-100 rounded-xl p-1 max-w-lg mx-auto">
          {[
            { key: 'flow' as const, label: 'Generation Flow' },
            { key: 'card' as const, label: 'Data Card' },
            { key: 'split' as const, label: 'Train/Val/Test' },
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-medium transition-all ${activeTab === tab.key ? 'bg-white shadow text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'flow' && (
          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 md:p-8">
            <svg viewBox="0 0 960 380" className="w-full" fontFamily="system-ui, sans-serif">
              <defs>
                <marker id="arrow2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#64748b" />
                </marker>
                <filter id="ds" x="-5%" y="-5%" width="110%" height="110%">
                  <feDropShadow dx="0" dy="1" stdDeviation="2" floodOpacity="0.08" />
                </filter>
              </defs>

              {/* Simulator */}
              <rect x="10" y="140" width="160" height="80" rx="12" fill="#1e3a5f" filter="url(#ds)" />
              <text x="90" y="170" fill="white" fontSize="14" fontWeight="700" textAnchor="middle">Simulator</text>
              <text x="90" y="190" fill="#94a3b8" fontSize="11" textAnchor="middle">High-fidelity 6-DOF</text>
              <text x="90" y="205" fill="#94a3b8" fontSize="11" textAnchor="middle">Mach 3–20 dynamics</text>

              {/* Arrow to outputs */}
              <line x1="170" y1="165" x2="240" y2="80" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#arrow2)" />
              <line x1="170" y1="195" x2="240" y2="260" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#arrow2)" />

              {/* Range-Doppler */}
              <rect x="240" y="30" width="200" height="100" rx="12" fill="#0f766e" filter="url(#ds)" />
              <text x="340" y="60" fill="white" fontSize="14" fontWeight="700" textAnchor="middle">Range-Doppler Map</text>
              <text x="340" y="80" fill="#99f6e4" fontSize="10" textAnchor="middle">Radar return simulation</text>
              <text x="340" y="95" fill="#99f6e4" fontSize="10" textAnchor="middle">CFAR target insertion</text>
              <text x="340" y="110" fill="#99f6e4" fontSize="10" textAnchor="middle">Clutter + noise models</text>

              {/* IR/EO */}
              <rect x="240" y="210" width="200" height="100" rx="12" fill="#7c3aed" filter="url(#ds)" />
              <text x="340" y="240" fill="white" fontSize="14" fontWeight="700" textAnchor="middle">IR / EO Frames</text>
              <text x="340" y="260" fill="#c4b5fd" fontSize="10" textAnchor="middle">Thermal signature rendering</text>
              <text x="340" y="275" fill="#c4b5fd" fontSize="10" textAnchor="middle">Atmospheric effects</text>
              <text x="340" y="290" fill="#c4b5fd" fontSize="10" textAnchor="middle">Background scene compositing</text>

              {/* Augmentation */}
              <rect x="520" y="120" width="180" height="100" rx="12" fill="#ea580c" filter="url(#ds)" />
              <text x="610" y="150" fill="white" fontSize="14" fontWeight="700" textAnchor="middle">Augmentation</text>
              <text x="610" y="170" fill="#fed7aa" fontSize="10" textAnchor="middle">Geometric transforms</text>
              <text x="610" y="185" fill="#fed7aa" fontSize="10" textAnchor="middle">Noise injection (SNR sweep)</text>
              <text x="610" y="200" fill="#fed7aa" fontSize="10" textAnchor="middle">Domain randomization</text>

              <line x1="440" y1="80" x2="520" y2="150" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#arrow2)" />
              <line x1="440" y1="260" x2="520" y2="190" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#arrow2)" />

              {/* Train/Val/Test */}
              <rect x="780" y="100" width="160" height="140" rx="12" fill="#16a34a" filter="url(#ds)" />
              <text x="860" y="130" fill="white" fontSize="14" fontWeight="700" textAnchor="middle">Dataset Split</text>
              <text x="860" y="155" fill="#bbf7d0" fontSize="12" textAnchor="middle" fontWeight="600">Train: 70%</text>
              <text x="860" y="175" fill="#bbf7d0" fontSize="12" textAnchor="middle" fontWeight="600">Val: 15%</text>
              <text x="860" y="195" fill="#bbf7d0" fontSize="12" textAnchor="middle" fontWeight="600">Test: 15%</text>
              <text x="860" y="218" fill="#bbf7d0" fontSize="10" textAnchor="middle">Stratified by Mach</text>
              <text x="860" y="232" fill="#bbf7d0" fontSize="10" textAnchor="middle">&amp; clutter regime</text>

              <line x1="700" y1="170" x2="780" y2="170" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#arrow2)" />

              {/* Noise/Clutter models box */}
              <rect x="30" y="280" width="170" height="80" rx="10" fill="none" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4,3" />
              <text x="115" y="305" fill="#64748b" fontSize="11" fontWeight="600" textAnchor="middle">Noise & Clutter</text>
              <text x="115" y="322" fill="#94a3b8" fontSize="10" textAnchor="middle">Rayleigh, Weibull</text>
              <text x="115" y="337" fill="#94a3b8" fontSize="10" textAnchor="middle">K-distributed, Log-normal</text>
              <text x="115" y="352" fill="#94a3b8" fontSize="10" textAnchor="middle">Weather, terrain clutter</text>
              <line x1="115" y1="280" x2="115" y2="220" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4,3" markerEnd="url(#arrow2)" />
            </svg>
            <div className="flex flex-wrap gap-4 mt-4 pt-4 border-t border-slate-200">
              {[
                { color: '#1e3a5f', label: 'Simulator' },
                { color: '#0f766e', label: 'Radar Data' },
                { color: '#7c3aed', label: 'IR/EO Data' },
                { color: '#ea580c', label: 'Augmentation' },
                { color: '#16a34a', label: 'Final Dataset' },
              ].map(l => (
                <div key={l.label} className="flex items-center gap-2 text-sm">
                  <span className="w-3 h-3 rounded" style={{ backgroundColor: l.color }} />
                  <span className="text-slate-600">{l.label}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-400 mt-2">Figure 2: Synthetic data generation pipeline — from high-fidelity 6-DOF simulation to training-ready dataset.</p>
          </div>
        )}

        {activeTab === 'card' && (
          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 md:p-8">
            <h3 className="text-xl font-bold text-slate-900 mb-6">📊 Data Card</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { category: 'Radar Parameters', items: [
                  ['Sampling Rate', '5–20 kHz PRF'],
                  ['Carrier Frequency', '10 GHz (X-band)'],
                  ['Range Resolution', '15 m'],
                  ['Velocity Resolution', '~25 m/s'],
                  ['Range Bins', '256'],
                  ['Doppler Bins', '128'],
                ]},
                { category: 'IR/EO Parameters', items: [
                  ['IR Band', 'MWIR (3–5 μm)'],
                  ['EO Resolution', '1920 × 1080'],
                  ['IR Resolution', '640 × 512'],
                  ['Frame Rate', '30–60 fps'],
                  ['Dynamic Range', '14-bit'],
                  ['FOV', '2° × 2° (narrow) to 30° × 30° (wide)'],
                ]},
                { category: 'Target Parameters', items: [
                  ['Speed Range', 'Mach 3 – Mach 20'],
                  ['Acceleration Range', '1–50 g'],
                  ['RCS Range', '0.001 – 1.0 m²'],
                  ['Maneuver Models', 'CV, CA, Coordinated Turn'],
                  ['Trajectory Types', 'Ballistic, Cruising, Terminal'],
                  ['Total Trajectories', '50,000+'],
                ]},
                { category: 'Environment', items: [
                  ['SNR Range', '5 – 30 dB'],
                  ['Clutter Types', 'Rayleigh, Weibull, K-dist'],
                  ['Weather Models', 'Clear, Rain, Fog'],
                  ['Terrain Types', 'Flat, Urban, Mountainous'],
                  ['Augmentations', 'Flip, Rotate, Noise, Blur'],
                  ['Total Samples', '~500K frames'],
                ]},
              ].map(section => (
                <div key={section.category} className="bg-white rounded-xl border border-slate-200 p-5">
                  <h4 className="font-semibold text-slate-800 mb-3 text-sm uppercase tracking-wider">{section.category}</h4>
                  <div className="space-y-2">
                    {section.items.map(([key, val]) => (
                      <div key={key} className="flex justify-between text-sm">
                        <span className="text-slate-500">{key}</span>
                        <span className="font-mono text-slate-800">{val}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'split' && (
          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 md:p-8">
            <h3 className="text-xl font-bold text-slate-900 mb-6">📈 Train / Validation / Test Split</h3>
            <div className="space-y-6">
              {/* Split bar */}
              <div>
                <div className="flex justify-between text-sm text-slate-600 mb-2">
                  <span>Overall Split Ratio</span>
                  <span>350K / 75K / 75K samples</span>
                </div>
                <div className="h-10 rounded-lg overflow-hidden flex">
                  <div className="bg-blue-500 flex items-center justify-center text-white font-semibold text-sm" style={{ width: '70%' }}>Train — 70%</div>
                  <div className="bg-amber-500 flex items-center justify-center text-white font-semibold text-sm" style={{ width: '15%' }}>Val — 15%</div>
                  <div className="bg-red-500 flex items-center justify-center text-white font-semibold text-sm" style={{ width: '15%' }}>Test — 15%</div>
                </div>
              </div>

              {/* Stratification details */}
              <div className="grid md:grid-cols-3 gap-4">
                {[
                  { title: 'By Speed Regime', items: [
                    ['Mach 3–7', '40%'],
                    ['Mach 7–12', '35%'],
                    ['Mach 12–20', '25%'],
                  ]},
                  { title: 'By Clutter Level', items: [
                    ['Low (SNR > 20 dB)', '30%'],
                    ['Medium (10–20 dB)', '45%'],
                    ['High (SNR < 10 dB)', '25%'],
                  ]},
                  { title: 'By Sensor Mix', items: [
                    ['Radar Only', '35%'],
                    ['EO/IR Only', '25%'],
                    ['Both (Fusion)', '40%'],
                  ]},
                ].map(group => (
                  <div key={group.title} className="bg-white rounded-xl border border-slate-200 p-4">
                    <h4 className="font-semibold text-slate-700 text-sm mb-3">{group.title}</h4>
                    {group.items.map(([label, pct]) => (
                      <div key={label} className="flex items-center gap-3 mb-2">
                        <span className="text-xs text-slate-500 w-32">{label}</span>
                        <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-blue-400 rounded-full" style={{ width: pct }} />
                        </div>
                        <span className="text-xs font-mono text-slate-600">{pct}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-800">
                <strong>Note:</strong> No trajectory overlap between splits. Test trajectories are held-out entirely — different initial conditions and maneuver sequences. This prevents data leakage through temporal correlation.
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
