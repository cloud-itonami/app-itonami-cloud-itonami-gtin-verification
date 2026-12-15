export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-gtin-verification" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-gtin-ver-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.gtinverification" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiGtinVerificati" as const;
export const ONTOLOGY_DISPLAY_NAME = "GTIN Barcode Verification & Counterfeit Detection" as const;
export const ONTOLOGY_SUMMARY = "Ontology for independent GTIN-family barcode verification, check-digit validation, and counterfeit/reuse detection across retail and marketplace supply chains." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/gtin-verification-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BarcodeRecord": "entityId",
  "VerificationResult": "entityId",
  "CounterfeitSignal": "entityId",
  "SellerProfile": "entityId",
  "AuditLedgerEntry": "entityId",
  "GovernancePolicy": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "run-check-digit-verification": {
    "objectType": "BarcodeRecord",
    "primaryKey": "entityId"
  },
  "flag-counterfeit-signal": {
    "objectType": "CounterfeitSignal",
    "primaryKey": "entityId"
  },
  "escalate-verification": {
    "objectType": "VerificationResult",
    "primaryKey": "entityId"
  },
  "resolve-counterfeit-signal": {
    "objectType": "CounterfeitSignal",
    "primaryKey": "entityId"
  },
  "suspend-seller-profile": {
    "objectType": "SellerProfile",
    "primaryKey": "entityId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
