import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace settleReconciliationEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    agreementId: {
      displayName: 'AgreementId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    amountYen: {
      displayName: 'AmountYen';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    entryType: {
      displayName: 'EntryType';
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
    isBalanced: {
      displayName: 'IsBalanced';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    recordedAt: {
      displayName: 'RecordedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Mark a reconciliation entry as balanced after matching charges against payments.
   */
  export interface Params {
    readonly agreementId: ActionParam.PrimitiveType<'string'>;

    readonly amountYen: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entryType: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isBalanced?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly recordedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a reconciliation entry as balanced after matching charges against payments.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: settleReconciliationEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<settleReconciliationEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a reconciliation entry as balanced after matching charges against payments.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} agreementId
 * @param {ActionParam.PrimitiveType<"double">} amountYen
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} entryType
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isBalanced]
 * @param {ActionParam.PrimitiveType<"timestamp">} [recordedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface settleReconciliationEntry extends ActionDefinition<settleReconciliationEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'settleReconciliationEntry';
    description: 'Mark a reconciliation entry as balanced after matching charges against payments.';
    displayName: 'Settle Reconciliation Entry';
    modifiedEntities: {
      ReconciliationEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: settleReconciliationEntry.ParamsDefinition;
    rid: 'ri.action.settle-reconciliation-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'settle-reconciliation-entry';

    signatures: settleReconciliationEntry.Signatures;
  };
  apiName: 'settleReconciliationEntry';
  type: 'action';
  unsanitizedApiName: 'settle-reconciliation-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const settleReconciliationEntry: settleReconciliationEntry = {
  apiName: 'settleReconciliationEntry',
  type: 'action',
  unsanitizedApiName: 'settle-reconciliation-entry',
  osdkMetadata: $osdkMetadata,
};
