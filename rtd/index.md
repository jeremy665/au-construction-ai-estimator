# au-construction-ai-estimator (MIT CLI & ES Module)

Zero-dependency Node.js 18+ CLI and ES module for deterministic **Australian Construction, Civil & Trades AI Tender, Quoting & Job-Management** readiness auditing, 46-week estimator hours modelling, **2% supplier price-drift margin-leakage exposure**, gross-margin floor quarantine with 10% AU GST & Security of Payment retention splits, **ATO Modulus-89 subcontractor ABN/licence/SWMS/VOC expiry gates**, and 7-control CSV estimator registers (CT-01 to CT-07).

- Interactive Browser Checker & 14 Dec 2026 59-Site AU Study: [theaiconsultancy.com.au/construction-trades-ai-quoting-benchmark-australia/](https://theaiconsultancy.com.au/construction-trades-ai-quoting-benchmark-australia/)
- Brisbane & Queensland Construction & Trades AI Guide: [theaiconsultancy.com.au/ai-consulting-brisbane/](https://theaiconsultancy.com.au/ai-consulting-brisbane/)
- Perth & WA Civil & Mining Subcontractor AI Guide: [theaiconsultancy.com.au/ai-consulting-perth/](https://theaiconsultancy.com.au/ai-consulting-perth/)
- Australian Xero & ERP AI Integration Architecture: [theaiconsultancy.com.au/xero-erp-ai-integration-australia/](https://theaiconsultancy.com.au/xero-erp-ai-integration-australia/)
- Published by: [The AI Consultancy Australia](https://theaiconsultancy.com.au/)
- npm Package: [npmjs.com/package/au-construction-ai-estimator](https://www.npmjs.com/package/au-construction-ai-estimator)
- Live Browser Quick Checker (GitHub Pages): [jeremy665.github.io/au-construction-ai-estimator/](https://jeremy665.github.io/au-construction-ai-estimator/)

## 14 December 2026 Empirical Benchmark (59 Readable AU Sites)

Across 59 unique readable Australian trade job-management software platforms, construction tech & compliance vendors, commercial & civil contractors, and trade supply/plant-hire distributors (73 URLs checked on 14 December 2026):

- **36% (21 / 59)** overall and **71% (20 / 28)** of trade & construction software platforms pitch AI or workflow automation (**80%** in Construction Tech; **62%** in Trade Software).
- **25% (15 / 59; 69% of trade software)** advertise Xero, MYOB, or ERP sync, and **32% (19 / 59; 68% of software)** advertise margin or variation control.
- Only **10% (6 / 59; 21% of software)** state a human sign-off or approval gate publicly (**AroFlo, Ascora, NextMinute, Felix, Payapps, Varicon**).
- Only **7% (4 / 59; 14% of software)** publish AU data hosting, ISO/IEC 27001, or AWS encryption/RBAC posture (**FieldInsight, Donesafe, Rapid Global, Varicon**).
- **0% (0 / 9)** of readable Australian trade wholesalers and hire suppliers surface public price-book API or digital quoting details on their homepages.

## CLI Usage

```bash
npx au-construction-ai-estimator --preset qld_electrical_simpro
npx au-construction-ai-estimator --preset wa_civil_procore_xero --spec > quoting-guardrails.txt
npx au-construction-ai-estimator --preset qld_electrical_simpro --csv > estimator-controls.csv
npx au-construction-ai-estimator --check-abn "51 824 753 556"
npx au-construction-ai-estimator --check-margin --quote 28500 --cost 22600 --target-margin 24 --floor-variance 2
npx au-construction-ai-estimator --study --json
```
