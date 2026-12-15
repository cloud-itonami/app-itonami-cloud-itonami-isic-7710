import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordRoboticsInspection {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    conditionScore: {
      displayName: 'ConditionScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    defectsFound: {
      displayName: 'DefectsFound';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    inspectedAt: {
      displayName: 'InspectedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    inspectionType: {
      displayName: 'InspectionType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    robotId: {
      displayName: 'RobotId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    vehicleId: {
      displayName: 'VehicleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Log the results of a robotics-assisted vehicle condition inspection at pickup or return.
   */
  export interface Params {
    readonly conditionScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly defectsFound?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inspectedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly inspectionType: ActionParam.PrimitiveType<'string'>;

    readonly robotId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vehicleId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log the results of a robotics-assisted vehicle condition inspection at pickup or return.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordRoboticsInspection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordRoboticsInspection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log the results of a robotics-assisted vehicle condition inspection at pickup or return.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [conditionScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [defectsFound]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} inspectedAt
 * @param {ActionParam.PrimitiveType<"string">} inspectionType
 * @param {ActionParam.PrimitiveType<"string">} [robotId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vehicleId
 */
export interface recordRoboticsInspection extends ActionDefinition<recordRoboticsInspection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordRoboticsInspection';
    description: 'Log the results of a robotics-assisted vehicle condition inspection at pickup or return.';
    displayName: 'Record Robotics Inspection';
    modifiedEntities: {
      InspectionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordRoboticsInspection.ParamsDefinition;
    rid: 'ri.action.record-robotics-inspection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-robotics-inspection';

    signatures: recordRoboticsInspection.Signatures;
  };
  apiName: 'recordRoboticsInspection';
  type: 'action';
  unsanitizedApiName: 'record-robotics-inspection';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordRoboticsInspection: recordRoboticsInspection = {
  apiName: 'recordRoboticsInspection',
  type: 'action',
  unsanitizedApiName: 'record-robotics-inspection',
  osdkMetadata: $osdkMetadata,
};
