<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cloud-itonami-gtin-verification — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-gtin-ver-v1`
- **Display Name**: GTIN-VERIFICATION Canonical Taxonomy
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.BunruiTaikeiScheme`
- **Cross-Ontology Links (2)**: `gtinVerificationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `gtinVerificationToCanonicalParent` -> `oac.BunruiTaikeiScheme`
- **Indexed Markdown Artifacts**: 7 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (4)
- `GtinVerificationSchemeEntry` (PK: `schemeEntryId`) — Confirmed canonical scheme entry aligned to oac.BunruiTaikeiScheme (GTIN-VERIFICATION).
- `GtinVerificationConceptNode` (PK: `conceptNodeId`) — Deterministic classification node implementing oac.ContentAddressedArtifact.
- `GtinVerificationCrosswalkEdge` (PK: `crosswalkEdgeId`) — Deterministic typed crosswalk link connecting GTIN-VERIFICATION concepts to external registries.
- `GtinVerificationReceipt` (PK: `receiptId`) — Content-addressed CARv2 / B2 persistence receipt for GTIN-VERIFICATION.
