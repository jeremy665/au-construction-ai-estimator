/**
 * Australian Construction, Civil & Trades AI Tender, Quoting & Job-Management Benchmark Engine,
 * 46-week estimator hours & 2% supplier price-drift margin-leakage modeller, deterministic
 * gross-margin floor quarantine gate, ATO Modulus-89 subcontractor ABN/licence gate,
 * 7-control CSV estimator register exporter, and 14 December 2026 59-site Australian study.
 *
 * Interactive browser benchmark & full 59-site Australian study:
 * https://theaiconsultancy.com.au/construction-trades-ai-quoting-benchmark-australia/
 *
 * Operational engineering specification helper only; not formal legal, QBCC, or quantity surveying advice.
 */

export const AU_CONSTRUCTION_SEGMENTS = {
  commercial_electrical: {
    id: 'commercial_electrical',
    label: 'Commercial Electrical, Fire & Mechanical',
    minsSavedPerRecord: 22,
    typicalWinRate: 0.25,
    complianceNote: 'QBCC / state electrical contractor licences, switchboard & cable wholesaler price volatility (MM, Rexel, Lawrence & Hanson), and commercial progress claims.',
  },
  civil_mining_subbie: {
    id: 'civil_mining_subbie',
    label: 'Civil, Earthworks & Mining Subcontractor',
    minsSavedPerRecord: 34,
    typicalWinRate: 0.20,
    complianceNote: 'Mine-spec tender schedules, Verification of Competency (VOC) & plant tickets, site dayworks dockets, wet/dry hire rate cards, and Security of Payment schedules.',
  },
  residential_builder: {
    id: 'residential_builder',
    label: 'Residential & Custom Home Builder',
    minsSavedPerRecord: 28,
    typicalWinRate: 0.22,
    complianceNote: 'Multi-trade BOQ takeoffs, timber/concrete/truss supplier quote comparisons, home warranty insurance, and variation sign-off before pouring or framing.',
  },
  plumbing_hvac_multi: {
    id: 'plumbing_hvac_multi',
    label: 'Multi-Branch Plumbing, HVAC & Service Trades',
    minsSavedPerRecord: 15,
    typicalWinRate: 0.38,
    complianceNote: 'High-frequency service quotes, copper/pipework supplier price-book sync (Reece, Tradelink), SWMS/JSA field compliance, and preventative maintenance variations.',
  },
  small_4van_trade: {
    id: 'small_4van_trade',
    label: 'Small 1-6 Van Trade Team (Off-the-Shelf First)',
    minsSavedPerRecord: 12,
    typicalWinRate: 0.45,
    complianceNote: 'Below ~35 monthly RFQs/dockets and A$5k average job size, native trade job-management software with built-in Xero sync and SWMS templates beats custom AI engineering.',
  },
};

export const AU_CONSTRUCTION_STACKS = {
  simpro: {
    id: 'simpro',
    label: 'Simpro',
    captureFactor: 0.55,
    apiAndGuardrailNote: 'Simpro REST API supports Catalogue, Supplier Invoices, Quotes, and Jobs via OAuth2. Always write AI-extracted tender takeoffs and supplier bills into Pending/Draft status, sync wholesaler CSV/API price books nightly, and enforce an estimator margin-floor lock before Customer Quote issue.',
  },
  procore_xero: {
    id: 'procore_xero',
    label: 'Procore + Xero',
    captureFactor: 0.55,
    apiAndGuardrailNote: 'Procore Commitments, Change Events, and Submittals pair with Xero Bills/Invoices (Xero 60 calls/min, 5,000/day tenant limit). Match approved site dayworks and subcontractor progress claims against committed cost codes deterministically before syncing Draft bills to Xero.',
  },
  buildxact_cubit: {
    id: 'buildxact_cubit',
    label: 'Buildxact / Cubit',
    captureFactor: 0.52,
    apiAndGuardrailNote: 'Plan takeoff and BOQ exports from Buildxact or Buildsoft Cubit pair cleanly with deterministic supplier quote normalisation. Never let a language model invent unit quantities or labour allowances; reconcile every AI-read supplier PDF quote against the locked BOQ line code.',
  },
  aroflo_tradify_fergus: {
    id: 'aroflo_tradify_fergus',
    label: 'AroFlo / Tradify / Fergus',
    captureFactor: 0.55,
    apiAndGuardrailNote: 'In our Dec 2026 scan, AroFlo highlights user approval before sensitive actions and Xero/MYOB + Reece/Rexel links, while Tradify and Fergus bundle native SWMS and accounting sync. Use native price-book imports first and add custom AI strictly for complex multi-page commercial tenders or high-volume supplier docket triage.',
  },
  spreadsheets_email: {
    id: 'spreadsheets_email',
    label: 'Spreadsheets & Email PDFs',
    captureFactor: 0.40,
    apiAndGuardrailNote: 'Running AI quoting directly over disconnected Excel workbooks and shared estimator inboxes multiplies version-drift and stale material rates. Lock one master cost-code and supplier price sheet (or adopt native trade job-management SaaS) before automating draft quotes.',
  },
};

export const AU_CONSTRUCTION_CONTROLS = [
  { id: 'livePriceBookSync', label: 'Live supplier price-book sync (wholesaler feeds & timber/concrete rates checked before pricing)' },
  { id: 'seniorEstimatorSignoff', label: 'Mandatory senior estimator click-to-approve gate before any quote or tender is issued' },
  { id: 'subbieLicenceGate', label: 'Automated subcontractor ABN, QBCC/state licence, WHS/SWMS, VOC & insurance expiry gate' },
  { id: 'variationRetentionLedger', label: 'Signed site variation, dayworks & Security of Payment retention ledger tracking' },
  { id: 'historical50Test', label: '50-historical-quote accuracy & margin-variance sandbox test before live cutover' },
];

export const AU_CONSTRUCTION_PRESETS = [
  {
    id: 'qld_electrical_simpro',
    label: 'QLD Commercial Electrical (Simpro)',
    segment: 'commercial_electrical',
    stack: 'simpro',
    monthlyVolume: 140,
    avgQuoteAud: 28500,
    targetMarginPct: 24,
    marginFloorVariancePct: 2,
    controls: {
      livePriceBookSync: true,
      seniorEstimatorSignoff: true,
      subbieLicenceGate: true,
      variationRetentionLedger: true,
      historical50Test: true,
    },
  },
  {
    id: 'wa_civil_procore_xero',
    label: 'WA Civil & Mining Subbie (Procore + Xero)',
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
  },
  {
    id: 'vic_builder_buildxact',
    label: 'VIC Residential Builder (Buildxact/Xero)',
    segment: 'residential_builder',
    stack: 'buildxact_cubit',
    monthlyVolume: 65,
    avgQuoteAud: 42000,
    targetMarginPct: 22,
    marginFloorVariancePct: 2,
    controls: {
      livePriceBookSync: false,
      seniorEstimatorSignoff: false,
      subbieLicenceGate: true,
      variationRetentionLedger: true,
      historical50Test: false,
    },
  },
  {
    id: 'multi_plumbing_hvac',
    label: 'Multi-Branch Plumbing & HVAC (AroFlo/Tradify)',
    segment: 'plumbing_hvac_multi',
    stack: 'aroflo_tradify_fergus',
    monthlyVolume: 210,
    avgQuoteAud: 6800,
    targetMarginPct: 32,
    marginFloorVariancePct: 2.5,
    controls: {
      livePriceBookSync: true,
      seniorEstimatorSignoff: true,
      subbieLicenceGate: true,
      variationRetentionLedger: true,
      historical50Test: false,
    },
  },
  {
    id: 'small_4van_trade',
    label: 'Small 4-Van Trade Team [Off-the-Shelf First]',
    segment: 'small_4van_trade',
    stack: 'spreadsheets_email',
    monthlyVolume: 24,
    avgQuoteAud: 3200,
    targetMarginPct: 35,
    marginFloorVariancePct: 3,
    controls: {
      livePriceBookSync: false,
      seniorEstimatorSignoff: true,
      subbieLicenceGate: false,
      variationRetentionLedger: false,
      historical50Test: false,
    },
  },
];

export const AU_CONSTRUCTION_STUDY_DEC_2026 = {
  checkedDate: '14 December 2026',
  source: 'https://theaiconsultancy.com.au/construction-trades-ai-quoting-benchmark-australia/',
  urlsChecked: 73,
  readableSites: 59,
  excludedSites: 14,
  softwareReadableSites: 28,
  totals: {
    mentionsAiOrAuto: 21,
    mentionsAiOrAutoPct: 36,
    mentionsErpAccountingSync: 15,
    mentionsErpAccountingSyncPct: 25,
    mentionsMarginOrVariationControl: 19,
    mentionsMarginOrVariationControlPct: 32,
    mentionsAuSubbieCompliance: 12,
    mentionsAuSubbieCompliancePct: 20,
    mentionsHumanSignoffOrAudit: 6,
    mentionsHumanSignoffOrAuditPct: 10,
    mentionsAuHostingOrPrivacy: 4,
    mentionsAuHostingOrPrivacyPct: 7,
  },
  softwareTierTotals: {
    readable: 28,
    mentionsAiOrAuto: 20,
    mentionsAiOrAutoPct: 71,
    mentionsErpAccountingSync: 15,
    mentionsErpAccountingSyncPct: 54,
    mentionsMarginOrVariationControl: 19,
    mentionsMarginOrVariationControlPct: 68,
    mentionsAuSubbieCompliance: 10,
    mentionsAuSubbieCompliancePct: 36,
    mentionsHumanSignoffOrAudit: 6,
    mentionsHumanSignoffOrAuditPct: 21,
    mentionsAuHostingOrPrivacy: 4,
    mentionsAuHostingOrPrivacyPct: 14,
  },
  segments: [
    {
      segment: 'Trade Job-Management & Estimating Software',
      checked: 16,
      readable: 13,
      aiAutoPct: 62,
      erpSyncPct: 69,
      marginVarPct: 69,
      auCompliancePct: 46,
      signoffAuditPct: 23,
      auDataSecPct: 8,
      note: '69% advertise Xero/MYOB/ERP sync and margin/cost control and 62% pitch AI/automation, yet only 23% (AroFlo, Ascora, NextMinute) state human sign-off or approval gates publicly and only 8% (FieldInsight) state AU data hosting/security.',
    },
    {
      segment: 'Construction Tech, Tenders & Compliance',
      checked: 18,
      readable: 15,
      aiAutoPct: 80,
      erpSyncPct: 40,
      marginVarPct: 67,
      auCompliancePct: 27,
      signoffAuditPct: 20,
      auDataSecPct: 20,
      note: 'Highest AI adoption pitch (80%, incl. Procore AI, EstimateOne AI, HammerTech Intelligence, Mastt Agent, Rapid Global, SafetyCulture/Mitti), yet only 20% (Felix, Payapps, Varicon) state approval workflows publicly and 20% (Donesafe, Rapid Global, Varicon) publish ISO 27001 or AWS encryption/RBAC.',
    },
    {
      segment: 'AU Commercial & Civil Contractors',
      checked: 28,
      readable: 22,
      aiAutoPct: 5,
      erpSyncPct: 0,
      marginVarPct: 0,
      auCompliancePct: 9,
      signoffAuditPct: 0,
      auDataSecPct: 0,
      note: 'Public contractor homepages focus on project portfolios rather than digital workflows: only Kapitol Group (5%) highlights digital engineering, while Icon (OFSC) and Kapitol (AS/NZS ISO 45001) highlight safety accreditation (9%).',
    },
    {
      segment: 'AU Trade Supply, Plant Hire & Materials',
      checked: 11,
      readable: 9,
      aiAutoPct: 0,
      erpSyncPct: 0,
      marginVarPct: 0,
      auCompliancePct: 0,
      signoffAuditPct: 0,
      auDataSecPct: 0,
      note: 'Zero readable wholesaler or hire homepages (Acrow, Coates, Kennards, Reece, Tradelink, Bunnings Trade, Blackwoods, Boral, CSR) surface public price-book API or digital quoting automation details on their landing pages.',
    },
  ],
  verifiedLeaders: [
    { name: 'AroFlo', segment: 'Trade Software', note: 'Explicit human approval gate ("with your approval before anything sensitive") + Xero/MYOB & Reece/Rexel supplier sync.' },
    { name: 'Varicon', segment: 'Civil Cost Tech', note: 'Supervisor approval gates ("Ready to check and approve", site dockets before approval) + Xero/MYOB + AWS encryption & RBAC.' },
    { name: 'FieldInsight', segment: 'Trade Software', note: 'Explicit Australian data hosting ("data held in Australia") + RBAC + SWMS + Xero/MYOB/ReckonOne integration.' },
    { name: 'NextMinute', segment: 'Trade Software', note: 'Read-only AI integration + job checklists/sign-offs ("who checked what and when") + two-way Xero/MYOB sync.' },
    { name: 'Felix & Payapps', segment: 'Procurement / Claims', note: 'Explicit workflow approval processes for subcontractor onboarding, formal variations, and Security of Payment progress claims.' },
    { name: 'Donesafe & Rapid Global', segment: 'WHS / Compliance', note: 'Explicit ISO/IEC 27001 information security posture paired with automated contractor induction and safety workflows.' },
  ],
};

function clampNum(val, min, max, fallback) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}

function csvEscape(v) {
  const s = String(v ?? '').replace(/\r?\n/g, ' ');
  return /[",]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

/**
 * Look up a built-in Australian construction/trades preset by id.
 * @param {string} id
 */
export function getPresetById(id) {
  return AU_CONSTRUCTION_PRESETS.find((p) => p.id === id) || null;
}

/**
 * Official ATO weighted Modulus-89 Australian Business Number (ABN) checksum validator.
 * Ref: Australian Business Register (ABR) ABN format specification.
 * @param {string} raw
 */
export function validateAuAbnMod89(raw) {
  const digits = String(raw ?? '').replace(/\D/g, '');
  if (!digits) {
    return { valid: false, empty: true, digits: '', formatted: '', remainder: null, reason: 'No ABN supplied on document' };
  }
  if (digits.length !== 11) {
    return { valid: false, empty: false, digits, formatted: digits, remainder: null, reason: `Expected 11 digits (found ${digits.length})` };
  }
  const weights = [10, 1, 3, 5, 7, 9, 11, 13, 15, 17, 19];
  const nums = digits.split('').map(Number);
  nums[0] -= 1;
  const weightedSum = nums.reduce((sum, d, i) => sum + d * weights[i], 0);
  const remainder = weightedSum % 89;
  const valid = remainder === 0;
  const formatted = `${digits.slice(0, 2)} ${digits.slice(2, 5)} ${digits.slice(5, 8)} ${digits.slice(8, 11)}`;
  return {
    valid,
    empty: false,
    digits,
    formatted,
    remainder,
    reason: valid
      ? 'Valid ATO Modulus-89 ABN checksum'
      : `Failed ATO Modulus-89 checksum (remainder ${remainder}; probable OCR digit swap)`,
  };
}

/**
 * Deterministic quote gross-margin floor, 10% AU GST, Security of Payment retention split,
 * and Senior Estimator Exception Queue quarantine check.
 * Never delegate financial quote math to a language model.
 */
export function evaluateMarginFloorGate(raw = {}) {
  const quoteExGstAud = Math.round(clampNum(raw.quoteExGstAud, 1, 50000000, 28500) * 100) / 100;
  const directCostExGstAud = Math.round(clampNum(raw.directCostExGstAud, 0, 50000000, 21660) * 100) / 100;
  const targetMarginPct = Math.round(clampNum(raw.targetMarginPct, 5, 65, 24) * 10) / 10;
  const marginFloorVariancePct = Math.round(clampNum(raw.marginFloorVariancePct, 0.5, 10, 2) * 10) / 10;
  const retentionPct = Math.round(clampNum(raw.retentionPct, 0, 15, 5) * 10) / 10;

  const grossProfitAud = Math.round((quoteExGstAud - directCostExGstAud) * 100) / 100;
  const actualMarginPct = Math.round(((grossProfitAud / quoteExGstAud) * 100) * 100) / 100;
  const floorMarginPct = Math.round((targetMarginPct - marginFloorVariancePct) * 10) / 10;
  const marginDriftPct = Math.round((actualMarginPct - targetMarginPct) * 100) / 100;

  const gstAud = Math.round(quoteExGstAud * 0.1 * 100) / 100;
  const quoteIncGstAud = Math.round((quoteExGstAud + gstAud) * 100) / 100;
  const retentionHeldAud = Math.round(quoteExGstAud * (retentionPct / 100) * 100) / 100;
  const netProgressClaimExGstAud = Math.round((quoteExGstAud - retentionHeldAud) * 100) / 100;

  const quarantined = actualMarginPct < floorMarginPct || grossProfitAud <= 0;
  const action = quarantined ? 'QUARANTINE_SENIOR_ESTIMATOR' : 'DRAFT_READY_FOR_SIGN_OFF';
  const reason = quarantined
    ? `Gross margin ${actualMarginPct.toFixed(2)}% falls below floor ${floorMarginPct.toFixed(1)}% (target ${targetMarginPct.toFixed(1)}% minus ${marginFloorVariancePct.toFixed(1)}% tolerance). Route to Senior Estimator Exception Queue before Customer Quote issue.`
    : `Gross margin ${actualMarginPct.toFixed(2)}% clears floor ${floorMarginPct.toFixed(1)}% (target ${targetMarginPct.toFixed(1)}%). Safe to stage as Draft quote awaiting estimator sign-off.`;

  return {
    action,
    quarantined,
    quoteExGstAud,
    directCostExGstAud,
    grossProfitAud,
    actualMarginPct,
    targetMarginPct,
    marginFloorVariancePct,
    floorMarginPct,
    marginDriftPct,
    gstAud,
    quoteIncGstAud,
    retentionPct,
    retentionHeldAud,
    netProgressClaimExGstAud,
    reason,
  };
}

/**
 * Deterministic Australian subcontractor compliance gate prior to subcontract PO release
 * or progress claim payment approval (ABN Mod-89, QBCC/state licence, insurance, SWMS, VOC).
 */
export function checkSubcontractorGate(raw = {}) {
  const abnCheck = validateAuAbnMod89(raw.abn);
  const todayIso = new Date().toISOString().slice(0, 10);
  const hasExplicitAsOf = typeof raw.asOfDate === 'string' && raw.asOfDate.trim().length > 0;
  const effectiveAsOfIso = hasExplicitAsOf ? raw.asOfDate.trim() : todayIso;
  const asOf = new Date(effectiveAsOfIso.length === 10 ? `${effectiveAsOfIso}T00:00:00Z` : effectiveAsOfIso);
  const asOfMs = Number.isNaN(asOf.getTime()) ? Date.parse(`${todayIso}T00:00:00Z`) : asOf.getTime();
  const blocks = [];

  if (!abnCheck.valid) {
    blocks.push(`ABN gate failed: ${abnCheck.reason} (47% ATO No-ABN withholding risk on non-exempt claims).`);
  }

  const checkExpiry = (val, label) => {
    if (!val) {
      blocks.push(`${label} expiry date missing.`);
      return false;
    }
    const ms = Date.parse(String(val));
    if (Number.isNaN(ms)) {
      blocks.push(`${label} expiry date "${val}" is not a valid ISO date (YYYY-MM-DD).`);
      return false;
    }
    if (ms < asOfMs) {
      blocks.push(`${label} expired on ${String(val).slice(0, 10)}.`);
      return false;
    }
    return true;
  };

  const licenceCurrent = checkExpiry(raw.licenceExpiry, 'QBCC / state trade licence');
  const insuranceCurrent = checkExpiry(raw.insuranceExpiry, 'Public liability & workers compensation insurance');
  const swmsSigned = Boolean(raw.swmsSigned);
  const vocValid = Boolean(raw.vocValid);

  if (!swmsSigned) {
    blocks.push('Site-specific SWMS / WHS induction is not signed.');
  }
  if (!vocValid) {
    blocks.push('Verification of Competency (VOC) / high-risk plant tickets are unverified.');
  }

  const passed = blocks.length === 0;
  return {
    passed,
    action: passed ? 'APPROVE_PO_RELEASE' : 'BLOCK_PO_RELEASE',
    abnCheck,
    licenceCurrent,
    insuranceCurrent,
    swmsSigned,
    vocValid,
    blocks,
  };
}

/**
 * Evaluate an Australian Construction, Civil & Trades AI quoting, tender & job-management setup.
 * Direct deterministic port of theaiconsultancy.com.au/construction-trades-ai-quoting-benchmark-australia/
 */
export function evaluateAuConstructionQuoting(raw = {}) {
  const segment = AU_CONSTRUCTION_SEGMENTS[raw.segment] || AU_CONSTRUCTION_SEGMENTS.commercial_electrical;
  const stack = AU_CONSTRUCTION_STACKS[raw.stack] || AU_CONSTRUCTION_STACKS.simpro;
  const monthlyVolume = Math.round(clampNum(raw.monthlyVolume, 10, 2000, 140));
  const avgQuoteAud = Math.round(clampNum(raw.avgQuoteAud, 500, 2500000, 28500));
  const targetMarginPct = Math.round(clampNum(raw.targetMarginPct, 5, 65, 24) * 10) / 10;
  const marginFloorVariancePct = Math.round(clampNum(raw.marginFloorVariancePct, 0.5, 10, 2) * 10) / 10;

  const controlsIn = raw.controls || {};
  const controls = {
    livePriceBookSync: Boolean(controlsIn.livePriceBookSync),
    seniorEstimatorSignoff: Boolean(controlsIn.seniorEstimatorSignoff),
    subbieLicenceGate: Boolean(controlsIn.subbieLicenceGate),
    variationRetentionLedger: Boolean(controlsIn.variationRetentionLedger),
    historical50Test: Boolean(controlsIn.historical50Test),
  };

  const passedControls = Object.values(controls).filter(Boolean).length;
  const maxControls = AU_CONSTRUCTION_CONTROLS.length;
  const missingControls = AU_CONSTRUCTION_CONTROLS.filter((c) => !controls[c.id]).map((c) => c.label);

  // Conservative 46 Australian active working weeks (52 - 4 wks leave - 2 wks public holidays/shutdown)
  const activeAuWeeks = 46;
  const weeklyRecords = monthlyVolume / 4.3333;
  const manualHoursPerWeek = (weeklyRecords * segment.minsSavedPerRecord) / 60;
  const recoveredHoursPerWeek = manualHoursPerWeek * stack.captureFactor;
  const annualEstimatorHoursRecovered = Math.round(recoveredHoursPerWeek * activeAuWeeks);

  // Annual won-work direct cost exposure & uncaught 2% supplier price-drift margin exposure (AUD/yr)
  const annualQuotedAud = weeklyRecords * activeAuWeeks * avgQuoteAud;
  const annualWonWorkAud = annualQuotedAud * segment.typicalWinRate;
  const directCostRatio = Math.max(0.1, 1 - targetMarginPct / 100);
  const annualDirectCostAud = annualWonWorkAud * directCostRatio;
  const twoPctDriftExposureAud = Math.round(annualDirectCostAud * 0.02);
  const floorVarianceThresholdAud = Math.round(avgQuoteAud * (marginFloorVariancePct / 100));

  const isNativeFirst =
    segment.id === 'small_4van_trade' ||
    (monthlyVolume <= 35 && avgQuoteAud <= 5000 && annualEstimatorHoursRecovered < 90);

  const criticalGaps = [];
  if (!controls.seniorEstimatorSignoff) {
    criticalGaps.push('Missing mandatory senior estimator click-to-approve gate: never allow AI-drafted quotes or tenders to email clients or bind contract sums autonomously.');
  }
  if (!controls.livePriceBookSync) {
    criticalGaps.push(`Stale material/supplier pricing risk: without live supplier price-book sync, an uncaught 2% price drift exposes roughly A$${twoPctDriftExposureAud.toLocaleString('en-AU')}/yr in direct margin leakage.`);
  }
  if (stack.id === 'spreadsheets_email' && !isNativeFirst) {
    criticalGaps.push('Disconnected spreadsheets and email PDFs lack a single master cost-code ledger: standardise one master rate table or API-backed trade platform before automating quotes.');
  }
  if (!controls.subbieLicenceGate) {
    criticalGaps.push('Missing automated subcontractor ABN (Mod-89), QBCC/state licence, WHS/SWMS, VOC, and public-liability expiry gate prior to PO release.');
  }
  if (!controls.variationRetentionLedger) {
    criticalGaps.push('Missing signed variation, site dayworks, and Security of Payment retention ledger tracking: uncaptured field variations silently erode job gross margin.');
  }
  if (!controls.historical50Test) {
    criticalGaps.push(`Run a 50-historical-quote sandbox test on ${stack.label} verifying variance stays inside your +/-${marginFloorVariancePct}% (A$${floorVarianceThresholdAud.toLocaleString('en-AU')}/quote) quarantine rule before cutover.`);
  }

  let severity = 'safe';
  let verdict = 'SAFE PILOT WITH ESTIMATOR GATE';
  let summary = '';

  if (isNativeFirst) {
    severity = 'native';
    verdict = 'USE NATIVE TRADE SAAS FIRST';
    summary = `At ${monthlyVolume} RFQs/dockets per month (~A$${avgQuoteAud.toLocaleString('en-AU')} avg quote) and ${annualEstimatorHoursRecovered} modelled estimator hours/yr across 46 AU weeks, custom AI consulting will not pay back cleanly. Adopt native AroFlo, Tradify, Fergus, or Ascora with built-in Xero sync and SWMS templates first.`;
  } else if (!controls.seniorEstimatorSignoff || !controls.livePriceBookSync || stack.id === 'spreadsheets_email' || passedControls < 4) {
    severity = 'high';
    verdict = 'HIGH MARGIN-LEAK RISK';
    summary = `${segment.label} on ${stack.label} shows A$${twoPctDriftExposureAud.toLocaleString('en-AU')}/yr in modelled 2% supplier price-drift exposure across ${annualEstimatorHoursRecovered} recoverable estimator hours/yr, but ${criticalGaps.length} guardrail gap(s) must be closed before live quotes run through AI.`;
  } else {
    severity = 'safe';
    verdict = 'SAFE PILOT WITH ESTIMATOR GATE';
    summary = `${segment.label} on ${stack.label} clears ${passedControls}/${maxControls} construction guardrails. Ready for a bounded 6-week Draft-only pilot recovering ~${annualEstimatorHoursRecovered} estimator hrs/yr (46 AU weeks) while quarantining any line drifting beyond +/-${marginFloorVariancePct}% (A$${floorVarianceThresholdAud.toLocaleString('en-AU')}).`;
  }

  const guardrailRules = [
    `Margin-floor quarantine: any extracted BOQ line or supplier docket shifting job gross margin below ${(targetMarginPct - marginFloorVariancePct).toFixed(1)}% (variance > ${marginFloorVariancePct}%, or A$${floorVarianceThresholdAud.toLocaleString('en-AU')} on an average quote) stops automatically in the Senior Estimator Exception Queue.`,
    `Deterministic math only: language models parse messy PDF scopes, drawings notes, and supplier emails into typed JSON; all unit sums, markups, 10% AU GST, retention splits, and ATO Modulus-89 ABN checks execute strictly in version-controlled code.`,
    `Draft-only writes on ${stack.label}: AI creates Pending/Draft quotes, variations, or supplier bills linked verbatim to the source PDF page. Only an authorised Australian estimator or project manager can click Send or Approve.`,
    `Australian subcontractor gate: verify active ABN, QBCC/NSW/VIC licence status, SWMS/WHS induction, VOC tickets, and workers compensation / public liability expiry dates before releasing subcontract purchase orders.`,
  ];

  const guardrailSpecTxt = [
    'AUSTRALIAN CONSTRUCTION, CIVIL & TRADES AI QUOTING & TENDER GUARDRAIL SPEC (DEC 2026)',
    'Source: https://theaiconsultancy.com.au/construction-trades-ai-quoting-benchmark-australia/',
    'Operational engineering specification only (not formal legal, QBCC, or quantity surveying advice).',
    '',
    `Segment:                       ${segment.label}`,
    `Core Job / ERP Stack:          ${stack.label}`,
    `Monthly RFQs & Dockets:        ${monthlyVolume} / month`,
    `Average Quote / Tender Value:  A$${avgQuoteAud.toLocaleString('en-AU')}`,
    `Target Gross Margin:           ${targetMarginPct}% (Quarantine variance limit: +/-${marginFloorVariancePct}%)`,
    `Modelled Estimator Hours:      ${annualEstimatorHoursRecovered} hrs/yr (46 Australian active working weeks)`,
    `2% Price-Drift Margin Risk:    A$${twoPctDriftExposureAud.toLocaleString('en-AU')}/yr (at ${Math.round(segment.typicalWinRate * 100)}% typical win rate)`,
    `Readiness Verdict:             ${verdict} (${passedControls}/${maxControls} controls confirmed)`,
    '',
    '1. STACK API & INTEGRATION GUARDRAIL',
    `- ${stack.apiAndGuardrailNote}`,
    `- Sector compliance context: ${segment.complianceNote}`,
    '',
    '2. MANDATORY ARCHITECTURAL GUARDRAILS',
    ...guardrailRules.map((r, i) => `${i + 1}. ${r}`),
    '',
    '3. OPEN RISKS & GAPS TO CLOSE BEFORE GO-LIVE',
    ...(criticalGaps.length ? criticalGaps.map((g, i) => `${i + 1}. ${g}`) : ['1. All five construction AI guardrails are confirmed. Proceed to 50-historical-quote staging verification.']),
    '',
    '4. AUSTRALIAN DATA & PRIVACY BOUNDARY',
    '- Run exclusively on commercial zero-data-retention APIs (no model training on client tenders, commercial rate cards, or subcontractor records).',
    '- Retain all quote approval logs, source PDF hashes, and supplier rate snapshots inside your own Australian cloud account (100% client IP ownership).',
  ].join('\n');

  const csvHeader = ['Control ID', 'Domain', 'Construction & Trade AI Control Requirement', 'Status', 'Target Threshold / Engineering Action', 'Owner'];
  const csvRows = [
    ['CT-01', 'Supplier Pricing', 'Live supplier price-book & material rate sync before quote assembly', controls.livePriceBookSync ? 'CONFIRMED' : 'ACTION REQUIRED', `Eliminate stale-rate drift (~A$${twoPctDriftExposureAud.toLocaleString('en-AU')}/yr at 2% drift); sync wholesaler CSV/API nightly`, '[Estimating / Procurement Lead]'],
    ['CT-02', 'Approval Gate', 'Mandatory senior estimator click-to-approve before quote or tender release', controls.seniorEstimatorSignoff ? 'CONFIRMED' : 'HIGH RISK - BLOCK', `Enforce Draft-only writes in ${stack.label} with immutable estimator user-ID sign-off log`, '[Senior Estimator / Director]'],
    ['CT-03', 'Margin Control', 'Deterministic gross-margin floor & unit-price variance quarantine', 'REQUIRED RULE', `Auto-quarantine any quote below ${(targetMarginPct - marginFloorVariancePct).toFixed(1)}% GM or > +/-${marginFloorVariancePct}% variance (A$${floorVarianceThresholdAud.toLocaleString('en-AU')})`, '[Lead Engineer + Estimator]'],
    ['CT-04', 'AU Subbie Compliance', 'Automated ABN (Mod-89), QBCC/state licence, WHS/SWMS, VOC & insurance check', controls.subbieLicenceGate ? 'CONFIRMED' : 'ACTION REQUIRED', 'Block subcontract PO release or payment claim approval when licence, SWMS, VOC, or insurance is expired', '[HSEQ / Compliance Manager]'],
    ['CT-05', 'Variations & SOPA', 'Signed field variation, dayworks & Security of Payment retention ledger', controls.variationRetentionLedger ? 'CONFIRMED' : 'ACTION REQUIRED', 'Link site-signed variation/daywork dockets directly to monthly progress claims and retention release dates', '[Project Manager / Commercial]'],
    ['CT-06', 'Sandbox QA', '50-historical-quote accuracy & margin-variance regression test', controls.historical50Test ? 'CONFIRMED' : 'ACTION REQUIRED', `Replay 50 closed historical ${stack.label} tenders/dockets in staging and verify 0 arithmetic or GST errors`, '[Engineer + Estimating Lead]'],
    ['CT-07', 'Data & IP Ownership', 'Zero-training commercial APIs + client-owned AU cloud tenant & audit logs', severity === 'native' ? 'USE NATIVE SAAS' : 'REQUIRED RULE', 'Verify zero-data-retention contract, AU hosting where supported, and full source-code handover', '[Director / IT Lead]'],
  ];
  const estimatorChecklistCsv = [csvHeader, ...csvRows].map((r) => r.map(csvEscape).join(',')).join('\n') + '\n';

  const studyDatasetJson = JSON.stringify({
    name: 'Australian Construction, Civil & Trades AI Tender, Quoting & Job-Management Benchmark (14 December 2026)',
    version: '1.0.0',
    checkedDate: '2026-12-14',
    source: 'https://theaiconsultancy.com.au/construction-trades-ai-quoting-benchmark-australia/',
    licence: 'CC-BY-4.0 (observational body-only static-HTML homepage scan; never alleges deficiency)',
    study: AU_CONSTRUCTION_STUDY_DEC_2026,
  }, null, 2);

  return {
    verdict,
    severity,
    summary,
    segment,
    stack,
    monthlyVolume,
    avgQuoteAud,
    targetMarginPct,
    marginFloorVariancePct,
    controls,
    passedControls,
    maxControls,
    missingControls,
    criticalGaps,
    guardrailRules,
    activeAuWeeks,
    annualEstimatorHoursRecovered,
    twoPctDriftExposureAud,
    floorVarianceThresholdAud,
    isNativeFirst,
    guardrailSpecTxt,
    estimatorChecklistCsv,
    studyDatasetJson,
  };
}

/**
 * Generate the Australian Construction & Trades AI Quoting Guardrail Spec (.txt).
 */
export function generateGuardrailSpecTxt(input = {}) {
  return evaluateAuConstructionQuoting(input).guardrailSpecTxt;
}

/**
 * Generate the 7-control Australian Construction AI Estimator Checklist CSV (CT-01 to CT-07).
 */
export function buildEstimatorChecklistCsv(input = {}) {
  return evaluateAuConstructionQuoting(input).estimatorChecklistCsv;
}
