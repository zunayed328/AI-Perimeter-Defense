# AI Perimeter Defense

An interactive design document for an edge-AI system that would detect, classify and track fast aerial objects by combining radar with infrared and optical cameras. It presents the whole concept as a single web page with clickable diagrams, charts and an animated display.

The concept covers situational awareness only. It gives no targeting guidance, and every alert goes to a human operator.

## Status

This repository contains the web presentation, not the detection system itself. There are no trained models, simulator or tracking code here. The accuracy, latency and power figures on the page are illustrative values written into the page, and the live display is an animation.

## What the page covers

| Section | Contents |
|:--|:--|
| Problem and scope | Goals, constraints and what is out of scope |
| System architecture | Clickable diagram from sensors to the operator display |
| Data simulation | Plan for synthetic radar and infrared data |
| Models and methods | Tiny CNN, MobileViT and a CNN with transformer, plus Kalman filter tracking |
| Edge deployment | Raspberry Pi 4 with Coral TPU, Jetson Nano and FPGA compared |
| Real-time pipeline | Timing budget, with a target under 50 ms per cycle |
| Evaluation | Example ROC, precision-recall and tracking charts |
| Explainability | How the system would explain its decisions |
| Demo | Animated operator display with four sample tracks |
| Supervisor deck | Printable summary with a 12-month timeline |

## Built with

React 19, TypeScript, Vite 7, Tailwind CSS 4 and Chart.js. The production build is a single HTML file, so it can be opened or shared without a server.

## Run it locally

You need Node.js 20.19 or newer.

```bash
git clone https://github.com/zunayed328/AI-Perimeter-Defense.git
cd AI-Perimeter-Defense
npm install
npm run dev
```

Vite prints the local address, usually [http://localhost:5173](http://localhost:5173). To create the single-file version, run `npm run build` and open `dist/index.html`.

## Files

| Path | Contents |
|:--|:--|
| `src/App.tsx` | Page layout and navigation |
| `src/sections` | One file per section |

## Author

Mohammad Zunayed, [GitHub](https://github.com/zunayed328), [LinkedIn](https://www.linkedin.com/in/mohammad-zunayed-7793122a3/)
