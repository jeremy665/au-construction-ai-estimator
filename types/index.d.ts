export type AuConstructionSegmentId =
  | 'commercial_electrical'
  | 'civil_mining_subbie'
  | 'residential_builder'
  | 'plumbing_hvac_multi'
  | 'small_4van_trade';

export type AuConstructionStackId =
  | 'simpro'
  | 'procore_xero'
  | 'buildxact_cubit'
  | 'aroflo_tradify_fergus'
  | 'spreadsheets_email';

export type AuConstructionSeverity = 'safe' | 'high' | 'native';

export interface AuConstructionControlState {
  livePriceBookSync?: boolean;
  seniorEstimatorSignoff?: boolean;
  subbieLicenceGate?: boolean;
  variationRetentionLedger?: boolean;
  historical50Test?: boolean;
}

export interface AuConstructionSegment {
  id: AuConstructionSegmentId;
  label: string;
  minsSavedPerRecord: number;
  typicalWinRate: number;
  complianceNote: string;
}

export interface AuConstructionStack {
  id: AuConstructionStackId;
  label: string;
  captureFactor: number;
  apiAndGuardrailNote: string;
}

export interface AuConstructionControl {
  id: keyof Required<AuConstructionControlState>;
  label: string;
}

export interface AuConstructionPreset {
  id: string;
  label: string;
  segment: AuConstructionSegmentId;
  stack: AuConstructionStackId;
  monthlyVolume: number;
  avgQuoteAud: number;
  targetMarginPct: number;
  marginFloorVariancePct: number;
  controls: Required<AuConstructionControlState>;
}

export interface AuConstructionStudySegment {
  segment: string;
  checked: number;
  readable: number;
  aiAutoPct: number;
  erpSyncPct: number;
  marginVarPct: number;
  auCompliancePct: number;
  signoffAuditPct: number;
  auDataSecPct: number;
  note: string;
}

export interface AuConstructionVerifiedLeader {
  name: string;
  segment: string;
  note: string;
}

export interface AuConstructionStudyTotals {
  mentionsAiOrAuto: number;
  mentionsAiOrAutoPct: number;
  mentionsErpAccountingSync: number;
  mentionsErpAccountingSyncPct: number;
  mentionsMarginOrVariationControl: number;
  mentionsMarginOrVariationControlPct: number;
  mentionsAuSubbieCompliance: number;
  mentionsAuSubbieCompliancePct: number;
  mentionsHumanSignoffOrAudit: number;
  mentionsHumanSignoffOrAuditPct: number;
  mentionsAuHostingOrPrivacy: number;
  mentionsAuHostingOrPrivacyPct: number;
}

export interface AuConstructionStudySummary {
  checkedDate: string;
  source: string;
  urlsChecked: number;
  readableSites: number;
  excludedSites: number;
  softwareReadableSites: number;
  totals: AuConstructionStudyTotals;
  softwareTierTotals: AuConstructionStudyTotals & { readable: number };
  segments: AuConstructionStudySegment[];
  verifiedLeaders: AuConstructionVerifiedLeader[];
}

export interface AuConstructionAssessmentInput {
  segment?: AuConstructionSegmentId;
  stack?: AuConstructionStackId;
  monthlyVolume?: number;
  avgQuoteAud?: number;
  targetMarginPct?: number;
  marginFloorVariancePct?: number;
  controls?: AuConstructionControlState;
}

export interface AuConstructionAssessmentResult {
  verdict: string;
  severity: AuConstructionSeverity;
  summary: string;
  segment: AuConstructionSegment;
  stack: AuConstructionStack;
  monthlyVolume: number;
  avgQuoteAud: number;
  targetMarginPct: number;
  marginFloorVariancePct: number;
  controls: Required<AuConstructionControlState>;
  passedControls: number;
  maxControls: number;
  missingControls: string[];
  criticalGaps: string[];
  guardrailRules: string[];
  activeAuWeeks: number;
  annualEstimatorHoursRecovered: number;
  twoPctDriftExposureAud: number;
  floorVarianceThresholdAud: number;
  isNativeFirst: boolean;
  guardrailSpecTxt: string;
  estimatorChecklistCsv: string;
  studyDatasetJson: string;
}

export interface AuAbnValidationResult {
  valid: boolean;
  empty: boolean;
  digits: string;
  formatted: string;
  remainder: number | null;
  reason: string;
}

export interface MarginFloorGateInput {
  quoteExGstAud?: number;
  directCostExGstAud?: number;
  targetMarginPct?: number;
  marginFloorVariancePct?: number;
  retentionPct?: number;
}

export interface MarginFloorGateResult {
  action: 'QUARANTINE_SENIOR_ESTIMATOR' | 'DRAFT_READY_FOR_SIGN_OFF';
  quarantined: boolean;
  quoteExGstAud: number;
  directCostExGstAud: number;
  grossProfitAud: number;
  actualMarginPct: number;
  targetMarginPct: number;
  marginFloorVariancePct: number;
  floorMarginPct: number;
  marginDriftPct: number;
  gstAud: number;
  quoteIncGstAud: number;
  retentionPct: number;
  retentionHeldAud: number;
  netProgressClaimExGstAud: number;
  reason: string;
}

export interface SubcontractorGateInput {
  abn?: string;
  licenceExpiry?: string;
  insuranceExpiry?: string;
  swmsSigned?: boolean;
  vocValid?: boolean;
  asOfDate?: string;
}

export interface SubcontractorGateResult {
  passed: boolean;
  action: 'APPROVE_PO_RELEASE' | 'BLOCK_PO_RELEASE';
  abnCheck: AuAbnValidationResult;
  licenceCurrent: boolean;
  insuranceCurrent: boolean;
  swmsSigned: boolean;
  vocValid: boolean;
  blocks: string[];
}

export const AU_CONSTRUCTION_SEGMENTS: Record<AuConstructionSegmentId, AuConstructionSegment>;
export const AU_CONSTRUCTION_STACKS: Record<AuConstructionStackId, AuConstructionStack>;
export const AU_CONSTRUCTION_CONTROLS: AuConstructionControl[];
export const AU_CONSTRUCTION_PRESETS: AuConstructionPreset[];
export const AU_CONSTRUCTION_STUDY_DEC_2026: AuConstructionStudySummary;

export function getPresetById(id: string): AuConstructionPreset | null;
export function validateAuAbnMod89(raw: string): AuAbnValidationResult;
export function evaluateMarginFloorGate(input?: MarginFloorGateInput): MarginFloorGateResult;
export function checkSubcontractorGate(input?: SubcontractorGateInput): SubcontractorGateResult;
export function evaluateAuConstructionQuoting(input?: AuConstructionAssessmentInput): AuConstructionAssessmentResult;
export function generateGuardrailSpecTxt(input?: AuConstructionAssessmentInput): string;
export function buildEstimatorChecklistCsv(input?: AuConstructionAssessmentInput): string;
