import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  AU_CONSTRUCTION_SEGMENTS,
  AU_CONSTRUCTION_STACKS,
  AU_CONSTRUCTION_CONTROLS,
  AU_CONSTRUCTION_PRESETS,
  AU_CONSTRUCTION_STUDY_DEC_2026,
  getPresetById,
  validateAuAbnMod89,
  evaluateMarginFloorGate,
  checkSubcontractorGate,
  evaluateAuConstructionQuoting,
  generateGuardrailSpecTxt,
  buildEstimatorChecklistCsv,
} from '../src/index.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CLI = path.join(ROOT, 'bin', 'cli.js');

test('evaluateAuConstructionQuoting marks fully guarded QLD Commercial Electrical (Simpro) preset as safe', () => {
  const preset = getPresetById('qld_electrical_simpro');
  assert.ok(preset);
  const res = evaluateAuConstructionQuoting(preset);
  assert.equal(res.severity, 'safe');
  assert.equal(res.verdict, 'SAFE PILOT WITH ESTIMATOR GATE');
  assert.equal(res.passedControls, 5);
  assert.equal(res.maxControls, 5);
  assert.equal(res.isNativeFirst, false);
  assert.equal(res.criticalGaps.length, 0);
  assert.equal(res.activeAuWeeks, 46);
  assert.ok(res.annualEstimatorHoursRecovered > 250);
  assert.ok(res.twoPctDriftExposureAud > 100000);
  assert.equal(res.floorVarianceThresholdAud, 570);
  assert.ok(res.guardrailSpecTxt.includes('Simpro REST API'));
  assert.ok(res.estimatorChecklistCsv.includes('CT-01'));
  assert.ok(res.estimatorChecklistCsv.includes('CT-07'));
  assert.equal(res.estimatorChecklistCsv.trim().split('\n').length, 8);
  assert.ok(!res.guardrailSpecTxt.includes('\u2014'));
  assert.ok(!res.estimatorChecklistCsv.includes('\u2014'));
});

test('evaluateAuConstructionQuoting flags HIGH MARGIN-LEAK RISK on WA Civil and VIC Builder presets', () => {
  const wa = evaluateAuConstructionQuoting(getPresetById('wa_civil_procore_xero'));
  assert.equal(wa.severity, 'high');
  assert.equal(wa.verdict, 'HIGH MARGIN-LEAK RISK');
  assert.equal(wa.passedControls, 2);
  assert.ok(wa.criticalGaps.some((g) => /Stale material\/supplier pricing risk/i.test(g)));
  assert.ok(wa.criticalGaps.some((g) => /Security of Payment/i.test(g)));
  assert.ok(wa.twoPctDriftExposureAud > 200000);

  const vic = evaluateAuConstructionQuoting(getPresetById('vic_builder_buildxact'));
  assert.equal(vic.severity, 'high');
  assert.equal(vic.verdict, 'HIGH MARGIN-LEAK RISK');
  assert.ok(vic.criticalGaps.some((g) => /senior estimator click-to-approve/i.test(g)));
  assert.ok(vic.estimatorChecklistCsv.includes('HIGH RISK - BLOCK'));

  const hvac = evaluateAuConstructionQuoting(getPresetById('multi_plumbing_hvac'));
  assert.equal(hvac.severity, 'safe');
  assert.equal(hvac.passedControls, 4);
  assert.equal(hvac.criticalGaps.length, 1);
});

test('evaluateAuConstructionQuoting recommends USE NATIVE TRADE SAAS FIRST for small 4-van trade teams', () => {
  const small = evaluateAuConstructionQuoting(getPresetById('small_4van_trade'));
  assert.equal(small.severity, 'native');
  assert.equal(small.verdict, 'USE NATIVE TRADE SAAS FIRST');
  assert.equal(small.isNativeFirst, true);
  assert.match(small.summary, /AroFlo, Tradify, Fergus, or Ascora/i);
  assert.ok(small.estimatorChecklistCsv.includes('USE NATIVE SAAS'));

  const lowVolCustom = evaluateAuConstructionQuoting({
    segment: 'plumbing_hvac_multi',
    stack: 'aroflo_tradify_fergus',
    monthlyVolume: 20,
    avgQuoteAud: 2500,
    controls: { livePriceBookSync: true, seniorEstimatorSignoff: true, subbieLicenceGate: true, variationRetentionLedger: true, historical50Test: true },
  });
  assert.equal(lowVolCustom.severity, 'native');
  assert.equal(lowVolCustom.isNativeFirst, true);
});

test('validateAuAbnMod89, evaluateMarginFloorGate, and checkSubcontractorGate enforce deterministic AU checks', () => {
  // Valid ATO ABN (ATO's own example 51 824 753 556)
  const validAbn = validateAuAbnMod89('51 824 753 556');
  assert.equal(validAbn.valid, true);
  assert.equal(validAbn.remainder, 0);
  assert.equal(validAbn.formatted, '51 824 753 556');

  const badAbn = validateAuAbnMod89('51 824 753 557');
  assert.equal(badAbn.valid, false);
  assert.notEqual(badAbn.remainder, 0);

  const shortAbn = validateAuAbnMod89('1234567');
  assert.equal(shortAbn.valid, false);

  // Margin floor gate: 24% target, 2% floor variance => 22% floor
  const passQuote = evaluateMarginFloorGate({ quoteExGstAud: 28500, directCostExGstAud: 21660, targetMarginPct: 24, marginFloorVariancePct: 2, retentionPct: 5 });
  assert.equal(passQuote.quarantined, false);
  assert.equal(passQuote.action, 'DRAFT_READY_FOR_SIGN_OFF');
  assert.equal(passQuote.actualMarginPct, 24);
  assert.equal(passQuote.gstAud, 2850);
  assert.equal(passQuote.quoteIncGstAud, 31350);
  assert.equal(passQuote.retentionHeldAud, 1425);

  const driftQuote = evaluateMarginFloorGate({ quoteExGstAud: 28500, directCostExGstAud: 22600, targetMarginPct: 24, marginFloorVariancePct: 2 });
  assert.equal(driftQuote.quarantined, true);
  assert.equal(driftQuote.action, 'QUARANTINE_SENIOR_ESTIMATOR');
  assert.ok(driftQuote.actualMarginPct < 22);

  // Subcontractor compliance gate
  const subPass = checkSubcontractorGate({
    abn: '51 824 753 556',
    licenceExpiry: '2027-06-30',
    insuranceExpiry: '2027-06-30',
    swmsSigned: true,
    vocValid: true,
    asOfDate: '2026-12-14',
  });
  assert.equal(subPass.passed, true);
  assert.equal(subPass.action, 'APPROVE_PO_RELEASE');
  assert.equal(subPass.blocks.length, 0);

  const subBlock = checkSubcontractorGate({
    abn: '51 824 753 557',
    licenceExpiry: '2026-11-01',
    insuranceExpiry: '2027-06-30',
    swmsSigned: false,
    vocValid: true,
    asOfDate: '2026-12-14',
  });
  assert.equal(subBlock.passed, false);
  assert.equal(subBlock.action, 'BLOCK_PO_RELEASE');
  assert.equal(subBlock.blocks.length, 3);

  // Default asOfDate uses current UTC date (never hardcoded 2026-12-14), while preserving explicit asOfDate override
  const defaultTodayExpired = checkSubcontractorGate({
    abn: '51 824 753 556',
    licenceExpiry: '2026-12-14',
    insuranceExpiry: '2027-06-30',
    swmsSigned: true,
    vocValid: true,
  });
  assert.equal(defaultTodayExpired.passed, false);
  assert.equal(defaultTodayExpired.action, 'BLOCK_PO_RELEASE');
  assert.equal(defaultTodayExpired.licenceCurrent, false);

  const explicitAsOfSameDay = checkSubcontractorGate({
    abn: '51 824 753 556',
    licenceExpiry: '2026-12-14',
    insuranceExpiry: '2027-06-30',
    swmsSigned: true,
    vocValid: true,
    asOfDate: '2026-12-14',
  });
  assert.equal(explicitAsOfSameDay.passed, true);
  assert.equal(explicitAsOfSameDay.action, 'APPROVE_PO_RELEASE');
});

test('helper exports and 59-site Dec 2026 study totals are internally consistent', () => {
  assert.equal(Object.keys(AU_CONSTRUCTION_SEGMENTS).length, 5);
  assert.equal(Object.keys(AU_CONSTRUCTION_STACKS).length, 5);
  assert.equal(AU_CONSTRUCTION_CONTROLS.length, 5);
  assert.equal(AU_CONSTRUCTION_PRESETS.length, 5);

  const study = AU_CONSTRUCTION_STUDY_DEC_2026;
  assert.equal(study.urlsChecked, 73);
  assert.equal(study.readableSites, 59);
  assert.equal(study.excludedSites, 14);
  assert.equal(study.softwareReadableSites, 28);
  assert.equal(study.totals.mentionsAiOrAuto, 21);
  assert.equal(study.totals.mentionsHumanSignoffOrAudit, 6);
  assert.equal(study.totals.mentionsAuHostingOrPrivacy, 4);
  assert.equal(study.verifiedLeaders.length, 6);

  const readableSum = study.segments.reduce((acc, s) => acc + s.readable, 0);
  const checkedSum = study.segments.reduce((acc, s) => acc + s.checked, 0);
  assert.equal(readableSum, study.readableSites);
  assert.equal(checkedSum, study.urlsChecked);

  const opts = getPresetById('qld_electrical_simpro');
  const full = evaluateAuConstructionQuoting(opts);
  assert.equal(generateGuardrailSpecTxt(opts), full.guardrailSpecTxt);
  assert.equal(buildEstimatorChecklistCsv(opts), full.estimatorChecklistCsv);
});

test('CLI supports --version, --study --json, --preset, --spec, --csv, --check-abn, --check-margin, --check-subbie and exit code 2 on high risk', () => {
  const ver = execFileSync(process.execPath, [CLI, '--version'], { encoding: 'utf8' }).trim();
  assert.equal(ver, '1.0.1');

  const studyJson = JSON.parse(execFileSync(process.execPath, [CLI, '--study', '--json'], { encoding: 'utf8' }));
  assert.equal(studyJson.readableSites, 59);
  assert.equal(studyJson.totals.mentionsHumanSignoffOrAuditPct, 10);
  assert.equal(studyJson.softwareTierTotals.mentionsAiOrAutoPct, 71);

  const safeJson = JSON.parse(execFileSync(process.execPath, [CLI, '--preset', 'qld_electrical_simpro', '--json'], { encoding: 'utf8' }));
  assert.equal(safeJson.severity, 'safe');
  assert.equal(safeJson.passedControls, 5);

  const specOut = execFileSync(process.execPath, [CLI, '--preset', 'wa_civil_procore_xero', '--spec'], { encoding: 'utf8' });
  assert.ok(specOut.includes('AUSTRALIAN CONSTRUCTION, CIVIL & TRADES AI QUOTING'));
  assert.ok(specOut.includes('Procore Commitments'));

  const csvOut = execFileSync(process.execPath, [CLI, '--preset', 'qld_electrical_simpro', '--csv'], { encoding: 'utf8' });
  assert.equal(csvOut.trim().split('\n').length, 8);
  assert.ok(csvOut.includes('CT-04'));

  const abnOk = spawnSync(process.execPath, [CLI, '--check-abn', '51 824 753 556'], { encoding: 'utf8' });
  assert.equal(abnOk.status, 0);
  const abnBad = spawnSync(process.execPath, [CLI, '--check-abn', '51 824 753 557'], { encoding: 'utf8' });
  assert.equal(abnBad.status, 1);

  const marginQuarantine = spawnSync(process.execPath, [CLI, '--check-margin', '--quote', '28500', '--cost', '22600', '--target-margin', '24', '--floor-variance', '2', '--json'], { encoding: 'utf8' });
  assert.equal(marginQuarantine.status, 2);
  assert.equal(JSON.parse(marginQuarantine.stdout).quarantined, true);

  const subbieBlock = spawnSync(process.execPath, [CLI, '--check-subbie', '--abn', '51 824 753 557', '--json'], { encoding: 'utf8' });
  assert.equal(subbieBlock.status, 2);
  assert.equal(JSON.parse(subbieBlock.stdout).passed, false);

  const subbieDefaultExpired = spawnSync(process.execPath, [CLI, '--check-subbie', '--abn', '51 824 753 556', '--licence-expiry', '2026-12-14', '--insurance-expiry', '2027-06-30', '--swms-signed', '--voc-valid', '--json'], { encoding: 'utf8' });
  assert.equal(subbieDefaultExpired.status, 2);
  assert.equal(JSON.parse(subbieDefaultExpired.stdout).passed, false);

  const subbieAsOfOverride = spawnSync(process.execPath, [CLI, '--check-subbie', '--abn', '51 824 753 556', '--licence-expiry', '2026-12-14', '--insurance-expiry', '2027-06-30', '--swms-signed', '--voc-valid', '--as-of', '2026-12-14', '--json'], { encoding: 'utf8' });
  assert.equal(subbieAsOfOverride.status, 0);
  assert.equal(JSON.parse(subbieAsOfOverride.stdout).passed, true);

  const highRiskRun = spawnSync(process.execPath, [CLI, '--preset', 'vic_builder_buildxact', '--json'], { encoding: 'utf8' });
  assert.equal(highRiskRun.status, 2);
  assert.equal(JSON.parse(highRiskRun.stdout).severity, 'high');
});
