import { useEffect, useRef } from 'react';

export default function ProblemScope() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) e.target.classList.add('visible'); }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const challenges = [
    { icon: '🚀', title: 'High-Speed Dynamics', desc: 'Objects at Mach 3–20 create extreme kinematic profiles — tight turning rates, high accelerations, and rapidly evolving threat geometries.' },
    { icon: '📡', title: 'Multi-Sensor Fusion', desc: 'Radar provides range-Doppler precision; IR/EO adds thermal/visual signature. Fusion must combine complementary modalities on-device.' },
    { icon: '⏱️', title: 'Bounded Real-Time', desc: 'End-to-end latency must remain under 50 ms per cycle with deterministic worst-case guarantees, even under peak load.' },
    { icon: '🔌', title: 'Edge-Only Operation', desc: 'No cloud connectivity. All inference, tracking, fusion, and alert logic runs on Raspberry Pi 4 + Coral TPU or Jetson Nano.' },
    { icon: '🎯', title: 'Classification Only', desc: 'System detects, classifies, and estimates state — it does NOT provide targeting guidance. Human-in-the-loop for all escalation.' },
    { icon: '🧪', title: 'Simulation-Based', desc: 'All training and evaluation uses high-fidelity synthetic data: radar range-Doppler maps, IR/EO sequences, realistic clutter/noise.' },
  ];

  return (
    <section id="problem" ref={ref} className="section-card bg-white py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-blue-600 uppercase tracking-widest">Section 02</span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-2 mb-4">Problem & Scope</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 rounded-full" />
        </div>

        {/* Problem statement box */}
        <div className="max-w-4xl mx-auto mb-16 p-8 bg-gradient-to-r from-navy-900 to-navy-800 rounded-2xl border border-slate-700 shadow-xl">
          <div className="flex items-start gap-4">
            <span className="text-3xl">🎯</span>
            <div>
              <h3 className="text-lg font-semibold text-blue-300 mb-2 uppercase tracking-wider">Problem Statement</h3>
              <p className="text-slate-300 leading-relaxed text-lg">
                Build an <strong className="text-white">edge-AI perimeter/airspace situational awareness</strong> system that detects & classifies high-speed aerial objects (simulated Mach 3–20 dynamics), tracks with state estimation + uncertainty, fuses radar + IR/EO on-device, runs real-time on a small device, and produces alerts with <strong className="text-white">bounded latency</strong> and <strong className="text-white">offline operation</strong>.
              </p>
            </div>
          </div>
        </div>

        {/* Challenge cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {challenges.map((c) => (
            <div key={c.title} className="group p-6 rounded-2xl border border-slate-200 hover:border-blue-300 bg-white hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <span className="text-3xl block mb-4">{c.icon}</span>
              <h4 className="text-lg font-bold text-slate-900 mb-2">{c.title}</h4>
              <p className="text-slate-600 text-sm leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>

        {/* Scope boundaries */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-green-50 border border-green-200">
            <h4 className="font-bold text-green-800 mb-4 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-green-500" /> In Scope
            </h4>
            <ul className="space-y-2 text-sm text-green-700">
              <li className="flex items-start gap-2"><span className="mt-1">✓</span> Detection & classification of simulated aerial objects</li>
              <li className="flex items-start gap-2"><span className="mt-1">✓</span> Multi-sensor state estimation with uncertainty quantification</li>
              <li className="flex items-start gap-2"><span className="mt-1">✓</span> Edge deployment on COTS hardware (Pi+TPU, Jetson Nano)</li>
              <li className="flex items-start gap-2"><span className="mt-1">✓</span> Real-time pipeline with bounded latency &lt; 50 ms</li>
              <li className="flex items-start gap-2"><span className="mt-1">✓</span> Explainability (Grad-CAM, saliency, SHAP-lite)</li>
              <li className="flex items-start gap-2"><span className="mt-1">✓</span> Human-in-the-loop alert escalation</li>
            </ul>
          </div>
          <div className="p-6 rounded-2xl bg-red-50 border border-red-200">
            <h4 className="font-bold text-red-800 mb-4 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500" /> Out of Scope
            </h4>
            <ul className="space-y-2 text-sm text-red-700">
              <li className="flex items-start gap-2"><span className="mt-1">✗</span> Targeting or weapons guidance of any kind</li>
              <li className="flex items-start gap-2"><span className="mt-1">✗</span> Real-world sensor data (simulation-only)</li>
              <li className="flex items-start gap-2"><span className="mt-1">✗</span> Acoustic sensor integration (optional future work)</li>
              <li className="flex items-start gap-2"><span className="mt-1">✗</span> Adversarial robustness beyond basic OOD testing</li>
              <li className="flex items-start gap-2"><span className="mt-1">✗</span> Multi-node distributed deployment</li>
              <li className="flex items-start gap-2"><span className="mt-1">✗</span> Certification or operational deployment</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
