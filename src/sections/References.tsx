import { useEffect, useRef } from 'react';

export default function References() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) e.target.classList.add('visible'); }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="references" ref={ref} className="section-card bg-slate-50 py-24">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="text-sm font-semibold text-blue-600 uppercase tracking-widest">Section 12</span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-2 mb-4">References & Reproducibility</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 rounded-full" />
        </div>

        <div className="space-y-8">
          {/* Repo skeleton */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h3 className="text-lg font-bold text-slate-900 mb-4">📁 Repository Structure</h3>
            <div className="bg-slate-900 rounded-xl p-5 overflow-x-auto">
              <pre className="text-sm font-mono text-green-400 leading-relaxed">
{`ai-defense-system/
├── README.md                    # Setup, usage, reproduction guide
├── configs/
│   ├── detector/
│   │   ├── tiny_cnn.yaml        # Tiny CNN architecture config
│   │   ├── mobilevit_xs.yaml    # MobileViT config
│   │   └── hybrid_cnn_xfmr.yaml # Hybrid CNN+Transformer config
│   ├── tracker/
│   │   ├── ekf.yaml             # EKF parameters
│   │   ├── ukf.yaml             # UKF parameters
│   │   └── imm.yaml             # IMM model config
│   ├── fusion/
│   │   ├── late_fusion.yaml     # Late fusion config
│   │   └── feature_fusion.yaml  # Feature-level config
│   ├── edge/
│   │   ├── coral_tpu.yaml       # Pi + Coral deployment
│   │   └── jetson_nano.yaml     # Jetson deployment
│   └── experiment/
│       ├── baseline.yaml        # Baseline experiment
│       ├── ablation.yaml        # Ablation sweeps
│       └── eval.yaml            # Full evaluation
├── data/
│   ├── data_card.md             # Full data documentation
│   ├── simulator/
│   │   ├── radar_sim.py         # Radar range-Doppler generator
│   │   ├── ir_eo_sim.py         # IR/EO frame renderer
│   │   ├── dynamics.py          # 6-DOF trajectory model
│   │   └── clutter.py           # Noise & clutter models
│   └── splits/
│       ├── train_manifest.json  # Training sample list
│       ├── val_manifest.json    # Validation sample list
│       └── test_manifest.json   # Test sample list (held-out)
├── models/
│   ├── detector/
│   │   ├── tiny_cnn.py          # Tiny CNN implementation
│   │   ├── mobilevit_xs.py      # MobileViT implementation
│   │   └── hybrid.py            # Hybrid CNN+Transformer
│   ├── tracker/
│   │   ├── kalman.py            # EKF/UKF implementation
│   │   └── imm.py               # IMM framework
│   └── fusion/
│       ├── late.py              # Late fusion module
│       └── feature.py           # Feature-level fusion
├── training/
│   ├── train_detector.py        # Training script
│   ├── train_fusion.py          # Joint fusion training
│   ├── quantize.py              # PTQ + QAT quantization
│   └── evaluate.py              # Full evaluation pipeline
├── edge/
│   ├── export_tflite.py         # TFLite export for Coral
│   ├── export_tensorrt.py       # TensorRT export for Jetson
│   ├── profile.py               # Latency/memory/power profiling
│   └── deploy.py                # Deployment automation
├── safety/
│   ├── grad_cam.py              # Grad-CAM saliency
│   ├── shap_lite.py             # SHAP feature importance
│   ├── audit_log.py             # Audit log generator
│   └── fail_safe.py             # Fail-safe mode handler
└── docs/
    ├── architecture.md          # Architecture documentation
    ├── evaluation_report.md     # Full results
    ├── safety_assessment.md     # Safety analysis
    └── limitations.md           # Known limitations`}
              </pre>
            </div>
          </div>

          {/* How to regenerate */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h3 className="text-lg font-bold text-slate-900 mb-4">🔄 How to Regenerate & Reproduce</h3>
            <div className="bg-slate-900 rounded-xl p-5 overflow-x-auto mb-4">
              <pre className="text-sm font-mono text-cyan-400 leading-relaxed">
{`# 1. Setup environment
conda create -n ai-defense python=3.10
conda activate ai-defense
pip install -r requirements.txt

# 2. Regenerate synthetic dataset
python data/simulator/dynamics.py --config configs/experiment/baseline.yaml
python data/simulator/radar_sim.py --trajectories output/trajectories/
python data/simulator/ir_eo_sim.py --trajectories output/trajectories/
python data/simulator/clutter.py --config configs/experiment/baseline.yaml
python data/generate_splits.py --seed 42

# 3. Train detector
python training/train_detector.py --config configs/detector/mobilevit_xs.yaml

# 4. Train fusion model
python training/train_fusion.py --config configs/fusion/feature_fusion.yaml

# 5. Quantize for edge
python training/quantize.py --checkpoint outputs/best_model.pt --method ptq

# 6. Full evaluation
python training/evaluate.py --config configs/experiment/eval.yaml

# 7. Profile on edge device
python edge/profile.py --model outputs/quantized.tflite --device coral_tpu

# 8. Generate report
python docs/generate_report.py --results outputs/eval_results/`}
              </pre>
            </div>
            <p className="text-sm text-slate-600">All experiments are seeded for full reproducibility. Configuration files contain all hyperparameters. Results can be reproduced on any machine with sufficient GPU memory (&gt;8 GB for training, no GPU needed for eval).</p>
          </div>

          {/* Experiment configs example */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h3 className="text-lg font-bold text-slate-900 mb-4">⚙️ Sample Experiment Config</h3>
            <div className="bg-slate-900 rounded-xl p-5 overflow-x-auto">
              <pre className="text-sm font-mono text-yellow-400 leading-relaxed">
{`# configs/experiment/baseline.yaml
experiment:
  name: "baseline_feature_fusion"
  seed: 42
  deterministic: true

data:
  simulator: "6dof"
  radar:
    prf: 10000        # Hz
    frequency: 10e9   # X-band
    range_bins: 256
    doppler_bins: 128
    snr_range: [5, 30]  # dB
  ir_eo:
    resolution: [640, 512]
    frame_rate: 30
    bands: ["mwir", "visible"]
  augmentation:
    - flip_horizontal
    - rotate_15
    - gaussian_noise_snr_sweep
    - motion_blur
  split:
    train: 0.70
    val: 0.15
    test: 0.15
    stratify_by: ["mach_regime", "clutter_level"]
    no_trajectory_overlap: true

model:
  detector: "mobilevit_xs"
  tracker: "imm_ekf"
  fusion: "feature_level"
  quantization: "int8_ptq"

training:
  epochs: 100
  batch_size: 32
  optimizer: "adamw"
  lr: 0.001
  scheduler: "cosine"
  early_stopping_patience: 15

evaluation:
  metrics: ["pd", "far", "auc_roc", "auc_pr", "mota", "motp", "idf1"]
  confidence_threshold: [0.3, 0.5, 0.7, 0.9]
  ablations:
    - remove_fusion
    - remove_tracker
    - remove_transformer
    - int8_vs_fp32
    - late_vs_feature_fusion
    - tiny_cnn_vs_mobilevit

edge:
  targets: ["coral_tpu", "jetson_nano"]
  latency_budget_ms: 50
  power_budget_w: 10
  model_size_budget_mb: 50`}
              </pre>
            </div>
          </div>

          {/* Limitations */}
          <div className="bg-amber-50 rounded-2xl border border-amber-200 p-6">
            <h3 className="text-lg font-bold text-amber-900 mb-4">⚠️ Known Limitations</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold text-amber-800 text-sm mb-2">Data Limitations</h4>
                <ul className="space-y-1 text-xs text-amber-700">
                  <li>• All data is <strong>synthetic</strong> — sim-to-real gap not quantified</li>
                  <li>• Radar simulator uses simplified clutter models</li>
                  <li>• IR/EO rendering lacks full atmospheric propagation</li>
                  <li>• No real sensor noise profiles or calibration artifacts</li>
                  <li>• Trajectories may not cover all real-world scenarios</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-amber-800 text-sm mb-2">System Limitations</h4>
                <ul className="space-y-1 text-xs text-amber-700">
                  <li>• <strong>No adversarial robustness</strong> testing beyond basic OOD</li>
                  <li>• Single-node only — no distributed deployment</li>
                  <li>• Acoustic sensor integration deferred to future work</li>
                  <li>• No formal verification or certification</li>
                  <li>• Operator UI is functional prototype, not production-grade</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-amber-800 text-sm mb-2">Evaluation Limitations</h4>
                <ul className="space-y-1 text-xs text-amber-700">
                  <li>• Metrics computed on synthetic test set only</li>
                  <li>• No cross-domain transfer evaluation</li>
                  <li>• Long-duration stress tests limited to 1 hour runs</li>
                  <li>• Thermal throttling not fully characterized</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-amber-800 text-sm mb-2">Ethical Considerations</h4>
                <ul className="space-y-1 text-xs text-amber-700">
                  <li>• <strong>No targeting guidance</strong> — situational awareness only</li>
                  <li>• Dual-use technology — responsible disclosure applied</li>
                  <li>• All results clearly marked as simulation-based</li>
                  <li>• Human-in-the-loop mandatory for all critical decisions</li>
                </ul>
              </div>
            </div>
          </div>

          {/* References */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h3 className="text-lg font-bold text-slate-900 mb-4">📚 Key References</h3>
            <ol className="space-y-2 text-sm text-slate-600 list-decimal list-inside">
              <li>MobileViT: Light-weight, General-purpose, and Mobile-friendly Vision Transformer. Mehta & Rastegari, 2022.</li>
              <li>Interacting Multiple Model Algorithm for Target Tracking. Blom & Bar-Shalom, 1988.</li>
              <li>Quantization-Aware Training for Edge AI. Jacob et al., 2018 (TensorFlow Lite).</li>
              <li>Grad-CAM: Visual Explanations from Deep Networks. Selvaraju et al., 2017.</li>
              <li>A Unified Approach to Interpreting Model Predictions (SHAP). Lundberg & Lee, 2017.</li>
              <li>MOTChallenge: Evaluation Toolkit for Multiple Object Tracking. Bernardin & Stiefelhagen, 2008.</li>
              <li>Range-Doppler Radar Signal Processing. Richards, 2014.</li>
              <li>Feature-Level Sensor Fusion for Target Detection. Dasarathy, 1997.</li>
              <li>Covariance Intersection for Distributed Fusion. Julier & Uhlmann, 1997.</li>
              <li>Edge AI: Vision Models on Mobile Devices. Howard et al., 2019 (EfficientNet/MobileNet).</li>
            </ol>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-24 bg-navy-900 py-12 no-print">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="font-bold text-white text-lg mb-3">AI Defense System</h4>
              <p className="text-slate-400 text-sm leading-relaxed">
                Edge-deployed perimeter & airspace situational awareness. Simulation-based research prototype. No operational deployment.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-white text-sm mb-3">Quick Links</h4>
              <div className="space-y-1 text-sm">
                {[
                  ['Overview', 'problem'],
                  ['Architecture', 'architecture'],
                  ['Demo', 'demo'],
                  ['Supervisor Deck', 'supervisor'],
                  ['References', 'references'],
                ].map(([label, id]) => (
                  <button
                    key={id}
                    onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })}
                    className="block text-slate-400 hover:text-blue-400 transition-colors"
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-bold text-white text-sm mb-3">Reproducibility</h4>
              <p className="text-slate-400 text-sm leading-relaxed">
                All experiments reproducible via configuration files. Synthetic data regeneratable from simulator. See Section 12 for full instructions.
              </p>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-xs">
              © 2025 AI Defense System Research Project. Simulation-based results only. No targeting guidance.
            </p>
            <div className="flex items-center gap-4 text-xs text-slate-500">
              <span>Built with React + Tailwind CSS</span>
              <span>•</span>
              <span>Static SPA</span>
              <span>•</span>
              <button onClick={() => window.print()} className="text-blue-400 hover:text-blue-300">Print Summary</button>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
}
