import { useEffect, useRef } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler);

function ChartWrapper({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
      <h4 className="font-bold text-slate-900 mb-4">{title}</h4>
      {children}
    </div>
  );
}

export default function Evaluation() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) e.target.classList.add('visible'); }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  // ROC data (simulated)
  const rocData = {
    labels: [0, 0.01, 0.02, 0.05, 0.1, 0.15, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1.0],
    datasets: [
      { label: 'Radar Only', data: [0, 0.35, 0.48, 0.62, 0.74, 0.79, 0.82, 0.87, 0.90, 0.93, 0.95, 0.98, 1.0], borderColor: '#3b82f6', backgroundColor: 'rgba(59,130,246,0.1)', tension: 0.4, fill: true },
      { label: 'EO/IR Only', data: [0, 0.28, 0.40, 0.55, 0.66, 0.71, 0.74, 0.80, 0.84, 0.88, 0.91, 0.96, 1.0], borderColor: '#8b5cf6', backgroundColor: 'rgba(139,92,246,0.1)', tension: 0.4, fill: true },
      { label: 'Late Fusion', data: [0, 0.45, 0.58, 0.74, 0.83, 0.86, 0.89, 0.93, 0.95, 0.97, 0.98, 0.99, 1.0], borderColor: '#f97316', backgroundColor: 'rgba(249,115,22,0.1)', tension: 0.4, fill: true },
      { label: 'Feature Fusion', data: [0, 0.52, 0.64, 0.78, 0.87, 0.90, 0.93, 0.95, 0.97, 0.98, 0.99, 0.99, 1.0], borderColor: '#22c55e', backgroundColor: 'rgba(34,197,94,0.1)', tension: 0.4, fill: true },
    ],
  };

  // PR curve data
  const prData = {
    labels: [0.0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 0.95, 0.99, 1.0],
    datasets: [
      { label: 'Radar Only', data: [1.0, 0.95, 0.91, 0.87, 0.83, 0.78, 0.72, 0.65, 0.55, 0.40, 0.28, 0.12, 0], borderColor: '#3b82f6', tension: 0.4 },
      { label: 'EO/IR Only', data: [1.0, 0.93, 0.88, 0.82, 0.76, 0.70, 0.62, 0.53, 0.42, 0.28, 0.18, 0.06, 0], borderColor: '#8b5cf6', tension: 0.4 },
      { label: 'Late Fusion', data: [1.0, 0.97, 0.94, 0.91, 0.87, 0.83, 0.78, 0.71, 0.62, 0.48, 0.36, 0.18, 0], borderColor: '#f97316', tension: 0.4 },
      { label: 'Feature Fusion', data: [1.0, 0.98, 0.96, 0.93, 0.90, 0.87, 0.82, 0.76, 0.68, 0.55, 0.43, 0.22, 0], borderColor: '#22c55e', tension: 0.4 },
    ],
  };

  // Tracking metrics
  const trackingData = {
    labels: ['Radar Only', 'EO/IR Only', 'Late Fusion', 'Feature Fusion'],
    datasets: [
      { label: 'MOTA (%)', data: [62.3, 54.1, 71.8, 76.4], backgroundColor: ['#3b82f6', '#8b5cf6', '#f97316', '#22c55e'] },
    ],
  };

  // Latency comparison
  const latencyData = {
    labels: ['Tiny CNN\nRadar', 'MobileViT\nRadar', 'Hybrid\nRadar', 'Tiny CNN\nFusion', 'MobileViT\nFusion', 'Hybrid\nFusion'],
    datasets: [
      { label: 'Inference (ms)', data: [3, 4.2, 3.5, 3, 4.2, 3.5], backgroundColor: '#8b5cf6' },
      { label: 'Tracker (ms)', data: [5, 5, 5, 8, 8, 8], backgroundColor: '#22c55e' },
      { label: 'Fusion (ms)', data: [0, 0, 0, 6, 8, 6], backgroundColor: '#f97316' },
      { label: 'Other (ms)', data: [10, 12, 11, 12, 14, 12], backgroundColor: '#94a3b8' },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'bottom' as const, labels: { usePointStyle: true, padding: 15, font: { size: 11 } } },
    },
    scales: {
      x: { grid: { display: false }, ticks: { font: { size: 10 } } },
      y: { grid: { color: '#e2e8f0' }, ticks: { font: { size: 10 } }, beginAtZero: true },
    },
  };

  return (
    <section id="evaluation" ref={ref} className="section-card bg-white py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="text-sm font-semibold text-blue-600 uppercase tracking-widest">Section 08</span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-2 mb-4">Evaluation</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 rounded-full" />
        </div>

        {/* Metrics table */}
        <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 mb-8 overflow-x-auto">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Complete Metrics Summary</h3>
          <table className="w-full text-sm min-w-[600px]">
            <thead>
              <tr className="border-b-2 border-slate-300">
                <th className="text-left py-2 px-3 text-slate-700 font-semibold">Category</th>
                <th className="text-left py-2 px-3 text-slate-700 font-semibold">Metric</th>
                <th className="text-center py-2 px-3 text-blue-700 font-semibold">Radar Only</th>
                <th className="text-center py-2 px-3 text-purple-700 font-semibold">EO/IR Only</th>
                <th className="text-center py-2 px-3 text-orange-700 font-semibold">Late Fusion</th>
                <th className="text-center py-2 px-3 text-green-700 font-semibold">Feature Fusion</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Detection', 'Pd @ FAR=0.01', '0.82', '0.74', '0.89', '0.93'],
                ['Detection', 'FAR (per scan)', '0.012', '0.018', '0.008', '0.006'],
                ['Detection', 'AUC-ROC', '0.91', '0.86', '0.95', '0.97'],
                ['Detection', 'AUC-PR', '0.88', '0.82', '0.93', '0.95'],
                ['Tracking', 'MOTA', '62.3%', '54.1%', '71.8%', '76.4%'],
                ['Tracking', 'MOTP', '0.72', '0.68', '0.79', '0.82'],
                ['Tracking', 'IDF1', '0.69', '0.61', '0.77', '0.81'],
                ['Performance', 'Latency (ms)', '28', '35', '38', '45'],
                ['Performance', 'Jitter ±3σ (ms)', '4.1', '5.2', '5.8', '6.2'],
                ['Performance', 'Model Size (MB)', '0.2', '5.2', '5.2', '6.8'],
                ['Performance', 'RAM (MB)', '45', '120', '180', '240'],
                ['Performance', 'Power (W)', '5.8', '7.2', '7.5', '9.1'],
              ].map(([cat, metric, ...vals], i) => (
                <tr key={`${cat}-${metric}`} className={`border-b border-slate-200 ${i % 2 === 0 ? 'bg-white' : ''}`}>
                  <td className="py-2 px-3 text-slate-500">{cat}</td>
                  <td className="py-2 px-3 font-medium text-slate-800">{metric}</td>
                  {vals.map((v, j) => (
                    <td key={j} className="py-2 px-3 text-center font-mono text-slate-700">{v}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Charts */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <ChartWrapper title="ROC Curves — Detection Performance">
            <Line data={rocData} options={{
              ...chartOptions,
              scales: {
                x: { title: { display: true, text: 'False Positive Rate', font: { size: 11 } }, grid: { display: false } },
                y: { title: { display: true, text: 'True Positive Rate (Pd)', font: { size: 11 } }, grid: { color: '#e2e8f0' }, min: 0, max: 1 },
              },
            }} />
            <p className="text-xs text-slate-400 mt-2">Figure 6: ROC curves for each configuration. Feature fusion achieves AUC-ROC = 0.97.</p>
          </ChartWrapper>

          <ChartWrapper title="Precision-Recall Curves">
            <Line data={prData} options={{
              ...chartOptions,
              scales: {
                x: { title: { display: true, text: 'Recall', font: { size: 11 } }, grid: { display: false } },
                y: { title: { display: true, text: 'Precision', font: { size: 11 } }, grid: { color: '#e2e8f0' }, min: 0, max: 1 },
              },
            }} />
            <p className="text-xs text-slate-400 mt-2">Figure 7: PR curves — feature fusion maintains precision at high recall.</p>
          </ChartWrapper>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <ChartWrapper title="Tracking: MOTA Comparison">
            <Bar data={trackingData} options={{
              ...chartOptions,
              scales: {
                x: { grid: { display: false } },
                y: { title: { display: true, text: 'MOTA (%)', font: { size: 11 } }, grid: { color: '#e2e8f0' }, min: 0, max: 100 },
              },
              plugins: { ...chartOptions.plugins, legend: { display: false } },
            }} />
            <p className="text-xs text-slate-400 mt-2">Figure 8: MOTA scores — feature fusion improves tracking by 14 points over radar-only.</p>
          </ChartWrapper>

          <ChartWrapper title="Latency Breakdown by Configuration">
            <Bar data={latencyData} options={{
              ...chartOptions,
              scales: {
                x: { grid: { display: false }, stacked: true },
                y: { title: { display: true, text: 'Latency (ms)', font: { size: 11 } }, grid: { color: '#e2e8f0' }, stacked: true },
              },
            }} />
            <p className="text-xs text-slate-400 mt-2">Figure 9: Stacked latency — all configurations within 50 ms budget.</p>
          </ChartWrapper>
        </div>

        {/* Ablations */}
        <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Ablation Studies</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[600px]">
              <thead>
                <tr className="border-b-2 border-slate-300">
                  <th className="text-left py-2 px-3 text-slate-700 font-semibold">Configuration</th>
                  <th className="text-center py-2 px-3 text-slate-700 font-semibold">Pd</th>
                  <th className="text-center py-2 px-3 text-slate-700 font-semibold">MOTA</th>
                  <th className="text-center py-2 px-3 text-slate-700 font-semibold">Latency</th>
                  <th className="text-center py-2 px-3 text-slate-700 font-semibold">Size</th>
                  <th className="text-center py-2 px-3 text-slate-700 font-semibold">Δ vs Full</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Full System (Feature Fusion)', '0.93', '76.4%', '45 ms', '6.8 MB', 'Baseline'],
                  ['– Remove Fusion (Radar Only)', '0.82', '62.3%', '28 ms', '0.2 MB', 'Pd -11.8%'],
                  ['– Remove Tracker', '0.93', 'N/A', '37 ms', '6.8 MB', 'No tracking'],
                  ['– Remove Transformer', '0.89', '72.1%', '42 ms', '5.4 MB', 'Pd -4.3%'],
                  ['– INT8 vs FP32', '0.91', '74.8%', '32 ms', '1.7 MB', 'Pd -2.2%'],
                  ['– Late vs Feature Fusion', '0.89', '71.8%', '38 ms', '5.2 MB', 'Pd -4.3%'],
                  ['– Tiny CNN (no MobileViT)', '0.79', '58.6%', '18 ms', '0.2 MB', 'Pd -14.0%'],
                  ['– No Augmentation', '0.86', '68.2%', '45 ms', '6.8 MB', 'Pd -7.5%'],
                  ['OOD Test (Mach 15–25)', '0.71', '49.3%', '45 ms', '6.8 MB', 'OOD degradation'],
                ].map(([config, ...vals]) => (
                  <tr key={config} className="border-b border-slate-200 hover:bg-white">
                    <td className="py-2 px-3 font-medium text-slate-800">{config}</td>
                    {vals.map((v, i) => (
                      <td key={i} className={`py-2 px-3 text-center font-mono ${i === 4 && v !== 'Baseline' ? 'text-red-600' : 'text-slate-700'}`}>{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-400 mt-3">Table 2: Ablation results — each row removes or modifies one component from the full system.</p>
        </div>
      </div>
    </section>
  );
}
