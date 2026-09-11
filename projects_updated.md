# Project Portfolio Data

This file contains structured project information for use in a portfolio website.

> **Instruction for the code editor:** Use this file as the source of truth for project content. Replace only the project information and the `LIVE_DEMO_URL` / `GITHUB_REPO_URL` placeholders when real links are provided. Do not invent links, metrics, technologies, or achievements that are not present here. Keep the existing portfolio design unchanged unless explicitly instructed otherwise.

---

## 1. RingWatch — Abuse-Ring Sentinel

**Category:** AI / Graph Neural Networks / Financial Risk / AML

**Description:** A graph-native anti-money laundering and circular collusion detection engine that identifies coordinated financial crime rings using edge-featured Graph Neural Networks, community detection, and explainable audit trails.

### Key Highlights
- Models financial transaction networks as directed multigraphs with accounts as nodes and transactions as edges.
- Uses an edge-featured Graph Neural Network (GINE) with label-balanced sampling to detect coordinated laundering signals.
- Applies Louvain community detection to high-risk subgraphs to extract candidate abuse rings and classify structural patterns such as Fan-Out, Fan-In, Cycle, and Gather-Scatter.
- Benchmarks the graph approach against an XGBoost tabular baseline using a time-based held-out split, PR-AUC, recall, and operational false-positive costs.
- Achieved 0.9804 recall with the Edge-GNN and recovered 76.9% of ground-truth ring patterns (40 / 52).
- Includes a FastAPI advisory layer with scoring, ring discovery, explanations, and persistent audit logging.
- Designed as strictly defense-only and advisory: it flags and explains suspicious activity without autonomous account freezes or transaction blocking.

### Tech Stack
Python, PyTorch Geometric, GINE, XGBoost, NetworkX, Louvain Community Detection, FastAPI, PostgreSQL / SQLite / JSONL, vis-network

### Links
- **Live Demo:** `LIVE_DEMO_URL` not deployed
- **GitHub:** `https://github.com/ABUBAK3R-K/Razorpay-Buildathon`

---

## 2. Samudra Sakshi

**Category:** AI / Computer Vision / Geospatial / Maritime Intelligence / SIH 2026

**Description:** An oil-spill attribution pipeline developed for Smart India Hackathon 2026 Problem Statement 26143 (NTRO), designed to produce evidence-backed attribution packets by detecting and characterising oil spills, modelling backward and forward drift, filtering vessel traffic, and scoring candidate vessels.

### Key Highlights
- Implements an end-to-end pipeline: DETECT → CHARACTERISE → DRIFT → FILTER → SCORE → SERVE.
- Produces an evidence packet rather than an alert and explicitly abstains when no vessel track intersects the hindcast origin window.
- Uses provenance markers (`LIVE`, `PRECOMPUTED`, `SIMULATED`, `MOCK`) to distinguish runtime results, cached results, synthetic data, and prototype screens.
- Includes oil-spill geometry processing, backward and forward drift modelling, AIS track filtering, candidate scoring, and evidence serving.
- Uses a closed-loop evaluation harness with synthetic trials to measure recovery, false attribution, abstention, and age-interval coverage.
- Includes an evidence gate that can trade recovery for fewer false attributions, with 0.10 used as the default operating point in the prototype.
- Includes bidirectional consistency analysis and held-out learned-weight experiments, while keeping the shipped score on the stated hand-set weights.
- Enforces an attribution guarantee in code: ranked MMSI candidates must come from intersecting tracks, and the system abstains when no track intersects the origin tube.
- Current prototype uses synthetic AIS, analytic forcing, and simulated/precomputed detection components; real Sentinel-1, CMEMS, ERA5, and AccessAIS integration are identified as target capabilities.
- Work in progress for the SIH 2026 internal hackathon.

### Tech Stack
Python, NumPy, geospatial geometry processing, AIS data processing, drift modelling, JSON Schema, analytical simulation, prototype web interface

### Links
- **Live Demo:** `https://fantastic-6.vercel.app/`
- **GitHub:** `https://github.com/AbdulWasih05/Fantastic-6`

---

## Link Placeholder Format

When I provide actual links later, replace only:

- `LIVE_DEMO_URL` → actual deployed project URL
- `GITHUB_REPO_URL` → actual GitHub repository URL

If a project has no live demo, keep the Live Demo field as `NOT_AVAILABLE` rather than inventing one.

## Portfolio Selection Guidance

For an AI Engineer-focused portfolio, prioritize these projects visually:

1. **RingWatch** — strongest graph-based AI / financial risk project
2. **Samudra Sakshi** — strongest current SIH / geospatial intelligence project

The descriptions can be shortened for project cards, while the full highlights can be used on individual project detail pages.
