export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-7710" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-771-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communityvehiclerentalops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic7710" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Vehicle Rental Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 7710 self-drive vehicle rental operations covering fleet safety, recall compliance, robotics-assisted inspection, and rental reconciliation." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-vehicle-rental-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RentalVehicle": "entityId",
  "RentalAgreement": "entityId",
  "RecallNotice": "entityId",
  "InspectionRecord": "entityId",
  "FleetSafetyEvent": "entityId",
  "ReconciliationEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-rental-vehicle": {
    "objectType": "RentalVehicle",
    "primaryKey": "entityId"
  },
  "initiate-rental-agreement": {
    "objectType": "RentalAgreement",
    "primaryKey": "entityId"
  },
  "log-recall-notice": {
    "objectType": "RecallNotice",
    "primaryKey": "entityId"
  },
  "record-robotics-inspection": {
    "objectType": "InspectionRecord",
    "primaryKey": "entityId"
  },
  "file-fleet-safety-event": {
    "objectType": "FleetSafetyEvent",
    "primaryKey": "entityId"
  },
  "settle-reconciliation-entry": {
    "objectType": "ReconciliationEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
