import { useEffect, useRef } from 'react';

const ganttTasks = [
  { name: 'Literature Review & Sim Setup', start: 0, end: 2, color: '#3b82f6' },
  { name: 'Radar Baseline (Detect + Track)', start: 2, end: 4, color: '#0f766e' },
  { name: 'EO/IR Baseline', start: 4, end: 6, color: '#8b5cf6' },
  { name: 'Multi-Sensor Fusion', start: 6, end: 7, color: '#f97316' },
  { name: 'Edge Optimization & Quantization', start: 7, end: 8, color: '#ea580c' },
  { name: 'Real-Time Hardening & Safety', start: 8, end: 9, color: '#ef4444' },
  { name: 'Write-Up & Documentation', start: 9, end: 10, color: '#64748b' },
  { name: 'Submit & Review', start: 10, end: 11, color: '#475569' },
  { name: 'Demo & Final Presentation', start: 11, end: 12, color: '#22c55e' },
];

const monthLabels = ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8', 'M9', 'M10', 'M11', 'M12'];

export default function SupervisorDeck() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) e.target.classList.add('visible'); }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="supervisor" ref={ref} className="section-card bg-white py-24 print-section">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex items-center justify-between mb-8 no-print">
          <div>
            <span className="text-sm font-semibold text-blue-600 uppercase tracking-widest">Section 11</span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-2">Supervisor Deck</h2>
          </div>
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-blue-600/25"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            Print / PDF
          </button>
        </div>

        {/* Print header - only visible when printing */}
        <div className="print-only mb-8">
          <h1 className="text-3xl font-bold text-slate-900">AI Defense System — Supervisor Summary</h1>
          <p className="text-slate-600 mt-2">Edge-Deployed Perimeter & Airspace Situational Awareness</p>
          <div className="w-full h-px bg-slate-300 mt-4" />
        </div>

        <div className="space-y-8">
          {/* One-liner */}
          <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-2">Executive Summary</h3>
            <p className="text-slate-700 leading-relaxed">
              This project builds an <strong>edge-AI perimeter/airspace situational awareness system</strong> that detects and classifies high-speed aerial objects (simulated Mach 3–20), tracks with state estimation + uncertainty, fuses radar + IR/EO on-device, and produces real-time alerts with <strong>bounded latency (&lt;50 ms)</strong> and <strong>offline operation</strong>. All results are simulation-based; no operational deployment or targeting guidance is included.
            </p>
          </div>

          {/* Key Metrics */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-4">Key Metrics (Feature Fusion — Primary Configuration)</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Detection Pd', value: '0.93', sub: '@ FAR=0.01' },
                { label: 'AUC-ROC', value: '0.97', sub: 'Detection' },
                { label: 'MOTA', value: '76.4%', sub: 'Tracking' },
                { label: 'IDF1', value: '0.81', sub: 'Identity' },
                { label: 'Latency', value: '45 ms', sub: 'End-to-end' },
                { label: 'Jitter (±3σ)', value: '6.2 ms', sub: 'Determinism' },
                { label: 'Model Size', value: '1.7 MB', sub: 'INT8 Quantized' },
                { label: 'Power', value: '7.5 W', sub: 'Pi 4 + Coral TPU' },
              ].map(m => (
                <div key={m.label} className="bg-slate-50 rounded-xl p-4 border border-slate-200 text-center">
                  <div className="text-2xl font-bold text-blue-600">{m.value}</div>
                  <div className="text-xs font-semibold text-slate-700 mt-1">{m.label}</div>
                  <div className="text-xs text-slate-400">{m.sub}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Architecture diagram - compact */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-4">System Architecture (Compact)</h3>
            <div className="flex flex-wrap items-center gap-2 justify-center">
              {[
                { label: 'Radar', color: '#3b82f6' },
                { label: 'IR/EO', color: '#3b82f6' },
              ].map((s, i) => (
                <span key={i}>
                  <span className="inline-block px-3 py-1.5 rounded-lg text-white text-sm font-semibold" style={{ backgroundColor: s.color }}>{s.label}</span>
                  {i === 0 && <span className="mx-1 text-slate-400">+</span>}
                </span>
              ))}
              <span className="text-slate-400 mx-1">→</span>
              <span className="inline-block px-3 py-1.5 rounded-lg text-white text-sm font-semibold" style={{ backgroundColor: '#14b8a6' }}>Preproc</span>
              <span className="text-slate-400 mx-1">→</span>
              <span className="inline-block px-3 py-1.5 rounded-lg text-white text-sm font-semibold" style={{ backgroundColor: '#8b5cf6' }}>Detector</span>
              <span className="text-slate-400 mx-1">→</span>
              <span className="inline-block px-3 py-1.5 rounded-lg text-white text-sm font-semibold" style={{ backgroundColor: '#22c55e' }}>Tracker</span>
              <span className="text-slate-400 mx-1">→</span>
              <span className="inline-block px-3 py-1.5 rounded-lg text-white text-sm font-semibold" style={{ backgroundColor: '#f97316' }}>Fusion</span>
              <span className="text-slate-400 mx-1">→</span>
              <span className="inline-block px-3 py-1.5 rounded-lg text-white text-sm font-semibold" style={{ backgroundColor: '#ef4444' }}>Alert UI</span>
            </div>
          </div>

          {/* Gantt Timeline */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-4">12-Month Project Timeline</h3>
            <div className="overflow-x-auto">
              <svg viewBox="0 0 720 300" className="w-full min-w-[600px]" fontFamily="system-ui, sans-serif">
                {/* Month headers */}
                {monthLabels.map((m, i) => (
                  <g key={m}>
                    <text x={60 + i * 55} y="15" fill="#475569" fontSize="11" fontWeight="600" textAnchor="middle">{m}</text>
                    <line x1={60 + i * 55} y1="20" x2={60 + i * 55} y2="280" stroke="#e2e8f0" strokeWidth="0.5" />
                  </g>
                ))}

                {/* Task rows */}
                {ganttTasks.map((task, i) => {
                  const y = 35 + i * 27;
                  const x1 = 60 + task.start * 55;
                  const x2 = 60 + task.end * 55;
                  return (
                    <g key={task.name}>
                      <text x="55" y={y + 12} fill="#334155" fontSize="9" textAnchor="end" fontWeight="500">{task.name}</text>
                      <rect x={x1} y={y} width={x2 - x1} height="18" rx="4" fill={task.color} opacity="0.85" />
                      <text x={(x1 + x2) / 2} y={y + 13} fill="white" fontSize="8" textAnchor="middle" fontWeight="600">{task.name.split(' ')[0]}</text>
                    </g>
                  );
                })}

                {/* Current month indicator */}
                <line x1={60 + 6 * 55} y1="20" x2={60 + 6 * 55} y2="280" stroke="#ef4444" strokeWidth="2" strokeDasharray="4,3" />
                <text x={60 + 6 * 55} y="295" fill="#ef4444" fontSize="9" textAnchor="middle" fontWeight="600">← Current (M7)</text>
              </svg>
            </div>
            <p className="text-xs text-slate-400 mt-2">Figure 11: 12-month project Gantt chart — currently in Month 7 (Multi-Sensor Fusion phase).</p>
          </div>

          {/* Risk Assessment */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-4">Risk Assessment</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b-2 border-slate-300">
                    <th className="text-left py-2 px-3 font-semibold text-slate-700">Risk</th>
                    <th className="text-center py-2 px-3 font-semibold text-slate-700">Likelihood</th>
                    <th className="text-center py-2 px-3 font-semibold text-slate-700">Impact</th>
                    <th className="text-left py-2 px-3 font-semibold text-slate-700">Mitigation</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Sim-to-real gap', 'Medium', 'High', 'High-fidelity sim; validate on real hardware when available'],
                    ['Latency budget breach', 'Low', 'High', 'Fallback to Tiny CNN; deterministic pipeline; watchdog timer'],
                    ['Edge hardware failure', 'Low', 'Medium', 'Dual-platform support (Pi + Jetson); graceful degradation'],
                    ['Fusion accuracy', 'Medium', 'Medium', 'Ablation studies; late fusion as fallback; robust PDA'],
                    ['Dataset bias', 'Medium', 'Medium', 'Domain randomization; OOD testing; data card transparency'],
                    ['Scope creep', 'Medium', 'Low', 'Strict scope document; no targeting, no acoustic, no cert'],
                  ].map(([risk, like, impact, mitigation]) => (
                    <tr key={risk} className="border-b border-slate-200">
                      <td className="py-2 px-3 font-medium text-slate-800">{risk}</td>
                      <td className="py-2 px-3 text-center">
                        <span className={`px-2 py-0.5 rounded text-xs font-semibold ${like === 'High' ? 'bg-red-100 text-red-700' : like === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}>
                          {like}
                        </span>
                      </td>
                      <td className="py-2 px-3 text-center">
                        <span className={`px-2 py-0.5 rounded text-xs font-semibold ${impact === 'High' ? 'bg-red-100 text-red-700' : impact === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}>
                          {impact}
                        </span>
                      </td>
                      <td className="py-2 px-3 text-slate-600 text-xs">{mitigation}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Success Criteria */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-4">Success Criteria</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { criterion: 'Pd ≥ 0.90 at FAR ≤ 0.01', status: '✓ Met', current: 'Pd = 0.93', color: 'green' },
                { criterion: 'MOTA ≥ 70%', status: '✓ Met', current: 'MOTA = 76.4%', color: 'green' },
                { criterion: 'End-to-end latency < 50 ms', status: '✓ Met', current: '45 ms (P99)', color: 'green' },
                { criterion: 'Offline operation (no cloud)', status: '✓ Met', current: 'Fully edge-deployed', color: 'green' },
                { criterion: 'Model size < 50 MB', status: '✓ Met', current: '1.7 MB (INT8)', color: 'green' },
                { criterion: 'Power < 10 W', status: '✓ Met', current: '7.5 W (Pi 4+TPU)', color: 'green' },
                { criterion: 'Human-in-the-loop for CRITICAL', status: '✓ Met', current: 'Implemented + audited', color: 'green' },
                { criterion: 'Reproducible experiments', status: '◐ In Progress', current: 'Configs + data card ready', color: 'yellow' },
              ].map(s => (
                <div key={s.criterion} className={`flex items-center gap-3 p-3 rounded-lg border ${s.color === 'green' ? 'bg-green-50 border-green-200' : 'bg-yellow-50 border-yellow-200'}`}>
                  <span className={`text-lg ${s.color === 'green' ? 'text-green-600' : 'text-yellow-600'}`}>{s.status.split(' ')[0]}</span>
                  <div>
                    <div className="text-sm font-medium text-slate-800">{s.criterion}</div>
                    <div className="text-xs text-slate-500">{s.current}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Deliverables */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-4">Key Deliverables</h3>
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <h4 className="font-semibold text-slate-800 mb-2">Software</h4>
                <ul className="space-y-1 text-slate-600 text-xs">
                  <li>▸ Trained models (all 3 architectures)</li>
                  <li>▸ Edge deployment pipeline (TFLite + TensorRT)</li>
                  <li>▸ Simulation framework (6-DOF + sensor models)</li>
                  <li>▸ Operator UI with audit logging</li>
                  <li>▸ Configuration files for all experiments</li>
                </ul>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <h4 className="font-semibold text-slate-800 mb-2">Documentation</h4>
                <ul className="space-y-1 text-slate-600 text-xs">
                  <li>▸ Data card with full parameter listing</li>
                  <li>▸ Model cards for each architecture</li>
                  <li>▸ Evaluation report with all metrics</li>
                  <li>▸ Ablation study report</li>
                  <li>▸ Safety assessment & audit log spec</li>
                </ul>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <h4 className="font-semibold text-slate-800 mb-2">Hardware</h4>
                <ul className="space-y-1 text-slate-600 text-xs">
                  <li>▸ Pi 4 + Coral TPU demo kit</li>
                  <li>▸ Jetson Nano alternative config</li>
                  <li>▸ Performance profiling reports</li>
                  <li>▸ Power measurement data</li>
                  <li>▸ Thermal characterization</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
