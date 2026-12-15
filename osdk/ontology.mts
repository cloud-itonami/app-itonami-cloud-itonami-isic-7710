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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-7710 under ADR-2608130100 and ADR-0093.",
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

export const objRentalVehicle = defineObject({
  apiName: "RentalVehicle",
  displayName: "Rental Vehicle",
  pluralDisplayName: "Rental Vehicles",
  description: "A motor vehicle in the rental fleet available for self-drive hire to renters.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vin: str(),
    licensePlate: str(),
    make: str(),
    model: str(),
    yearOfManufacture: int(),
    mileageKm: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRentalAgreement = defineObject({
  apiName: "RentalAgreement",
  displayName: "Rental Agreement",
  pluralDisplayName: "Rental Agreements",
  description: "A contract between the rental operator and a renter for the temporary hire of a vehicle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    renterId: str(),
    vehicleId: str(),
    startDate: ts(),
    endDate: ts(),
    dailyRateYen: dbl(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRecallNotice = defineObject({
  apiName: "RecallNotice",
  displayName: "Recall Notice",
  pluralDisplayName: "Recall Notices",
  description: "A manufacturer-issued recall affecting specific vehicles in the fleet, requiring compliance action.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recallCode: str(),
    affectedVinPattern: str(),
    issuedAt: ts(),
    remedyDescription: str(),
    isComplianceResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInspectionRecord = defineObject({
  apiName: "InspectionRecord",
  displayName: "Inspection Record",
  pluralDisplayName: "Inspection Records",
  description: "A robotics-assisted vehicle condition inspection performed at pickup or return.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vehicleId: str(),
    inspectionType: str(),
    inspectedAt: ts(),
    robotId: str(),
    conditionScore: dbl(),
    defectsFound: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFleetSafetyEvent = defineObject({
  apiName: "FleetSafetyEvent",
  displayName: "Fleet Safety Event",
  pluralDisplayName: "Fleet Safety Events",
  description: "A safety-related event (incident, near-miss, or maintenance finding) logged against a fleet vehicle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vehicleId: str(),
    eventType: str(),
    occurredAt: ts(),
    severityLevel: int(),
    description: str(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReconciliationEntry = defineObject({
  apiName: "ReconciliationEntry",
  displayName: "Reconciliation Entry",
  pluralDisplayName: "Reconciliation Entrys",
  description: "A financial reconciliation record matching rental charges against payments and damage assessments.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    agreementId: str(),
    amountYen: dbl(),
    entryType: str(),
    recordedAt: ts(),
    isBalanced: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkVehicleAssignedToAgreement = defineLink({
  apiName: "vehicleAssignedToAgreement",
  one: {
    object: objRentalVehicle,
    metadata: {
      apiName: "agreements",
      displayName: "agreements",
      pluralDisplayName: "agreements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRentalAgreement,
    metadata: {
      apiName: "vehicle",
      displayName: "vehicle",
      pluralDisplayName: "vehicle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRecallAffectsVehicle = defineLink({
  apiName: "recallAffectsVehicle",
  one: {
    object: objRecallNotice,
    metadata: {
      apiName: "affectedVehicles",
      displayName: "affectedVehicles",
      pluralDisplayName: "affectedVehicles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRentalVehicle,
    metadata: {
      apiName: "recall",
      displayName: "recall",
      pluralDisplayName: "recall",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInspectionOfVehicle = defineLink({
  apiName: "inspectionOfVehicle",
  one: {
    object: objInspectionRecord,
    metadata: {
      apiName: "inspections",
      displayName: "inspections",
      pluralDisplayName: "inspections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRentalVehicle,
    metadata: {
      apiName: "vehicle",
      displayName: "vehicle",
      pluralDisplayName: "vehicle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSafetyEventOnVehicle = defineLink({
  apiName: "safetyEventOnVehicle",
  one: {
    object: objFleetSafetyEvent,
    metadata: {
      apiName: "safetyEvents",
      displayName: "safetyEvents",
      pluralDisplayName: "safetyEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRentalVehicle,
    metadata: {
      apiName: "vehicleRef4",
      displayName: "vehicleRef4",
      pluralDisplayName: "vehicleRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReconciliationForAgreement = defineLink({
  apiName: "reconciliationForAgreement",
  one: {
    object: objReconciliationEntry,
    metadata: {
      apiName: "entries",
      displayName: "entries",
      pluralDisplayName: "entries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRentalAgreement,
    metadata: {
      apiName: "agreement",
      displayName: "agreement",
      pluralDisplayName: "agreement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterRentalVehicle = defineCreateObjectAction({
  objectType: objRentalVehicle,
  apiName: "register-rental-vehicle",
  displayName: "Register Rental Vehicle",
  description: "Add a new vehicle to the rental fleet with initial inspection and compliance status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vin: reqStr(),
    licensePlate: reqStr(),
    make: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateRentalAgreement = defineCreateObjectAction({
  objectType: objRentalAgreement,
  apiName: "initiate-rental-agreement",
  displayName: "Initiate Rental Agreement",
  description: "Create a new rental agreement linking a renter to an available vehicle.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    renterId: reqStr(),
    vehicleId: reqStr(),
    startDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogRecallNotice = defineCreateObjectAction({
  objectType: objRecallNotice,
  apiName: "log-recall-notice",
  displayName: "Log Recall Notice",
  description: "Record a manufacturer recall and identify affected vehicles in the fleet.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recallCode: reqStr(),
    affectedVinPattern: reqStr(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordRoboticsInspection = defineCreateObjectAction({
  objectType: objInspectionRecord,
  apiName: "record-robotics-inspection",
  displayName: "Record Robotics Inspection",
  description: "Log the results of a robotics-assisted vehicle condition inspection at pickup or return.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vehicleId: reqStr(),
    inspectionType: reqStr(),
    inspectedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileFleetSafetyEvent = defineCreateObjectAction({
  objectType: objFleetSafetyEvent,
  apiName: "file-fleet-safety-event",
  displayName: "File Fleet Safety Event",
  description: "Report a safety incident, near-miss, or maintenance finding against a fleet vehicle.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vehicleId: reqStr(),
    eventType: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSettleReconciliationEntry = defineCreateObjectAction({
  objectType: objReconciliationEntry,
  apiName: "settle-reconciliation-entry",
  displayName: "Settle Reconciliation Entry",
  description: "Mark a reconciliation entry as balanced after matching charges against payments.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    agreementId: reqStr(),
    amountYen: reqDbl(),
    entryType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
