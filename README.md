# DocOps AI — Enterprise Document Intelligence & Decision Platform

> **From Documents → Decisions → Actions**

DocOps AI transforms complex enterprise documents such as tenders, contracts, compliance frameworks, policies, procurement guidelines, grants, and institutional SOPs into structured, actionable intelligence.

---

## 🌟 Key Features

- **Executive Overview & Dynamic Readiness Gauge**: Deterministic compliance score dynamically weighted across evidence coverage, open risks, and clause discrepancies.
- **Document Intelligence Vault**: Ingest PDF, DOCX, and XLSX files with live multi-stage AI extraction (OCR → Requirements & Risks → Gap & Evidence Mapping).
- **Deep Document Analysis**: Detailed breakdown featuring AI Executive Summaries, Key Findings, Chronological Deadlines, and Bidder Eligibility Matrices.
- **Requirements & Compliance Matrix**: Clause-level compliance tracking with confidence tagging (`Verified`, `Inferred`, `Uncertain`), gap auditing, and evidence attachment.
- **Risks & Conflict Detection Engine**: Side-by-side clause discrepancy comparator with pre-bid clarification query letter drafting and liability exposure calculation.
- **Evidence & Credentials Repository**: Audit-ready vault for ISO certifications, SOC 2 reports, audited financials, and credentials.
- **Action Items & Resolution Management**: Dual Kanban Board and Table List views for assigning and tracking gap mitigations.
- **Workflow Automation Pipelines**: 5-stage automated pipeline with live execution simulation, confidence threshold gates, and reviewer role assignments.
- **Ask DocOps AI**: Conversational assistant strictly grounded in document context with verbatim OCR page citations.
- **Intelligence & SLA Analytics**: Recharts data visualizations for readiness trends, risk distributions, and requirement completion metrics.
- **Global Search (Ctrl + K / Cmd + K)**: Universal keyboard-driven search across all documents, requirements, risks, actions, and evidence.

---

## 🛠️ Tech Stack

- **Framework**: React 18 with TypeScript & Vite
- **Styling**: Tailwind CSS & Vanilla CSS Design Tokens
- **Icons**: Lucide React
- **Charts**: Recharts
- **Typography**: Inter & JetBrains Mono

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/KrishKumar3k/DocOps_AI.git
cd DocOps_AI

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:3000/`.

### Production Build

```bash
npm run build
npm run preview
```

---

## 🔒 Security & Privacy Governance

- **Deterministic Grounding**: Every AI finding is cited with exact page numbers and OCR snippets.
- **Zero Confidential Leakage**: No API keys, credentials, or private workspace data committed.
- **PII Redaction**: Configurable masking for sensitive identity and banking details.
