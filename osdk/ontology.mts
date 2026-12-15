import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-gtin-verification under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objBarcodeRecord = defineObject({
  apiName: "BarcodeRecord",
  displayName: "Barcode Record",
  pluralDisplayName: "Barcode Records",
  description: "A GTIN-family barcode (GTIN-8/12/13/14, UPC/EAN/JAN) submitted for verification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gtinCode: str(),
    gtinFormat: str(),
    checkDigit: str(),
    submittedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVerificationResult = defineObject({
  apiName: "VerificationResult",
  displayName: "Verification Result",
  pluralDisplayName: "Verification Results",
  description: "The outcome of a GTIN check-digit and duplicate/reuse verification run.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkDigitValid: bool(),
    duplicateDetected: bool(),
    riskScore: dbl(),
    verifiedAt: ts(),
    verificationStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCounterfeitSignal = defineObject({
  apiName: "CounterfeitSignal",
  displayName: "Counterfeit Signal",
  pluralDisplayName: "Counterfeit Signals",
  description: "A detected counterfeit or gray-market reuse signal associated with a GTIN previously verified for a different seller.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    signalType: str(),
    severityLevel: int(),
    detectedAt: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSellerProfile = defineObject({
  apiName: "SellerProfile",
  displayName: "Seller Profile",
  pluralDisplayName: "Seller Profiles",
  description: "A registered seller or marketplace vendor associated with GTIN submissions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sellerId: str(),
    sellerName: str(),
    registrationDate: ts(),
    trustTier: str(),
    totalSubmissions: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit record capturing a verification event, decision, or governance action.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryType: str(),
    actorId: str(),
    occurredAt: ts(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernancePolicy = defineObject({
  apiName: "GovernancePolicy",
  displayName: "Governance Policy",
  pluralDisplayName: "Governance Policys",
  description: "A governance rule or policy governing GTIN verification thresholds, escalation criteria, and counterfeit-detection parameters.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    riskThreshold: dbl(),
    duplicateThreshold: int(),
    effectiveFrom: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBarcodeHasVerification = defineLink({
  apiName: "barcodeHasVerification",
  one: {
    object: objBarcodeRecord,
    metadata: {
      apiName: "verificationResults",
      displayName: "verificationResults",
      pluralDisplayName: "verificationResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVerificationResult,
    metadata: {
      apiName: "barcodeRecord",
      displayName: "barcodeRecord",
      pluralDisplayName: "barcodeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVerificationTriggeredSignal = defineLink({
  apiName: "verificationTriggeredSignal",
  one: {
    object: objVerificationResult,
    metadata: {
      apiName: "counterfeitSignals",
      displayName: "counterfeitSignals",
      pluralDisplayName: "counterfeitSignals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCounterfeitSignal,
    metadata: {
      apiName: "verificationResult",
      displayName: "verificationResult",
      pluralDisplayName: "verificationResult",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSellerSubmittedBarcode = defineLink({
  apiName: "sellerSubmittedBarcode",
  one: {
    object: objSellerProfile,
    metadata: {
      apiName: "submittedBarcodes",
      displayName: "submittedBarcodes",
      pluralDisplayName: "submittedBarcodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBarcodeRecord,
    metadata: {
      apiName: "sellerProfile",
      displayName: "sellerProfile",
      pluralDisplayName: "sellerProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditCoversVerification = defineLink({
  apiName: "auditCoversVerification",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "coveredVerifications",
      displayName: "coveredVerifications",
      pluralDisplayName: "coveredVerifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVerificationResult,
    metadata: {
      apiName: "auditEntry",
      displayName: "auditEntry",
      pluralDisplayName: "auditEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPolicyGovernsVerification = defineLink({
  apiName: "policyGovernsVerification",
  one: {
    object: objGovernancePolicy,
    metadata: {
      apiName: "governedVerifications",
      displayName: "governedVerifications",
      pluralDisplayName: "governedVerifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVerificationResult,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRunCheckDigitVerification = defineCreateObjectAction({
  objectType: objBarcodeRecord,
  apiName: "run-check-digit-verification",
  displayName: "Run Check-Digit Verification",
  description: "Computes the GTIN check digit and validates the barcode format, producing a VerificationResult.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gtinCode: reqStr(),
    gtinFormat: reqStr(),
    checkDigit: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagCounterfeitSignal = defineCreateObjectAction({
  objectType: objCounterfeitSignal,
  apiName: "flag-counterfeit-signal",
  displayName: "Flag Counterfeit Signal",
  description: "Creates or updates a counterfeit signal when duplicate/reuse detection identifies a gray-market or reused GTIN.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    signalType: reqStr(),
    severityLevel: reqInt(),
    detectedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateVerification = defineCreateObjectAction({
  objectType: objVerificationResult,
  apiName: "escalate-verification",
  displayName: "Escalate Verification",
  description: "Escalates a verification result to manual review when the risk score exceeds the governance threshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkDigitValid: reqBool(),
    duplicateDetected: reqBool(),
    riskScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveCounterfeitSignal = defineCreateObjectAction({
  objectType: objCounterfeitSignal,
  apiName: "resolve-counterfeit-signal",
  displayName: "Resolve Counterfeit Signal",
  description: "Marks a counterfeit signal as investigated and resolved, recording the outcome in the audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    signalType: reqStr(),
    severityLevel: reqInt(),
    detectedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSuspendSellerProfile = defineCreateObjectAction({
  objectType: objSellerProfile,
  apiName: "suspend-seller-profile",
  displayName: "Suspend Seller Profile",
  description: "Suspends a seller profile when duplicate detection exceeds the configured governance threshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sellerId: reqStr(),
    sellerName: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Entry",
  description: "Appends an immutable audit ledger entry capturing a verification event, decision, or governance action.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryType: reqStr(),
    actorId: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
