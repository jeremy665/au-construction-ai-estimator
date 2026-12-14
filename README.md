# au-construction-ai-estimator

Zero-dependency MIT CLI and Node.js ES module for deterministic **Australian Construction, Civil & Trades AI Tender, Quoting & Job-Management** readiness screening, 46-week estimator hours modelling, **2% supplier price-drift margin-leakage exposure**, gross-margin floor quarantine with 10% AU GST & Security of Payment retention splits, **ATO Modulus-89 subcontractor ABN/licence/SWMS/VOC expiry gates**, 7-control CSV estimator registers (CT-01 to CT-07), and the **14 December 2026 59-site Australian construction & trades study**.

Built to accompany the interactive browser benchmark and full 59-site Australian study at [theaiconsultancy.com.au/construction-trades-ai-quoting-benchmark-australia/](https://theaiconsultancy.com.au/construction-trades-ai-quoting-benchmark-australia/).

## Why this exists

Australian commercial electrical, civil/mining, residential building, and multi-branch plumbing/HVAC contractors face razor-thin tender margins where a stale wholesaler price book (Reece, Rexel, MM, Tradelink, Bunnings Trade) or an unapproved AI draft quote quietly destroys job gross profit. Meanwhile, subcontractor purchase orders must verify active Australian Business Numbers (ATO Modulus-89), QBCC/NSW/VIC contractor licences, signed SWMS/WHS inductions, VOC plant tickets, and current public liability / workers compensation certificates prior to release.

In our **14 December 2026 body-only static-HTML scan of 73 Australian trade job-management software platforms, construction tech & compliance vendors, Tier-1/mid-tier commercial & civil contractors, and trade supply/hire distributors** (59 readable public homepages):

- **36% (21 / 59)** overall and **71% (20 / 28)** of trade & construction software platforms pitch AI or workflow automation (**80%** in Construction Tech, Tenders & Compliance; **62%** in Trade Job-Management Software).
- **25% (15 / 59)** overall (**69%** of trade job-management software) advertise Xero, MYOB, or ERP sync, and **32% (19 / 59; 68% of software)** advertise margin, costing, or variation control.
- Yet only **10% (6 / 59; 21% of software)** publicly state a human sign-off or approval gate before sensitive quote, claim, or docket actions (**AroFlo, Ascora, NextMinute, Felix, Payapps, Varicon**).
- Only **7% (4 / 59; 14% of software)** publish explicit Australian data hosting, ISO/IEC 27001, or AWS encryption/RBAC posture on their landing page (**FieldInsight, Donesafe, Rapid Global, Varicon**).
- **0% (0 / 9)** of readable Australian trade wholesalers and plant-hire suppliers (Acrow, Coates, Kennards, Reece, Tradelink, Bunnings Trade, Blackwoods, Boral, CSR) surface public price-book API or digital quoting automation details on their homepages.

## Quick start (npx / CLI)

```bash
# 1. Benchmark a QLD Commercial Electrical contractor running Simpro (safe 5/5 pilot)
npx au-construction-ai-estimator --preset qld_electrical_simpro

# 2. Export the full Construction AI Quoting Guardrail Specification (.txt) for WA Civil (Procore + Xero)
npx au-construction-ai-estimator --preset wa_civil_procore_xero --spec > quoting-guardrails.txt

# 3. Export the 7-control Estimator Checklist CSV (CT-01 through CT-07)
npx au-construction-ai-estimator --preset qld_electrical_simpro --csv > estimator-controls.csv

# 4. Run a margin-leakage CI gate (returns exit code 2 when controls are missing or margin drifts below floor)
npx au-construction-ai-estimator --preset vic_builder_buildxact --json
npx au-construction-ai-estimator --check-margin --quote 28500 --cost 22600 --target-margin 24 --floor-variance 2

# 5. Validate a subcontractor 11-digit ABN (official ATO Modulus-89 checksum) or full pre-PO compliance gate
npx au-construction-ai-estimator --check-abn "51 824 753 556"
npx au-construction-ai-estimator --check-subbie --abn "51 824 753 556" --licence-expiry 2027-06-30 --insurance-expiry 2027-06-30 --swms-signed --voc-valid

# 6. Print the 14 December 2026 59-site Australian Construction & Trades study (supports --json)
npx au-construction-ai-estimator --study
```

## ES Module API

```js
import {
  evaluateAuConstructionQuoting,
  evaluateMarginFloorGate,
  checkSubcontractorGate,
  validateAuAbnMod89,
  getPresetById,
  AU_CONSTRUCTION_STUDY_DEC_2026,
} from 'au-construction-ai-estimator';

const report = evaluateAuConstructionQuoting({
  segment: 'civil_mining_subbie',
  stack: 'procore_xero',
  monthlyVolume: 95,
  avgQuoteAud: 85000,
  targetMarginPct: 20,
  marginFloorVariancePct: 1.5,
  controls: {
    livePriceBookSync: false,
    seniorEstimatorSignoff: true,
    subbieLicenceGate: true,
    variationRetentionLedger: false,
    historical50Test: false,
  },
});

console.log(report.severity);                      // 'high' ('safe' | 'high' | 'native')
console.log(report.verdict);                       // 'HIGH MARGIN-LEAK RISK'
console.log(report.annualEstimatorHoursRecovered); // 46-week AU modelled hours/yr
console.log(report.twoPctDriftExposureAud);        // AUD/yr exposed to 2% supplier price drift

const marginCheck = evaluateMarginFloorGate({
  quoteExGstAud: 28500,
  directCostExGstAud: 22600,
  targetMarginPct: 24,
  marginFloorVariancePct: 2,
  retentionPct: 5,
});
console.log(marginCheck.action); // 'QUARANTINE_SENIOR_ESTIMATOR'

const abn = validateAuAbnMod89('51 824 753 556');
console.log(abn.valid); // true
```

## December 2026 Australian construction & trades benchmark (59 readable sites)

| Australian Construction & Trades Segment | Readable (Checked) | AI / Auto | ERP / Xero Sync | Margin / Variation | AU Subbie / SWMS | Human Sign-Off | AU Host / ISO / RBAC |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Trade Job-Management & Estimating Software** | 13 (16) | 62% | 69% | 69% | 46% | 23% | 8% |
| **Construction Tech, Tenders & Compliance** | 15 (18) | 80% | 40% | 67% | 27% | 20% | 20% |
| **AU Commercial & Civil Contractors** | 22 (28) | 5% | 0% | 0% | 9% | 0% | 0% |
| **AU Trade Supply, Plant Hire & Materials** | 9 (11) | 0% | 0% | 0% | 0% | 0% | 0% |
| **Software Tier Subtotal (28 platforms)** | **28 (34)** | **71%** | **54%** | **68%** | **36%** | **21%** | **14%** |
| **Combined Sample (14 Dec 2026, 73 checked)** | **59 (73)** | **36%** | **25%** | **32%** | **20%** | **10%** | **7%** |

*Observational body-only static-HTML homepage snapshot (14 December 2026); absence of wording on a landing page never alleges product or statutory deficiency. Operational engineering helper only, not formal legal, QBCC, or quantity surveying advice.*

## Engineering guardrails modelled

- **Deterministic financial math only:** LLMs parse messy PDF tenders, drawings notes, and supplier emails into typed JSON; all unit sums, markups, 10% AU GST, Security of Payment retention splits, and ATO Modulus-89 ABN checks run strictly in version-controlled code.
- **Draft-only ERP / Job-SaaS writes:** AI writes Pending/Draft quotes, variations, and supplier bills inside Simpro, Procore + Xero, Buildxact, or AroFlo linked verbatim to the source PDF page. Only an authorised Australian estimator or project manager can click Send or Approve.
- **Small 1-6 van trade honesty check:** Below ~35 monthly RFQs/dockets and A$5,000 average job size, the engine returns `USE NATIVE TRADE SAAS FIRST` rather than over-engineering custom AI.

## Links and resources

- Interactive Browser Benchmark & 14 Dec 2026 59-Site AU Construction Study: [theaiconsultancy.com.au/construction-trades-ai-quoting-benchmark-australia/](https://theaiconsultancy.com.au/construction-trades-ai-quoting-benchmark-australia/)
- Brisbane & Queensland Construction, Trades & Resources AI Consulting: [theaiconsultancy.com.au/ai-consulting-brisbane/](https://theaiconsultancy.com.au/ai-consulting-brisbane/)
- Perth & WA Civil, Mining Services & Resources AI Consulting: [theaiconsultancy.com.au/ai-consulting-perth/](https://theaiconsultancy.com.au/ai-consulting-perth/)
- Australian Xero & ERP AI Integration Guardrails: [theaiconsultancy.com.au/xero-erp-ai-integration-australia/](https://theaiconsultancy.com.au/xero-erp-ai-integration-australia/)
- Documentation & Live Browser Checker (GitHub Pages): [jeremy665.github.io/au-construction-ai-estimator/](https://jeremy665.github.io/au-construction-ai-estimator/)
- Sibling MIT Packages: [au-legal-accounting-ai-audit](https://jeremy665.github.io/au-legal-accounting-ai-audit/) | [au-health-ndis-ai-privacy](https://jeremy665.github.io/au-health-ndis-ai-privacy/) | [au-app-adm-checker](https://jeremy665.github.io/au-app-adm-checker/) | [au-ai-agency-tco](https://jeremy665.github.io/au-ai-agency-tco/) | [au-gst-invoice-validator](https://jeremy665.github.io/au-gst-invoice-validator/) | [AU SMB AI Benchmark 2026](https://jeremy665.github.io/au-smb-ai-automation-benchmark-2026/)
- Published by: [The AI Consultancy Australia](https://theaiconsultancy.com.au/)

## License

MIT
