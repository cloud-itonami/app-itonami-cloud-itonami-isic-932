export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-932" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-932-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.amusementfacilityopscoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic932" as const;
export const ONTOLOGY_DISPLAY_NAME = "Amusement & Recreation Facility Operations Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for coordinating back-office administrative operations of amusement parks, arcades, and recreational facilities including booking, maintenance scheduling, supply coordination, guest logistics" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/amusement-facility-ops-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FacilityVenue": "entityId",
  "BookingSchedule": "entityId",
  "MaintenanceOrder": "entityId",
  "SupplyRequest": "entityId",
  "GuestLogistics": "entityId",
  "SafetyConcernFlag": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "confirm-booking": {
    "objectType": "BookingSchedule",
    "primaryKey": "entityId"
  },
  "complete-maintenance": {
    "objectType": "MaintenanceOrder",
    "primaryKey": "entityId"
  },
  "fulfill-supply-request": {
    "objectType": "SupplyRequest",
    "primaryKey": "entityId"
  },
  "escalate-safety-concern": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "entityId"
  },
  "verify-facility-venue": {
    "objectType": "FacilityVenue",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
