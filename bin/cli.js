#!/usr/bin/env node
import {
  AU_CONSTRUCTION_SEGMENTS,
  AU_CONSTRUCTION_STACKS,
  AU_CONSTRUCTION_PRESETS,
  AU_CONSTRUCTION_STUDY_DEC_2026,
  evaluateAuConstructionQuoting,
  evaluateMarginFloorGate,
  checkSubcontractorGate,
  validateAuAbnMod89,
  getPresetById,
} from '../src/index.js';

const args = process.argv.slice(2);

function getFlag(name, fallback = undefined) {
  const idx = args.indexOf(`--${name}`);
  if (idx === -1) return fallback;
  const next = args[idx + 1];
  if (!next || next.startsWith('--')) return true;
  return next;
}

const hasFlag = (name) => args.includes(`--${name}`);

if (hasFlag('help') || hasFlag('h') || args.length === 0) {
  console.log(`au-construction-ai-estimator v1.0.0
Zero-dependency Australian Construction, Civil & Trades AI tender, quoting,
46-week estimator hours, 2% supplier price-drift margin-leakage modeller,
gross-margin floor quarantine gate, ATO Modulus-89 subcontractor ABN/licence gate,
7-control CSV register exporter, and 14 December 2026 59-site Australian study.
Interactive browser version: https://theaiconsultancy.com.au/construction-trades-ai-quoting-benchmark-australia/

Usage:
  au-construction-ai-estimator --preset qld_electrical_simpro
  au-construction-ai-estimator --preset wa_civil_procore_xero --spec > quoting-guardrails.txt
  au-construction-ai-estimator --preset qld_electrical_simpro --csv > estimator-controls.csv
  au-construction-ai-estimator --segment commercial_electrical --stack simpro --volume 140 --avg-quote 28500 --target-margin 24 --all-controls
  au-construction-ai-estimator --check-abn "51 824 753 556"
  au-construction-ai-estimator --check-margin --quote 28500 --cost 22400 --target-margin 24 --floor-variance 2
  au-construction-ai-estimator --check-subbie --abn "51 824 753 556" --licence-expiry 2027-06-30 --insurance-expiry 2027-06-30 --swms-signed --voc-valid
  au-construction-ai-estimator --study [--json]

Options:
  --preset <id>            Load a preset: ${AU_CONSTRUCTION_PRESETS.map((p) => p.id).join(' | ')}
  --segment <id>           ${Object.keys(AU_CONSTRUCTION_SEGMENTS).join(' | ')}
  --stack <id>             ${Object.keys(AU_CONSTRUCTION_STACKS).join(' | ')}
  --volume <n>             Monthly RFQs, tenders & supplier dockets (10-2000, default: 140)
  --avg-quote <aud>        Average quote / tender value in AUD (500-2500000, default: 28500)
  --target-margin <pct>    Target gross margin % (5-65, default: 24)
  --floor-variance <pct>   Margin-floor quarantine tolerance % (0.5-10, default: 2)
  --price-book-sync        Mark live supplier price-book sync as confirmed
  --estimator-signoff      Mark senior estimator click-to-approve gate as confirmed
  --subbie-gate            Mark subcontractor ABN/QBCC/SWMS/VOC/insurance gate as confirmed
  --variation-ledger       Mark signed variation, dayworks & SOPA retention ledger as confirmed
  --historical-50          Mark 50-historical-quote sandbox test as confirmed
  --all-controls           Mark all 5 construction AI guardrails as confirmed
  --spec                   Print the full Construction AI Quoting Guardrail Specification (.txt)
  --csv                    Export the 7-control Estimator Checklist CSV (CT-01 to CT-07)
  --check-abn <abn>        Validate an 11-digit Australian ABN via ATO Modulus-89 (exit 0 valid / 1 invalid)
  --check-margin           Run deterministic quote margin-floor + 10% AU GST + retention check (exit 0 pass / 2 quarantine)
    --quote <aud>          Quote subtotal ex-GST AUD (for --check-margin)
    --cost <aud>           Direct material + labour + subbie cost ex-GST AUD (for --check-margin)
    --retention <pct>      Security of Payment retention % (default: 5)
  --check-subbie           Run deterministic subcontractor pre-PO compliance gate (exit 0 pass / 2 block)
    --abn <abn>            Subcontractor 11-digit ABN
    --licence-expiry <iso> QBCC / state licence expiry YYYY-MM-DD
    --insurance-expiry <iso> Public liability / workers comp expiry YYYY-MM-DD
    --swms-signed          Site SWMS / WHS induction signed
    --voc-valid            VOC / high-risk plant tickets verified
    --as-of <iso>          Reference date YYYY-MM-DD (default: current UTC date)
  --study                  Print the 14 Dec 2026 59-site AU Construction & Trades study
  --json                   Output structured JSON for CI or estimator workflows
  --version                Print package version
  --help                   Show this help text
`);
  process.exit(0);
}

if (hasFlag('version') || hasFlag('v')) {
  console.log('1.0.1');
  process.exit(0);
}

const asJson = hasFlag('json');

if (hasFlag('check-abn')) {
  const input = typeof getFlag('check-abn') === 'string' ? getFlag('check-abn') : '';
  const res = validateAuAbnMod89(input);
  if (asJson) {
    console.log(JSON.stringify(res, null, 2));
  } else {
    console.log(res.valid ? `VALID ATO Mod-89 ABN: ${res.formatted}` : `INVALID ABN: ${res.reason}`);
  }
  process.exit(res.valid ? 0 : 1);
}

if (hasFlag('check-margin')) {
  const res = evaluateMarginFloorGate({
    quoteExGstAud: getFlag('quote', 28500),
    directCostExGstAud: getFlag('cost', 21660),
    targetMarginPct: getFlag('target-margin', 24),
    marginFloorVariancePct: getFlag('floor-variance', 2),
    retentionPct: getFlag('retention', 5),
  });
  if (asJson) {
    console.log(JSON.stringify(res, null, 2));
  } else {
    console.log(`Action:              ${res.action}`);
    console.log(`Quote (ex-GST):      A$${res.quoteExGstAud.toLocaleString('en-AU', { minimumFractionDigits: 2 })} | 10% AU GST: A$${res.gstAud.toFixed(2)} | Inc-GST: A$${res.quoteIncGstAud.toLocaleString('en-AU', { minimumFractionDigits: 2 })}`);
    console.log(`Direct Cost:         A$${res.directCostExGstAud.toLocaleString('en-AU', { minimumFractionDigits: 2 })} | Gross Profit: A$${res.grossProfitAud.toLocaleString('en-AU', { minimumFractionDigits: 2 })}`);
    console.log(`Actual Gross Margin: ${res.actualMarginPct.toFixed(2)}% (Target: ${res.targetMarginPct.toFixed(1)}% | Floor: ${res.floorMarginPct.toFixed(1)}%)`);
    console.log(`SOPA Retention (${res.retentionPct}%): A$${res.retentionHeldAud.toFixed(2)} | Net Claim (ex-GST): A$${res.netProgressClaimExGstAud.toFixed(2)}`);
    console.log(`Reason:              ${res.reason}`);
  }
  process.exit(res.quarantined ? 2 : 0);
}

if (hasFlag('check-subbie')) {
  const asOfFlag = getFlag('as-of');
  const res = checkSubcontractorGate({
    abn: getFlag('abn', ''),
    licenceExpiry: getFlag('licence-expiry', ''),
    insuranceExpiry: getFlag('insurance-expiry', ''),
    swmsSigned: hasFlag('swms-signed'),
    vocValid: hasFlag('voc-valid'),
    asOfDate: typeof asOfFlag === 'string' && asOfFlag.trim() ? asOfFlag.trim() : undefined,
  });
  if (asJson) {
    console.log(JSON.stringify(res, null, 2));
  } else {
    console.log(`Subcontractor Gate: ${res.action} (passed: ${res.passed})`);
    console.log(`ABN Check:          ${res.abnCheck.valid ? `VALID (${res.abnCheck.formatted})` : res.abnCheck.reason}`);
    if (res.blocks.length) {
      console.log('Blocking Grounds:');
      res.blocks.forEach((b, i) => console.log(`  ${i + 1}. ${b}`));
    }
  }
  process.exit(res.passed ? 0 : 2);
}

if (hasFlag('study')) {
  if (asJson) {
    console.log(JSON.stringify(AU_CONSTRUCTION_STUDY_DEC_2026, null, 2));
  } else {
    const s = AU_CONSTRUCTION_STUDY_DEC_2026;
    const t = s.totals;
    const sw = s.softwareTierTotals;
    console.log(`Australian Construction, Civil & Trades AI Tender, Quoting & Job-Management Benchmark (${s.checkedDate})`);
    console.log(`URLs Checked:                       ${s.urlsChecked} (${s.readableSites} readable sites, ${s.excludedSites} excluded)`);
    console.log(`Pitches AI / Automation:            ${t.mentionsAiOrAuto}/${s.readableSites} (${t.mentionsAiOrAutoPct}%) | Software Tier: ${sw.mentionsAiOrAuto}/${sw.readable} (${sw.mentionsAiOrAutoPct}%)`);
    console.log(`Cites Xero/MYOB/ERP Sync:           ${t.mentionsErpAccountingSync}/${s.readableSites} (${t.mentionsErpAccountingSyncPct}%) | Software Tier: ${sw.mentionsErpAccountingSync}/${sw.readable} (${sw.mentionsErpAccountingSyncPct}%)`);
    console.log(`Cites Margin / Variation Control:   ${t.mentionsMarginOrVariationControl}/${s.readableSites} (${t.mentionsMarginOrVariationControlPct}%) | Software Tier: ${sw.mentionsMarginOrVariationControl}/${sw.readable} (${sw.mentionsMarginOrVariationControlPct}%)`);
    console.log(`Cites AU Subbie / WHS / SWMS:       ${t.mentionsAuSubbieCompliance}/${s.readableSites} (${t.mentionsAuSubbieCompliancePct}%) | Software Tier: ${sw.mentionsAuSubbieCompliance}/${sw.readable} (${sw.mentionsAuSubbieCompliancePct}%)`);
    console.log(`States Human Sign-Off / Approval:   ${t.mentionsHumanSignoffOrAudit}/${s.readableSites} (${t.mentionsHumanSignoffOrAuditPct}%) | Software Tier: ${sw.mentionsHumanSignoffOrAudit}/${sw.readable} (${sw.mentionsHumanSignoffOrAuditPct}%)`);
    console.log(`Publishes AU Hosting / ISO / RBAC:  ${t.mentionsAuHostingOrPrivacy}/${s.readableSites} (${t.mentionsAuHostingOrPrivacyPct}%) | Software Tier: ${sw.mentionsAuHostingOrPrivacy}/${sw.readable} (${sw.mentionsAuHostingOrPrivacyPct}%)`);
    console.log('');
    console.log('Segment Breakdown:');
    for (const seg of s.segments) {
      console.log(`  - ${seg.segment} (n=${seg.readable}): AI/Auto ${seg.aiAutoPct}% | ERP Sync ${seg.erpSyncPct}% | Margin/Var ${seg.marginVarPct}% | Sign-Off ${seg.signoffAuditPct}% | AU Host/Sec ${seg.auDataSecPct}%`);
    }
    console.log('');
    console.log('Verified Guardrail Leaders:');
    for (const v of s.verifiedLeaders) {
      console.log(`  - ${v.name} [${v.segment}]: ${v.note}`);
    }
    console.log('');
    console.log(`Full interactive study: ${s.source}`);
  }
  process.exit(0);
}

const presetId = typeof getFlag('preset') === 'string' ? getFlag('preset') : null;
const preset = presetId ? getPresetById(presetId) : null;
const baseControls = preset ? { ...preset.controls } : {};
const allControls = hasFlag('all-controls');

const controls = {
  livePriceBookSync: allControls || hasFlag('price-book-sync') || Boolean(baseControls.livePriceBookSync),
  seniorEstimatorSignoff: allControls || hasFlag('estimator-signoff') || Boolean(baseControls.seniorEstimatorSignoff),
  subbieLicenceGate: allControls || hasFlag('subbie-gate') || Boolean(baseControls.subbieLicenceGate),
  variationRetentionLedger: allControls || hasFlag('variation-ledger') || Boolean(baseControls.variationRetentionLedger),
  historical50Test: allControls || hasFlag('historical-50') || Boolean(baseControls.historical50Test),
};

const result = evaluateAuConstructionQuoting({
  segment: hasFlag('segment') ? String(getFlag('segment')) : (preset?.segment ?? 'commercial_electrical'),
  stack: hasFlag('stack') ? String(getFlag('stack')) : (preset?.stack ?? 'simpro'),
  monthlyVolume: hasFlag('volume') ? Number(getFlag('volume')) : (preset?.monthlyVolume ?? 140),
  avgQuoteAud: hasFlag('avg-quote') ? Number(getFlag('avg-quote')) : (preset?.avgQuoteAud ?? 28500),
  targetMarginPct: hasFlag('target-margin') ? Number(getFlag('target-margin')) : (preset?.targetMarginPct ?? 24),
  marginFloorVariancePct: hasFlag('floor-variance') ? Number(getFlag('floor-variance')) : (preset?.marginFloorVariancePct ?? 2),
  controls,
});

if (hasFlag('spec')) {
  console.log(result.guardrailSpecTxt);
  process.exit(0);
}

if (hasFlag('csv')) {
  process.stdout.write(result.estimatorChecklistCsv);
  process.exit(0);
}

if (asJson) {
  console.log(JSON.stringify(result, null, 2));
} else {
  console.log(`Verdict:                    ${result.verdict} (severity: ${result.severity})`);
  console.log(`Segment:                    ${result.segment.label}`);
  console.log(`Core Job / ERP Stack:       ${result.stack.label}`);
  console.log(`Monthly RFQs & Dockets:     ${result.monthlyVolume}/mo | Avg Quote: A$${result.avgQuoteAud.toLocaleString('en-AU')}`);
  console.log(`Target Gross Margin:        ${result.targetMarginPct}% (Quarantine +/-${result.marginFloorVariancePct}% / A$${result.floorVarianceThresholdAud.toLocaleString('en-AU')})`);
  console.log(`Estimator Hours Recovered:  ${result.annualEstimatorHoursRecovered} hrs/yr (${result.activeAuWeeks} AU working weeks)`);
  console.log(`2% Price-Drift Margin Risk: A$${result.twoPctDriftExposureAud.toLocaleString('en-AU')}/yr`);
  console.log(`Controls Confirmed:         ${result.passedControls}/${result.maxControls}`);
  console.log('');
  console.log(`Summary: ${result.summary}`);
  if (result.criticalGaps.length > 0) {
    console.log('');
    console.log('Open Gaps To Close Before Go-Live:');
    result.criticalGaps.forEach((g, idx) => console.log(`  ${idx + 1}. ${g}`));
  }
  console.log('');
  console.log('Mandatory Architectural Guardrails:');
  result.guardrailRules.forEach((r, idx) => console.log(`  ${idx + 1}. ${r}`));
}

process.exit(result.severity === 'high' ? 2 : 0);
