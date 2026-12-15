import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerRentalVehicle {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    licensePlate: {
      displayName: 'LicensePlate';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    make: {
      displayName: 'Make';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    mileageKm: {
      displayName: 'MileageKm';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    model: {
      displayName: 'Model';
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
    vin: {
      displayName: 'Vin';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    yearOfManufacture: {
      displayName: 'YearOfManufacture';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Add a new vehicle to the rental fleet with initial inspection and compliance status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly licensePlate: ActionParam.PrimitiveType<'string'>;

    readonly make: ActionParam.PrimitiveType<'string'>;

    readonly mileageKm?: ActionParam.PrimitiveType<'double'> | null;

    readonly model?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vin: ActionParam.PrimitiveType<'string'>;

    readonly yearOfManufacture?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Add a new vehicle to the rental fleet with initial inspection and compliance status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerRentalVehicle.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerRentalVehicle.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Add a new vehicle to the rental fleet with initial inspection and compliance status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} licensePlate
 * @param {ActionParam.PrimitiveType<"string">} make
 * @param {ActionParam.PrimitiveType<"double">} [mileageKm]
 * @param {ActionParam.PrimitiveType<"string">} [model]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vin
 * @param {ActionParam.PrimitiveType<"integer">} [yearOfManufacture]
 */
export interface registerRentalVehicle extends ActionDefinition<registerRentalVehicle.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerRentalVehicle';
    description: 'Add a new vehicle to the rental fleet with initial inspection and compliance status.';
    displayName: 'Register Rental Vehicle';
    modifiedEntities: {
      RentalVehicle: {
        created: true;
        modified: false;
      };
    };
    parameters: registerRentalVehicle.ParamsDefinition;
    rid: 'ri.action.register-rental-vehicle';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-rental-vehicle';

    signatures: registerRentalVehicle.Signatures;
  };
  apiName: 'registerRentalVehicle';
  type: 'action';
  unsanitizedApiName: 'register-rental-vehicle';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerRentalVehicle: registerRentalVehicle = {
  apiName: 'registerRentalVehicle',
  type: 'action',
  unsanitizedApiName: 'register-rental-vehicle',
  osdkMetadata: $osdkMetadata,
};
