DocOps AI — Enterprise Document Intelligence & Decision Platform

«From Documents → Decisions → Actions»

DocOps AI is an enterprise document intelligence platform that transforms complex documents into structured, actionable insights.

It helps users analyze tenders, contracts, compliance frameworks, policies, procurement guidelines, grants, and institutional SOPs through AI-powered document analysis, compliance tracking, risk identification, and evidence management.

---

📑 Table of Contents

- "Key Features" (#-key-features)
- "Technology Stack" (#️-technology-stack)
- "Getting Started" (#-getting-started)
- "Production Build" (#-production-build)
- "Security and Privacy" (#-security-and-privacy-governance)

---

🌟 Key Features

1. Document Intelligence

- Document Intelligence Vault: Supports PDF, DOCX, and XLSX document ingestion.
- Multi-stage AI Extraction: Processes documents through OCR, requirements and risk identification, and evidence mapping.
- Deep Document Analysis: Provides executive summaries, key findings, chronological deadlines, and bidder eligibility matrices.

2. Compliance and Risk Management

- Requirements & Compliance Matrix: Tracks individual clauses using "Verified", "Inferred", and "Uncertain" confidence labels.
- Risk & Conflict Detection: Identifies clause discrepancies and supports pre-bid clarification query drafting.
- Evidence & Credentials Repository: Organizes ISO certifications, SOC 2 reports, audited financial statements, and other credentials.

3. Workflow and Productivity

- Executive Overview: Displays a dynamic readiness gauge based on evidence coverage, open risks, and clause discrepancies.
- Action Management: Offers Kanban Board and Table List views for tracking gap-resolution activities.
- Workflow Automation: Provides a five-stage pipeline with confidence thresholds and reviewer role assignments.
- Global Search: Supports keyboard-driven search using "Ctrl + K" or "Cmd + K".

4. AI and Analytics

- Ask DocOps AI: Provides a conversational assistant grounded in document context with page citations.
- Intelligence & SLA Analytics: Uses Recharts visualizations to display readiness trends, risk distributions, and requirement completion metrics.

---

🛠️ Technology Stack

Technology| Purpose
React 18| Frontend framework
TypeScript| Type-safe development
Vite| Development and build tooling
Tailwind CSS| Utility-first styling
Vanilla CSS| Custom styling and design tokens
Lucide React| Icon library
Recharts| Data visualization
Inter| Primary typography
JetBrains Mono| Monospaced typography

---

🚀 Getting Started

Follow these steps to run DocOps AI locally.

Prerequisites

Make sure you have the following installed:

- Node.js (version 18 or later recommended)
- npm or Yarn
- Git

Installation

Step 1: Clone the repository

git clone https://github.com/KrishKumar3k/DocOps_AI.git

Step 2: Navigate to the project folder

cd DocOps_AI

Step 3: Install dependencies

npm install

Step 4: Start the development server

npm run dev

Open the local URL displayed by Vite in your terminal. The configured development port is "3000".

---

📦 Production Build

To create a production-ready build, run:

npm run build

To preview the production build locally:

npm run preview

---

🔒 Security & Privacy Governance

DocOps AI includes security-focused capabilities designed to support responsible document handling.

- Deterministic Grounding: AI findings are associated with document page references and OCR snippets.
- Credential Protection: API keys, passwords, and private workspace information should never be committed to the repository.
- PII Redaction: Supports configurable masking of sensitive identity and banking information.

Always review files before committing or sharing them to avoid exposing confidential information.

---

DocOps AI — Turning Complex Documents into Actionable Intelligence..
