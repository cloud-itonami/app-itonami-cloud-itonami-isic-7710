import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logRecallNotice {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    affectedVinPattern: {
      displayName: 'AffectedVinPattern';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isComplianceResolved: {
      displayName: 'IsComplianceResolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    recallCode: {
      displayName: 'RecallCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    remedyDescription: {
      displayName: 'RemedyDescription';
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
  };

  /**
   * Record a manufacturer recall and identify affected vehicles in the fleet.
   */
  export interface Params {
    readonly affectedVinPattern: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isComplianceResolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly recallCode: ActionParam.PrimitiveType<'string'>;

    readonly remedyDescription?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a manufacturer recall and identify affected vehicles in the fleet.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logRecallNotice.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logRecallNotice.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a manufacturer recall and identify affected vehicles in the fleet.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} affectedVinPattern
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isComplianceResolved]
 * @param {ActionParam.PrimitiveType<"timestamp">} issuedAt
 * @param {ActionParam.PrimitiveType<"string">} recallCode
 * @param {ActionParam.PrimitiveType<"string">} [remedyDescription]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logRecallNotice extends ActionDefinition<logRecallNotice.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logRecallNotice';
    description: 'Record a manufacturer recall and identify affected vehicles in the fleet.';
    displayName: 'Log Recall Notice';
    modifiedEntities: {
      RecallNotice: {
        created: true;
        modified: false;
      };
    };
    parameters: logRecallNotice.ParamsDefinition;
    rid: 'ri.action.log-recall-notice';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-recall-notice';

    signatures: logRecallNotice.Signatures;
  };
  apiName: 'logRecallNotice';
  type: 'action';
  unsanitizedApiName: 'log-recall-notice';
  osdkMetadata: typeof $osdkMetadata;
}

export const logRecallNotice: logRecallNotice = {
  apiName: 'logRecallNotice',
  type: 'action',
  unsanitizedApiName: 'log-recall-notice',
  osdkMetadata: $osdkMetadata,
};
