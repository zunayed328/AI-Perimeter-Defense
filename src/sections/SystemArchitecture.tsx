import { useState, useEffect, useRef } from 'react';

const modules = [
  { id: 'radar', label: 'Radar Sensor', color: '#3b82f6', layer: 'sensor', desc: 'Simulated pulsed radar producing range-Doppler maps. Parameters: X-band, 10 GHz, PRF 5–20 kHz, range resolution 15 m, velocity resolution ~25 m/s.', details: ['X-band pulsed radar simulation', 'Range-Doppler map generation', 'Configurable SNR (5–30 dB)', 'Clutter models: Rayleigh, Weibull, K-distributed'] },
  { id: 'ireo', label: 'IR / EO Sensor', color: '#3b82f6', layer: 'sensor', desc: 'Simulated mid-wave IR and electro-optical cameras. Thermal signatures mapped to Mach regime; EO provides shape context for classification.', details: ['MWIR (3–5 μm) + visible EO', 'Frame rate: 30–60 fps', 'Resolution: 640×512 (IR), 1920×1080 (EO)', 'Atmospheric attenuation model'] },
  { id: 'preproc', label: 'Edge Preprocessing', color: '#14b8a6', layer: 'preproc', desc: 'On-device signal conditioning: CFAR detection, STAP clutter suppression, IR NUC, image registration. Outputs normalized feature tensors.', details: ['CFAR (CA-CFAR, OS-CFAR)', 'STAP clutter suppression', 'IR non-uniformity correction', 'Sensor registration & alignment'] },
  { id: 'detector', label: 'AI Detector', color: '#8b5cf6', layer: 'ai', desc: 'Tiny CNN / MobileViT / hybrid CNN+Transformer models. Detects objects in range-Doppler maps and IR/EO frames. Outputs bounding boxes + class + confidence.', details: ['Tiny CNN (50K params)', 'MobileViT-XS (1.3M params)', 'Hybrid CNN+Transformer (800K params)', 'INT8 quantized for edge'] },
  { id: 'tracker', label: 'Tracker (EKF/UKF)', color: '#22c55e', layer: 'tracker', desc: 'Extended/Unscented Kalman Filter with IMM maneuver models. Maintains track state (position, velocity, acceleration) with covariance.', details: ['EKF for linear-ish regimes', 'UKF for strong nonlinearities', 'IMM: 3 models (CV, CA, CT)', 'Track management: init, update, delete'] },
  { id: 'fusion', label: 'Sensor Fusion', color: '#f97316', layer: 'fusion', desc: 'Late fusion (decision-level) and feature-level fusion variants. Combines radar track state with IR/EO classification via probabilistic association.', details: ['Late fusion: track-to-track', 'Feature fusion: concatenated embeddings', 'Probabilistic data association', 'Uncertainty-weighted combination'] },
  { id: 'decision', label: 'Decision Engine', color: '#ef4444', layer: 'decision', desc: 'Rule-based and learned threat classification. Escalation levels: SAFE → ATTENTION → WARNING → CRITICAL. Human-in-the-loop gating on all CRITICAL alerts.', details: ['Multi-level threat classification', 'Rule + ML hybrid decisions', 'HITL gating for CRITICAL', 'Configurable thresholds per threat class'] },
  { id: 'alert', label: 'Alert UI', color: '#ef4444', layer: 'decision', desc: 'Operator display showing fused tracks, threat levels, confidence intervals, and recommended actions. Includes audit trail and replay.', details: ['Real-time track display', 'Threat level indicators', 'Confidence interval visualization', 'Audit log and replay capability'] },
];

const layers = [
  { name: 'Sensor', color: '#3b82f6', ids: ['radar', 'ireo'] },
  { name: 'Preprocessing', color: '#14b8a6', ids: ['preproc'] },
  { name: 'AI', color: '#8b5cf6', ids: ['detector'] },
  { name: 'Tracking', color: '#22c55e', ids: ['tracker'] },
  { name: 'Fusion', color: '#f97316', ids: ['fusion'] },
  { name: 'Decision', color: '#ef4444', ids: ['decision', 'alert'] },
];

export default function SystemArchitecture() {
  const [selected, setSelected] = useState<string | null>(null);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) e.target.classList.add('visible'); }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const selectedModule = modules.find(m => m.id === selected);

  return (
    <section id="architecture" ref={ref} className="section-card bg-slate-50 py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="text-sm font-semibold text-blue-600 uppercase tracking-widest">Section 03</span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-2 mb-4">System Architecture</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 rounded-full" />
          <p className="text-slate-600 max-w-2xl mx-auto">Click any module in the diagram to explore its role, parameters, and design decisions.</p>
        </div>

        {/* SVG Block Diagram */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 md:p-8 mb-8 overflow-x-auto">
          <svg viewBox="0 0 1000 320" className="w-full min-w-[700px]" fontFamily="system-ui, sans-serif">
            <defs>
              {layers.map(l => (
                <linearGradient key={l.name} id={`grad-${l.name}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={l.color} stopOpacity="0.15" />
                  <stop offset="100%" stopColor={l.color} stopOpacity="0.05" />
                </linearGradient>
              ))}
              <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#94a3b8" />
              </marker>
              <filter id="shadow" x="-5%" y="-5%" width="110%" height="110%">
                <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.1" />
              </filter>
            </defs>

            {/* Background layers */}
            <rect x="10" y="10" width="980" height="70" rx="8" fill="url(#grad-Sensor)" stroke="#3b82f6" strokeWidth="1" strokeOpacity="0.3" />
            <text x="20" y="30" fill="#3b82f6" fontSize="11" fontWeight="600" opacity="0.7">SENSOR LAYER</text>

            <rect x="10" y="90" width="980" height="65" rx="8" fill="url(#grad-Preprocessing)" stroke="#14b8a6" strokeWidth="1" strokeOpacity="0.3" />
            <text x="20" y="108" fill="#14b8a6" fontSize="11" fontWeight="600" opacity="0.7">PREPROCESSING</text>

            <rect x="10" y="165" width="480" height="65" rx="8" fill="url(#grad-AI)" stroke="#8b5cf6" strokeWidth="1" strokeOpacity="0.3" />
            <text x="20" y="183" fill="#8b5cf6" fontSize="11" fontWeight="600" opacity="0.7">AI MODEL</text>

            <rect x="500" y="165" width="490" height="65" rx="8" fill="url(#grad-Tracking)" stroke="#22c55e" strokeWidth="1" strokeOpacity="0.3" />
            <text x="510" y="183" fill="#22c55e" fontSize="11" fontWeight="600" opacity="0.7">TRACKING</text>

            <rect x="10" y="240" width="480" height="70" rx="8" fill="url(#grad-Fusion)" stroke="#f97316" strokeWidth="1" strokeOpacity="0.3" />
            <text x="20" y="258" fill="#f97316" fontSize="11" fontWeight="600" opacity="0.7">FUSION</text>

            <rect x="500" y="240" width="490" height="70" rx="8" fill="url(#grad-Decision)" stroke="#ef4444" strokeWidth="1" strokeOpacity="0.3" />
            <text x="510" y="258" fill="#ef4444" fontSize="11" fontWeight="600" opacity="0.7">DECISION &amp; ALERTS</text>

            {/* Module boxes */}
            {/* Radar */}
            <g onClick={() => setSelected('radar')} className="cursor-pointer">
              <rect x="40" y="40" width="200" height="32" rx="6" fill="#3b82f6" filter="url(#shadow)" className="diagram-module" />
              <text x="140" y="61" fill="white" fontSize="13" fontWeight="600" textAnchor="middle">📡 Radar Sensor</text>
            </g>
            {/* IR/EO */}
            <g onClick={() => setSelected('ireo')} className="cursor-pointer">
              <rect x="270" y="40" width="200" height="32" rx="6" fill="#3b82f6" filter="url(#shadow)" className="diagram-module" />
              <text x="370" y="61" fill="white" fontSize="13" fontWeight="600" textAnchor="middle">📷 IR / EO Sensor</text>
            </g>
            {/* Acoustic (optional) */}
            <g opacity="0.4">
              <rect x="500" y="40" width="180" height="32" rx="6" fill="#3b82f6" stroke="#3b82f6" strokeWidth="1" strokeDasharray="4,3" filter="url(#shadow)" />
              <text x="590" y="61" fill="#3b82f6" fontSize="12" fontWeight="600" textAnchor="middle">🔊 Acoustic (opt.)</text>
            </g>

            {/* Preproc */}
            <g onClick={() => setSelected('preproc')} className="cursor-pointer">
              <rect x="120" y="100" width="280" height="32" rx="6" fill="#14b8a6" filter="url(#shadow)" className="diagram-module" />
              <text x="260" y="121" fill="white" fontSize="13" fontWeight="600" textAnchor="middle">⚙️ Edge Preprocessing</text>
            </g>

            {/* Detector */}
            <g onClick={() => setSelected('detector')} className="cursor-pointer">
              <rect x="120" y="178" width="280" height="32" rx="6" fill="#8b5cf6" filter="url(#shadow)" className="diagram-module" />
              <text x="260" y="199" fill="white" fontSize="13" fontWeight="600" textAnchor="middle">🧠 AI Detector</text>
            </g>

            {/* Tracker */}
            <g onClick={() => setSelected('tracker')} className="cursor-pointer">
              <rect x="620" y="178" width="240" height="32" rx="6" fill="#22c55e" filter="url(#shadow)" className="diagram-module" />
              <text x="740" y="199" fill="white" fontSize="13" fontWeight="600" textAnchor="middle">📈 Tracker (EKF/UKF)</text>
            </g>

            {/* Fusion */}
            <g onClick={() => setSelected('fusion')} className="cursor-pointer">
              <rect x="200" y="258" width="220" height="32" rx="6" fill="#f97316" filter="url(#shadow)" className="diagram-module" />
              <text x="310" y="279" fill="white" fontSize="13" fontWeight="600" textAnchor="middle">🔗 Sensor Fusion</text>
            </g>

            {/* Decision */}
            <g onClick={() => setSelected('decision')} className="cursor-pointer">
              <rect x="540" y="258" width="200" height="32" rx="6" fill="#ef4444" filter="url(#shadow)" className="diagram-module" />
              <text x="640" y="279" fill="white" fontSize="13" fontWeight="600" textAnchor="middle">🚨 Decision Engine</text>
            </g>

            {/* Alert UI */}
            <g onClick={() => setSelected('alert')} className="cursor-pointer">
              <rect x="780" y="258" width="180" height="32" rx="6" fill="#ef4444" filter="url(#shadow)" className="diagram-module" />
              <text x="870" y="279" fill="white" fontSize="13" fontWeight="600" textAnchor="middle">🖥️ Alert UI</text>
            </g>

            {/* Arrows: sensors → preproc */}
            <line x1="140" y1="72" x2="200" y2="100" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#arrow)" />
            <line x1="370" y1="72" x2="320" y2="100" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#arrow)" />

            {/* Arrows: preproc → detector */}
            <line x1="260" y1="132" x2="260" y2="178" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#arrow)" />

            {/* Arrows: detector → tracker */}
            <line x1="400" y1="194" x2="620" y2="194" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#arrow)" />
            <text x="510" y="188" fill="#64748b" fontSize="10" textAnchor="middle">detections</text>

            {/* Arrows: tracker → fusion */}
            <path d="M 740 210 L 740 235 L 420 235 L 420 258" fill="none" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#arrow)" />

            {/* Arrows: detector → fusion */}
            <line x1="260" y1="210" x2="290" y2="258" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#arrow)" />

            {/* Arrows: fusion → decision */}
            <line x1="420" y1="274" x2="540" y2="274" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#arrow)" />

            {/* Arrows: decision → alert */}
            <line x1="740" y1="274" x2="780" y2="274" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#arrow)" />
          </svg>

          {/* Legend */}
          <div className="flex flex-wrap gap-4 mt-4 pt-4 border-t border-slate-100">
            {layers.map(l => (
              <div key={l.name} className="flex items-center gap-2 text-sm">
                <span className="w-4 h-4 rounded" style={{ backgroundColor: l.color }} />
                <span className="text-slate-600">{l.name}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-400 mt-2">Figure 1: System block diagram — click any module for details. Dashed box = optional future integration.</p>
        </div>

        {/* Detail panel */}
        {selectedModule && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 animate-fade-in-up">
            <div className="flex items-start gap-4">
              <div className="w-4 h-4 rounded-full mt-1 flex-shrink-0" style={{ backgroundColor: selectedModule.color }} />
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-lg font-bold text-slate-900">{selectedModule.label}</h4>
                  <button onClick={() => setSelected(null)} className="text-slate-400 hover:text-slate-600 text-xl">&times;</button>
                </div>
                <p className="text-slate-600 mb-4">{selectedModule.desc}</p>
                <div className="grid sm:grid-cols-2 gap-2">
                  {selectedModule.details.map(d => (
                    <div key={d} className="flex items-start gap-2 text-sm text-slate-700">
                      <span className="text-blue-500 mt-0.5">▹</span>
                      {d}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
