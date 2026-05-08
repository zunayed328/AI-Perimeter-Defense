import { useState, useEffect, useRef } from 'react';

const tabs = [
  { key: 'detector', label: '🧠 Detector' },
  { key: 'tracker', label: '📈 Tracker' },
  { key: 'fusion', label: '🔗 Fusion' },
  { key: 'uncertainty', label: '🎯 Uncertainty' },
];

export default function ModelsMethods() {
  const [activeTab, setActiveTab] = useState('detector');
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) e.target.classList.add('visible'); }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="models" ref={ref} className="section-card bg-slate-50 py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="text-sm font-semibold text-blue-600 uppercase tracking-widest">Section 05</span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-2 mb-4">Models & Methods</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 rounded-full" />
        </div>

        {/* Tab bar */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all ${activeTab === tab.key ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25' : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-300'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          {activeTab === 'detector' && (
            <div className="p-6 md:p-8">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Detection Architectures</h3>
              <p className="text-slate-600 mb-8">Three candidate architectures evaluated for the detection task, optimized for edge deployment on Coral TPU and Jetson Nano.</p>

              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    name: 'Tiny CNN',
                    params: '~50K',
                    size: '~200 KB',
                    latency: '3 ms',
                    color: 'blue',
                    desc: 'Lightweight 5-layer CNN with depthwise separable convolutions. Serves as the real-time baseline.',
                    layers: ['Input (128×128)', 'DW Conv 3×3 × 16', 'Conv 3×3 × 32', 'Conv 3×3 × 64', 'Global Avg Pool', 'FC → Classes + BB'],
                    pros: ['Fastest inference', 'Fits Coral TPU', 'Lowest power'],
                    cons: ['Lower accuracy on small targets', 'Limited receptive field'],
                  },
                  {
                    name: 'MobileViT-XS',
                    params: '~1.3M',
                    size: '~5 MB',
                    latency: '12 ms',
                    color: 'purple',
                    desc: 'Hybrid mobile architecture combining local CNN features with global transformer self-attention.',
                    layers: ['Input (256×256)', 'MobileNet blocks', 'ViT layers (L=4, d=96)', 'Feature Pyramid', 'Detection heads', 'NMS post-proc'],
                    pros: ['Best accuracy-size tradeoff', 'Good small-target recall', 'Attention for context'],
                    cons: ['Moderate latency', 'More memory'],
                  },
                  {
                    name: 'Hybrid CNN+Transformer',
                    params: '~800K',
                    size: '~3 MB',
                    latency: '8 ms',
                    color: 'green',
                    desc: 'CNN backbone for feature extraction + lightweight transformer encoder for global context aggregation.',
                    layers: ['Input (192×192)', 'EfficientNet-B0 backbone', 'Transformer (L=2, d=64)', 'FPN + PAN neck', 'Anchor-free heads', 'Centerness + classification'],
                    pros: ['Strong multi-scale detection', 'Good at high-speed blur', 'Reasonable latency'],
                    cons: ['More complex training', 'FPN adds overhead'],
                  },
                ].map(model => (
                  <div key={model.name} className="rounded-xl border border-slate-200 overflow-hidden">
                    <div className={`px-5 py-3 bg-gradient-to-r ${model.color === 'blue' ? 'from-blue-500 to-blue-600' : model.color === 'purple' ? 'from-purple-500 to-purple-600' : 'from-green-500 to-green-600'}`}>
                      <h4 className="font-bold text-white">{model.name}</h4>
                      <div className="flex gap-3 text-xs text-white/80 mt-1">
                        <span>{model.params} params</span>
                        <span>{model.size}</span>
                        <span>{model.latency}</span>
                      </div>
                    </div>
                    <div className="p-5">
                      <p className="text-sm text-slate-600 mb-4">{model.desc}</p>
                      <div className="mb-4">
                        <h5 className="text-xs font-semibold text-slate-500 uppercase mb-2">Architecture</h5>
                        {model.layers.map((layer, i) => (
                          <div key={i} className="flex items-center gap-2 text-xs text-slate-700 mb-1">
                            <span className="w-4 h-4 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold">{i + 1}</span>
                            {layer}
                          </div>
                        ))}
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <span className="text-green-600 font-semibold">✓</span>
                          <span className="text-slate-600 ml-1">{model.pros[0]}</span>
                        </div>
                        <div>
                          <span className="text-red-500 font-semibold">✗</span>
                          <span className="text-slate-600 ml-1">{model.cons[0]}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'tracker' && (
            <div className="p-6 md:p-8">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Tracking: EKF / UKF + IMM</h3>
              <p className="text-slate-600 mb-8">Multi-model tracking with Interacting Multiple Model (IMM) framework to handle maneuvering targets across Mach regimes.</p>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-semibold text-slate-800 mb-3">State Vector (9D)</h4>
                  <div className="bg-slate-50 rounded-lg p-4 font-mono text-sm text-slate-700 mb-6">
                    x = [px, py, pz, vx, vy, vz, ax, ay, az]<sup>T</sup>
                  </div>

                  <h4 className="font-semibold text-slate-800 mb-3">IMM Maneuver Models</h4>
                  <div className="space-y-3">
                    {[
                      { name: 'Constant Velocity (CV)', desc: 'Near-constant velocity model for ballistic/coasting phases. Process noise tuned to ~1 m/s².', prob: '0.5' },
                      { name: 'Constant Acceleration (CA)', desc: 'Accelerating model for boost/glide phases. Higher process noise ~10 m/s².', prob: '0.3' },
                      { name: 'Coordinated Turn (CT)', desc: 'Turning model for maneuvering targets. Turn rate estimated online.', prob: '0.2' },
                    ].map(m => (
                      <div key={m.name} className="p-4 rounded-lg border border-slate-200">
                        <div className="flex justify-between items-start">
                          <h5 className="font-semibold text-slate-700 text-sm">{m.name}</h5>
                          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">π={m.prob}</span>
                        </div>
                        <p className="text-xs text-slate-500 mt-1">{m.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-slate-800 mb-3">EKF vs UKF Selection</h4>
                  <div className="space-y-4 mb-6">
                    <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
                      <h5 className="font-semibold text-blue-800 text-sm">EKF (Extended Kalman Filter)</h5>
                      <p className="text-xs text-blue-700 mt-1">Used for near-linear measurement models (radar range-Doppler). First-order Taylor expansion of nonlinearities. Computationally lighter — preferred for real-time.</p>
                    </div>
                    <div className="p-4 rounded-lg bg-purple-50 border border-purple-200">
                      <h5 className="font-semibold text-purple-800 text-sm">UKF (Unscented Kalman Filter)</h5>
                      <p className="text-xs text-purple-700 mt-1">Used when measurement model is strongly nonlinear (e.g., IR/EO bearing-only with high maneuver). Sigma-point propagation captures 2nd-order statistics without Jacobians.</p>
                    </div>
                  </div>

                  <h4 className="font-semibold text-slate-800 mb-3">Track Management</h4>
                  <div className="space-y-2">
                    {['Tentative → Confirmed (3/5 detections)', 'Confirmed → Coast (1 missed)', 'Coast → Deleted (3 consecutive misses)', 'Track-to-track association: Mahalanobis distance gate', 'Track ID persistence with hash-based logging'].map(item => (
                      <div key={item} className="flex items-start gap-2 text-sm text-slate-600">
                        <span className="text-green-500 mt-0.5">▸</span> {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'fusion' && (
            <div className="p-6 md:p-8">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Sensor Fusion Strategies</h3>
              <p className="text-slate-600 mb-8">Two fusion paradigms evaluated: late (decision-level) and feature-level fusion.</p>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="p-6 rounded-xl bg-orange-50 border border-orange-200">
                  <h4 className="text-lg font-bold text-orange-800 mb-2">Late Fusion (Decision-Level)</h4>
                  <p className="text-sm text-orange-700 mb-4">Independent radar and EO/IR pipelines produce their own detections/tracks. Fusion combines track-level estimates using covariance intersection or weighted averaging.</p>
                  <div className="space-y-2 text-sm">
                    <div className="flex gap-2"><span className="text-green-600">✓</span><span className="text-orange-800">Robust to sensor failure (graceful degradation)</span></div>
                    <div className="flex gap-2"><span className="text-green-600">✓</span><span className="text-orange-800">Lower bandwidth between pipelines</span></div>
                    <div className="flex gap-2"><span className="text-green-600">✓</span><span className="text-orange-800">Easier to debug and audit</span></div>
                    <div className="flex gap-2"><span className="text-red-500">✗</span><span className="text-orange-800">Doesn't exploit cross-modal features</span></div>
                    <div className="flex gap-2"><span className="text-red-500">✗</span><span className="text-orange-800">Suboptimal for closely-spaced targets</span></div>
                  </div>
                </div>
                <div className="p-6 rounded-xl bg-purple-50 border border-purple-200">
                  <h4 className="text-lg font-bold text-purple-800 mb-2">Feature-Level Fusion</h4>
                  <p className="text-sm text-purple-700 mb-4">Intermediate feature maps from radar and EO/IR branches are concatenated or cross-attended before the detection head. Allows the model to learn joint representations.</p>
                  <div className="space-y-2 text-sm">
                    <div className="flex gap-2"><span className="text-green-600">✓</span><span className="text-purple-800">Better detection on low-SNR targets</span></div>
                    <div className="flex gap-2"><span className="text-green-600">✓</span><span className="text-purple-800">Learns complementary feature interactions</span></div>
                    <div className="flex gap-2"><span className="text-green-600">✓</span><span className="text-purple-800">Higher overall Pd at matched FAR</span></div>
                    <div className="flex gap-2"><span className="text-red-500">✗</span><span className="text-purple-800">Coupled failure modes</span></div>
                    <div className="flex gap-2"><span className="text-red-500">✗</span><span className="text-purple-800">Higher compute and memory cost</span></div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                <h4 className="font-semibold text-slate-800 mb-4">Fusion Ablation Results (Preliminary)</h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-slate-200">
                        <th className="text-left py-2 px-3 text-slate-600 font-semibold">Configuration</th>
                        <th className="text-center py-2 px-3 text-slate-600 font-semibold">Pd @ FAR=0.01</th>
                        <th className="text-center py-2 px-3 text-slate-600 font-semibold">MOTA ↑</th>
                        <th className="text-center py-2 px-3 text-slate-600 font-semibold">Latency (ms)</th>
                        <th className="text-center py-2 px-3 text-slate-600 font-semibold">Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ['Radar Only', '0.82', '62.3%', '28', 'Baseline radar detection + tracking'],
                        ['EO/IR Only', '0.74', '54.1%', '35', 'Limited at night / adverse weather'],
                        ['Late Fusion', '0.89', '71.8%', '38', 'Best robustness / latency tradeoff'],
                        ['Feature Fusion', '0.93', '76.4%', '45', 'Best Pd, near latency budget'],
                      ].map(([config, pd, mota, lat, notes]) => (
                        <tr key={config} className="border-b border-slate-100 hover:bg-blue-50/50">
                          <td className="py-2.5 px-3 font-semibold text-slate-800">{config}</td>
                          <td className="py-2.5 px-3 text-center font-mono">{pd}</td>
                          <td className="py-2.5 px-3 text-center font-mono">{mota}</td>
                          <td className="py-2.5 px-3 text-center font-mono">{lat}</td>
                          <td className="py-2.5 px-3 text-slate-500 text-xs">{notes}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'uncertainty' && (
            <div className="p-6 md:p-8">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Uncertainty Calibration</h3>
              <p className="text-slate-600 mb-8">Quantifying and calibrating model confidence is critical for safety-critical alert escalation.</p>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-semibold text-slate-800 mb-3">Sources of Uncertainty</h4>
                  <div className="space-y-4">
                    {[
                      { type: 'Aleatoric (Data)', desc: 'Measurement noise, clutter variability, sensor resolution limits. Modeled through per-prediction variance estimates.', color: 'bg-blue-100 border-blue-300 text-blue-800' },
                      { type: 'Epistemic (Model)', desc: 'Model uncertainty from limited training data. Estimated via Monte Carlo Dropout (MCDropout) with T=10 forward passes.', color: 'bg-purple-100 border-purple-300 text-purple-800' },
                      { type: 'Tracking (State)', desc: 'State estimation uncertainty from the Kalman filter covariance matrix P. Propagated through the IMM mixture.', color: 'bg-green-100 border-green-300 text-green-800' },
                    ].map(u => (
                      <div key={u.type} className={`p-4 rounded-lg border ${u.color}`}>
                        <h5 className="font-semibold text-sm">{u.type}</h5>
                        <p className="text-xs mt-1 opacity-80">{u.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-slate-800 mb-3">Calibration Method</h4>
                  <div className="bg-slate-50 rounded-lg p-5 border border-slate-200 mb-4">
                    <ol className="space-y-2 text-sm text-slate-700">
                      <li className="flex gap-2"><span className="font-bold text-blue-600">1.</span> Train detector with temperature scaling parameter T</li>
                      <li className="flex gap-2"><span className="font-bold text-blue-600">2.</span> On validation set, optimize T via NLL minimization</li>
                      <li className="flex gap-2"><span className="font-bold text-blue-600">3.</span> Verify calibration with Expected Calibration Error (ECE) &lt; 0.05</li>
                      <li className="flex gap-2"><span className="font-bold text-blue-600">4.</span> Apply reliability diagram check per threat class</li>
                      <li className="flex gap-2"><span className="font-bold text-blue-600">5.</span> Fuse detector confidence with tracker covariance for threat scoring</li>
                    </ol>
                  </div>

                  <h4 className="font-semibold text-slate-800 mb-3">Thresholds for Alert Escalation</h4>
                  <div className="space-y-2">
                    {[
                      { level: 'SAFE', color: 'bg-green-500', cond: 'P(threat) < 0.1 AND track cov large' },
                      { level: 'ATTENTION', color: 'bg-yellow-500', cond: 'P(threat) ∈ [0.1, 0.5] OR new untracked detection' },
                      { level: 'WARNING', color: 'bg-orange-500', cond: 'P(threat) ∈ [0.5, 0.8] AND track persistent' },
                      { level: 'CRITICAL', color: 'bg-red-500', cond: 'P(threat) > 0.8 AND confirmed track — HITL gate' },
                    ].map(alert => (
                      <div key={alert.level} className="flex items-center gap-3 text-sm">
                        <span className={`w-3 h-3 rounded-full ${alert.color} flex-shrink-0`} />
                        <span className="font-semibold text-slate-800 w-24">{alert.level}</span>
                        <span className="text-slate-500 text-xs">{alert.cond}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
