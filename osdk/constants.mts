export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-2910" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-291-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.motorvehiclemanufacture" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic2910" as const;
export const ONTOLOGY_DISPLAY_NAME = "Motor Vehicle Manufacture Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 2910 motor-vehicle manufacturing covering vehicle intake, type-approval verification, end-of-line quality screening, robot dispatch, and Certificate-of-Conformity issuance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/motor-vehicle-manufacture-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "VehicleAssemblyRecord": "entityId",
  "TypeApprovalEvidence": "entityId",
  "EndOfLineDefect": "entityId",
  "RobotDispatchOrder": "entityId",
  "CertificateOfConformity": "entityId",
  "UpstreamPartPedigree": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-vehicle-intake": {
    "objectType": "VehicleAssemblyRecord",
    "primaryKey": "entityId"
  },
  "screen-end-of-line-defect": {
    "objectType": "EndOfLineDefect",
    "primaryKey": "entityId"
  },
  "dispatch-robot-operation": {
    "objectType": "RobotDispatchOrder",
    "primaryKey": "entityId"
  },
  "issue-certificate-of-conformity": {
    "objectType": "CertificateOfConformity",
    "primaryKey": "entityId"
  },
  "certify-upstream-part": {
    "objectType": "UpstreamPartPedigree",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
