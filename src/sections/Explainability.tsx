import { useState, useEffect, useRef } from 'react';

export default function Explainability() {
  const [activeTab, setActiveTab] = useState<'saliency' | 'safety' | 'audit'>('saliency');
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) e.target.classList.add('visible'); }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="explainability" ref={ref} className="section-card bg-slate-50 py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="text-sm font-semibold text-blue-600 uppercase tracking-widest">Section 09</span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-2 mb-4">Explainability & Safety</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 rounded-full" />
        </div>

        <div className="flex gap-1 mb-8 bg-white rounded-xl p-1 max-w-lg mx-auto shadow-sm border border-slate-200">
          {[
            { key: 'saliency' as const, label: 'Saliency & XAI' },
            { key: 'safety' as const, label: 'Safety Modes' },
            { key: 'audit' as const, label: 'Audit Logs' },
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-medium transition-all ${activeTab === tab.key ? 'bg-blue-600 text-white shadow' : 'text-slate-500 hover:text-slate-700'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'saliency' && (
          <div>
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              {/* Grad-CAM on EO */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6">
                <h4 className="font-bold text-slate-900 mb-3">Grad-CAM on EO Frames</h4>
                <div className="aspect-video bg-slate-900 rounded-xl overflow-hidden relative">
                  <svg viewBox="0 0 320 180" className="w-full h-full">
                    {/* Simulated EO frame background */}
                    <rect width="320" height="180" fill="#1a1a2e" />
                    <rect x="0" y="140" width="320" height="40" fill="#2d3436" opacity="0.5" />
                    {/* Grad-CAM heatmap overlay */}
                    <ellipse cx="180" cy="75" rx="60" ry="35" fill="#ef4444" opacity="0.4" />
                    <ellipse cx="180" cy="75" rx="40" ry="22" fill="#f97316" opacity="0.5" />
                    <ellipse cx="180" cy="75" rx="20" ry="12" fill="#fbbf24" opacity="0.6" />
                    {/* Detection box */}
                    <rect x="135" y="48" width="90" height="55" fill="none" stroke="#22c55e" strokeWidth="2" rx="3" />
                    <text x="138" y="44" fill="#22c55e" fontSize="10" fontWeight="600">Object: 0.94</text>
                    {/* Heatmap legend */}
                    <rect x="10" y="10" width="12" height="80" rx="3" fill="url(#heatmapGrad)" />
                    <defs>
                      <linearGradient id="heatmapGrad" x1="0" y1="1" x2="0" y2="0">
                        <stop offset="0%" stopColor="#3b82f6" />
                        <stop offset="50%" stopColor="#fbbf24" />
                        <stop offset="100%" stopColor="#ef4444" />
                      </linearGradient>
                    </defs>
                    <text x="28" y="18" fill="#94a3b8" fontSize="7">High</text>
                    <text x="28" y="92" fill="#94a3b8" fontSize="7">Low</text>
                  </svg>
                </div>
                <p className="text-xs text-slate-500 mt-2">Simulated Grad-CAM overlay showing model attention focused on aerial object region. Red = high activation.</p>
              </div>

              {/* Range-Doppler Saliency */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6">
                <h4 className="font-bold text-slate-900 mb-3">Range-Doppler Saliency Map</h4>
                <div className="aspect-video bg-slate-900 rounded-xl overflow-hidden">
                  <svg viewBox="0 0 320 180" className="w-full h-full">
                    <rect width="320" height="180" fill="#0a1628" />
                    {/* Grid lines */}
                    {Array.from({ length: 8 }, (_, i) => (
                      <line key={`h${i}`} x1="30" y1={20 + i * 20} x2="310" y2={20 + i * 20} stroke="#1e3a5f" strokeWidth="0.5" />
                    ))}
                    {Array.from({ length: 12 }, (_, i) => (
                      <line key={`v${i}`} x1={30 + i * 25} y1="20" x2={30 + i * 25} y2="170" stroke="#1e3a5f" strokeWidth="0.5" />
                    ))}
                    {/* Saliency hotspot */}
                    <ellipse cx="200" cy="80" rx="25" ry="18" fill="#8b5cf6" opacity="0.5">
                      <animate attributeName="opacity" values="0.3;0.6;0.3" dur="2s" repeatCount="indefinite" />
                    </ellipse>
                    <ellipse cx="200" cy="80" rx="15" ry="10" fill="#c084fc" opacity="0.6" />
                    {/* Clutter return */}
                    <ellipse cx="100" cy="140" rx="40" ry="15" fill="#14b8a6" opacity="0.15" />
                    {/* Axes */}
                    <text x="170" y="180" fill="#64748b" fontSize="9" textAnchor="middle">Range (km)</text>
                    <text x="10" y="100" fill="#64748b" fontSize="9" textAnchor="middle" transform="rotate(-90, 10, 100)">Doppler (m/s)</text>
                    {/* Detection marker */}
                    <circle cx="200" cy="80" r="8" fill="none" stroke="#f97316" strokeWidth="1.5">
                      <animate attributeName="r" values="6;10;6" dur="1.5s" repeatCount="indefinite" />
                    </circle>
                    <text x="210" y="75" fill="#f97316" fontSize="8" fontWeight="600">T1: Mach 8.2</text>
                  </svg>
                </div>
                <p className="text-xs text-slate-500 mt-2">Purple saliency highlight shows pixels most influencing the detection decision. Orange ring = tracked object.</p>
              </div>
            </div>

            {/* SHAP-lite */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <h4 className="font-bold text-slate-900 mb-4">SHAP-lite Feature Importance</h4>
              <div className="space-y-3">
                {[
                  { feature: 'Doppler Shift', shap: 0.28, color: '#ef4444' },
                  { feature: 'RCS Magnitude', shap: 0.19, color: '#f97316' },
                  { feature: 'Range Rate', shap: 0.16, color: '#fbbf24' },
                  { feature: 'IR Intensity', shap: 0.14, color: '#22c55e' },
                  { feature: 'Track Persistence', shap: 0.10, color: '#3b82f6' },
                  { feature: 'Acceleration Profile', shap: 0.08, color: '#8b5cf6' },
                  { feature: 'Altitude Rate', shap: 0.05, color: '#06b6d4' },
                ].map(f => (
                  <div key={f.feature} className="flex items-center gap-3">
                    <span className="text-sm text-slate-700 w-36 flex-shrink-0">{f.feature}</span>
                    <div className="flex-1 h-5 bg-slate-100 rounded-full overflow-hidden relative">
                      <div className="h-full rounded-full" style={{ width: `${f.shap * 100 / 0.28 * 100}%`, backgroundColor: f.color }} />
                    </div>
                    <span className="text-sm font-mono text-slate-600 w-14 text-right">{f.shap.toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-400 mt-3">Figure 10: SHAP feature importance for threat classification. Doppler shift is the strongest predictor — consistent with physics expectations.</p>
            </div>
          </div>
        )}

        {activeTab === 'safety' && (
          <div>
            <div className="grid md:grid-cols-4 gap-4 mb-8">
              {[
                { level: 'SAFE', color: 'bg-green-500', border: 'border-green-600', text: 'text-green-50', desc: 'No detections or tracks below attention threshold. Normal monitoring.', icon: '✓' },
                { level: 'ATTENTION', color: 'bg-yellow-500', border: 'border-yellow-600', text: 'text-yellow-50', desc: 'New untracked detection or low-confidence track. Operator notified.', icon: '⚠' },
                { level: 'WARNING', color: 'bg-orange-500', border: 'border-orange-600', text: 'text-orange-50', desc: 'Confirmed track with moderate threat score. Enhanced monitoring.', icon: '⚡' },
                { level: 'CRITICAL', color: 'bg-red-500', border: 'border-red-600', text: 'text-red-50', desc: 'High-confidence threat. Human-in-the-loop gating REQUIRED before escalation.', icon: '🚨' },
              ].map(s => (
                <div key={s.level} className={`${s.color} ${s.border} border-2 rounded-xl p-4 text-center`}>
                  <div className="text-3xl mb-2">{s.icon}</div>
                  <h4 className={`font-bold ${s.text} text-lg`}>{s.level}</h4>
                  <p className={`${s.text} text-xs opacity-90 mt-1`}>{s.desc}</p>
                </div>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl border border-slate-200 p-6">
                <h4 className="font-bold text-slate-800 mb-4">Fail-Safe Modes</h4>
                <div className="space-y-4">
                  {[
                    { trigger: 'Sensor Failure', response: 'Continue with remaining sensors. Alert operator. Reduce threat confidence.', fallback: 'Graceful degradation to single-sensor mode.' },
                    { trigger: 'Inference Timeout', response: 'Fall back to Tiny CNN (3 ms). Log timeout event. Maintain tracking from last good detection.', fallback: 'Reduced accuracy but maintains real-time guarantee.' },
                    { trigger: 'Track Loss', response: 'Enter coast mode for 3 scans. Extrapolate position using last-known dynamics. Alert if not reacquired.', fallback: 'Re-initiate as new track if reacquired.' },
                    { trigger: 'System Overload', response: 'Skip fusion step. Use last fused state. Prioritize sensor ingestion and detection.', fallback: 'Reduced track quality but no missed detections.' },
                    { trigger: 'Communication Loss', response: 'Continue autonomous operation. Buffer alerts for transmission. Flash local indicator.', fallback: 'Full offline mode — primary design point.' },
                  ].map(mode => (
                    <div key={mode.trigger} className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                      <h5 className="font-semibold text-sm text-slate-800">{mode.trigger}</h5>
                      <p className="text-xs text-slate-600 mt-1">{mode.response}</p>
                      <p className="text-xs text-blue-600 mt-1">Fallback: {mode.fallback}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-6">
                <h4 className="font-bold text-slate-800 mb-4">Human-in-the-Loop Protocol</h4>
                <div className="space-y-4">
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                    <h5 className="font-bold text-red-800 mb-2">CRITICAL Alert Gating</h5>
                    <ol className="space-y-1 text-xs text-red-700">
                      <li>1. System generates CRITICAL alert with full evidence package</li>
                      <li>2. Alert queued for operator with visual + audible cue</li>
                      <li>3. Operator must acknowledge within configurable timeout (default 30 s)</li>
                      <li>4. If acknowledged: log decision + operator ID + timestamp</li>
                      <li>5. If timeout: auto-escalate to next level + log unacknowledged</li>
                    </ol>
                  </div>

                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
                    <h5 className="font-bold text-slate-800 mb-2">Scope Boundaries</h5>
                    <ul className="space-y-1 text-xs text-slate-600">
                      <li>• <strong>No targeting guidance</strong> — system provides situational awareness only</li>
                      <li>• <strong>No autonomous weapons</strong> — all actions require human authorization</li>
                      <li>• <strong>Simulation scope</strong> — all results from synthetic data, not operational</li>
                      <li>• <strong>No adversarial hardening</strong> — not evaluated against deliberate spoofing</li>
                      <li>• <strong>Geofenced</strong> — alert zones configurable, no beyond-perimeter tracking</li>
                    </ul>
                  </div>

                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <h5 className="font-bold text-blue-800 mb-2">Uncertainty Overlays</h5>
                    <p className="text-xs text-blue-700">Every alert includes: detection confidence, track covariance ellipse, time since last update, number of associated detections, and model uncertainty estimate. Operators trained to interpret these overlays.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'audit' && (
          <div>
            <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-8">
              <h4 className="font-bold text-slate-900 mb-4">Audit Log Format</h4>
              <div className="bg-slate-900 rounded-xl p-5 overflow-x-auto">
                <pre className="text-sm font-mono text-green-400 leading-relaxed">
{`{
  "timestamp": "2025-03-15T14:32:08.421Z",
  "event": "TRACK_UPDATE",
  "track_id": "T-0x7FA3",
  "sensor_source": ["radar", "ir_eo"],
  "state": {
    "position": [1245.3, 892.1, 8500.7],
    "velocity": [2450.0, -180.3, -12.5],
    "covariance_trace": 142.8
  },
  "threat": {
    "level": "WARNING",
    "score": 0.67,
    "confidence": 0.89,
    "calibrated": true
  },
  "model": {
    "detector": "MobileViT-XS-INT8",
    "inference_ms": 4.1,
    "tracker": "IMM-EKF",
    "fusion": "late"
  },
  "pipeline_latency_ms": 36.2,
  "operator_action": null,
  "hash": "sha256:a1b2c3d4..."
}`}
                </pre>
              </div>
              <p className="text-xs text-slate-400 mt-2">Example audit log entry — every detection, track update, and alert generates an immutable log entry with cryptographic hash chain.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl border border-slate-200 p-6">
                <h4 className="font-bold text-slate-800 mb-3">Log Retention & Integrity</h4>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li className="flex gap-2"><span className="text-blue-500">▸</span>Hash-chained entries (SHA-256) — tampering detectable</li>
                  <li className="flex gap-2"><span className="text-blue-500">▸</span>Local storage: 30-day rolling buffer (encrypted)</li>
                  <li className="flex gap-2"><span className="text-blue-500">▸</span>Export: JSON Lines format for post-hoc analysis</li>
                  <li className="flex gap-2"><span className="text-blue-500">▸</span>Includes model version, config hash, and random seed</li>
                  <li className="flex gap-2"><span className="text-blue-500">▸</span>Replay capability: full session reconstruction from logs</li>
                </ul>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-6">
                <h4 className="font-bold text-slate-800 mb-3">Logged Event Types</h4>
                <div className="space-y-2">
                  {[
                    { event: 'DETECTION_NEW', freq: '~10/s', desc: 'New raw detection from any sensor' },
                    { event: 'TRACK_INIT', freq: '~1/s', desc: 'New track created from detection sequence' },
                    { event: 'TRACK_UPDATE', freq: '~5/s', desc: 'Track state update with new measurement' },
                    { event: 'FUSION_UPDATE', freq: '~3/s', desc: 'Multi-sensor fusion result' },
                    { event: 'ALERT_RAISED', freq: '~0.1/s', desc: 'Threat level change event' },
                    { event: 'OPERATOR_ACK', freq: 'On action', desc: 'Human acknowledgment of alert' },
                    { event: 'SYSTEM_HEALTH', freq: 'Every 10s', desc: 'Sensor status, latency, memory' },
                    { event: 'CONFIG_CHANGE', freq: 'Rare', desc: 'Any configuration modification' },
                  ].map(e => (
                    <div key={e.event} className="flex items-center justify-between text-xs p-2 rounded bg-slate-50">
                      <span className="font-mono font-semibold text-blue-700">{e.event}</span>
                      <span className="text-slate-400">{e.freq}</span>
                      <span className="text-slate-600">{e.desc}</span>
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
