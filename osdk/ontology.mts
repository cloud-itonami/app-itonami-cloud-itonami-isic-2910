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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-2910 under ADR-2608130100 and ADR-0093.",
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

export const objVehicleAssemblyRecord = defineObject({
  apiName: "VehicleAssemblyRecord",
  displayName: "Vehicle Assembly Record",
  pluralDisplayName: "Vehicle Assembly Records",
  description: "A single motor vehicle built on the assembly line, tracking its build phase, VIN, and production timeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vin: str(),
    buildPhase: str(),
    productionTimestamp: ts(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTypeApprovalEvidence = defineObject({
  apiName: "TypeApprovalEvidence",
  displayName: "Type Approval Evidence",
  pluralDisplayName: "Type Approval Evidences",
  description: "Per-jurisdiction homologation or type-approval documentation required before a vehicle model can be manufactured and sold.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    approvalNumber: str(),
    issuedTimestamp: ts(),
    isValid: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEndOfLineDefect = defineObject({
  apiName: "EndOfLineDefect",
  displayName: "End-of-Line Defect",
  pluralDisplayName: "End-of-Line Defects",
  description: "A quality defect detected during end-of-line screening, requiring disposition before Certificate-of-Conformity issuance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    defectCode: str(),
    severity: int(),
    detectedTimestamp: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotDispatchOrder = defineObject({
  apiName: "RobotDispatchOrder",
  displayName: "Robot Dispatch Order",
  pluralDisplayName: "Robot Dispatch Orders",
  description: "An instruction to a robotic cell or autonomous assembly robot to perform a specific operation on a vehicle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    robotCellId: str(),
    operationCode: str(),
    dispatchedTimestamp: ts(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCertificateOfConformity = defineObject({
  apiName: "CertificateOfConformity",
  displayName: "Certificate of Conformity",
  pluralDisplayName: "Certificate of Conformitys",
  description: "The final regulatory document certifying that a manufactured vehicle meets all applicable type-approval and safety standards.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    certificateNumber: str(),
    issuanceTimestamp: ts(),
    conformityScore: dbl(),
    isIssued: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objUpstreamPartPedigree = defineObject({
  apiName: "UpstreamPartPedigree",
  displayName: "Upstream Part Pedigree",
  pluralDisplayName: "Upstream Part Pedigrees",
  description: "Supply-chain provenance record for a component installed in a vehicle, ensuring traceability from supplier to final assembly.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    partNumber: str(),
    supplierName: str(),
    receivedTimestamp: ts(),
    isCertified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkVehicleHasDefect = defineLink({
  apiName: "vehicleHasDefect",
  one: {
    object: objVehicleAssemblyRecord,
    metadata: {
      apiName: "defects",
      displayName: "defects",
      pluralDisplayName: "defects",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEndOfLineDefect,
    metadata: {
      apiName: "vehicle",
      displayName: "vehicle",
      pluralDisplayName: "vehicle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVehicleRequiresApproval = defineLink({
  apiName: "vehicleRequiresApproval",
  one: {
    object: objVehicleAssemblyRecord,
    metadata: {
      apiName: "approvals",
      displayName: "approvals",
      pluralDisplayName: "approvals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTypeApprovalEvidence,
    metadata: {
      apiName: "vehicle",
      displayName: "vehicle",
      pluralDisplayName: "vehicle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVehicleDispatchedToRobot = defineLink({
  apiName: "vehicleDispatchedToRobot",
  one: {
    object: objVehicleAssemblyRecord,
    metadata: {
      apiName: "dispatchOrders",
      displayName: "dispatchOrders",
      pluralDisplayName: "dispatchOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRobotDispatchOrder,
    metadata: {
      apiName: "vehicle",
      displayName: "vehicle",
      pluralDisplayName: "vehicle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVehicleCertifiedBy = defineLink({
  apiName: "vehicleCertifiedBy",
  one: {
    object: objVehicleAssemblyRecord,
    metadata: {
      apiName: "certificates",
      displayName: "certificates",
      pluralDisplayName: "certificates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCertificateOfConformity,
    metadata: {
      apiName: "vehicle",
      displayName: "vehicle",
      pluralDisplayName: "vehicle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVehicleContainsPart = defineLink({
  apiName: "vehicleContainsPart",
  one: {
    object: objVehicleAssemblyRecord,
    metadata: {
      apiName: "parts",
      displayName: "parts",
      pluralDisplayName: "parts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objUpstreamPartPedigree,
    metadata: {
      apiName: "vehicle",
      displayName: "vehicle",
      pluralDisplayName: "vehicle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterVehicleIntake = defineCreateObjectAction({
  objectType: objVehicleAssemblyRecord,
  apiName: "register-vehicle-intake",
  displayName: "Register Vehicle Intake",
  description: "Creates a new VehicleAssemblyRecord when a vehicle enters the assembly line, assigning a VIN and initial build phase.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vin: reqStr(),
    buildPhase: reqStr(),
    productionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScreenEndOfLineDefect = defineCreateObjectAction({
  objectType: objEndOfLineDefect,
  apiName: "screen-end-of-line-defect",
  displayName: "Screen End-of-Line Defect",
  description: "Records a quality defect detected during end-of-line screening, classifying severity and linking to the vehicle.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    defectCode: reqStr(),
    severity: reqInt(),
    detectedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchRobotOperation = defineCreateObjectAction({
  objectType: objRobotDispatchOrder,
  apiName: "dispatch-robot-operation",
  displayName: "Dispatch Robot Operation",
  description: "Issues a dispatch order to a robotic cell to perform a specific assembly or quality operation on a vehicle.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    robotCellId: reqStr(),
    operationCode: reqStr(),
    dispatchedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueCertificateOfConformity = defineCreateObjectAction({
  objectType: objCertificateOfConformity,
  apiName: "issue-certificate-of-conformity",
  displayName: "Issue Certificate of Conformity",
  description: "Finalizes and issues a Certificate of Conformity for a vehicle after all approvals, defects, and part certifications are verified.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    certificateNumber: reqStr(),
    issuanceTimestamp: reqTs(),
    conformityScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCertifyUpstreamPart = defineCreateObjectAction({
  objectType: objUpstreamPartPedigree,
  apiName: "certify-upstream-part",
  displayName: "Certify Upstream Part",
  description: "Marks an upstream component as quality-certified upon incoming inspection, enabling its use in vehicle assembly.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    partNumber: reqStr(),
    supplierName: reqStr(),
    receivedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
