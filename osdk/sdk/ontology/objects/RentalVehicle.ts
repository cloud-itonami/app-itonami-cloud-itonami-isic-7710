import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RentalAgreement } from './RentalAgreement.js';
import type { RecallNotice } from './RecallNotice.js';
import type { InspectionRecord } from './InspectionRecord.js';
import type { FleetSafetyEvent } from './FleetSafetyEvent.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace RentalVehicle {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'licensePlate'
    | 'make'
    | 'mileageKm'
    | 'model'
    | 'updatedAt'
    | 'validationDigest'
    | 'vin'
    | 'yearOfManufacture';

  export interface Links {
    readonly agreements: RentalAgreement.ObjectSet;
    readonly recall: $SingleLinkAccessor<RecallNotice>;
    readonly vehicle: $SingleLinkAccessor<InspectionRecord>;
    readonly vehicleRef4: $SingleLinkAccessor<FleetSafetyEvent>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LicensePlate'
     */
    readonly licensePlate: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Make'
     */
    readonly make: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MileageKm'
     */
    readonly mileageKm: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Model'
     */
    readonly model: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Vin'
     */
    readonly vin: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'YearOfManufacture'
     */
    readonly yearOfManufacture: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RentalVehicle, RentalVehicle.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RentalVehicle.Props = keyof RentalVehicle.Props,
  > = $Osdk.Instance<RentalVehicle, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RentalVehicle.Props = keyof RentalVehicle.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RentalVehicle extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RentalVehicle';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RentalVehicle.ObjectSet;
    props: RentalVehicle.Props;
    linksType: RentalVehicle.Links;
    strictProps: RentalVehicle.StrictProps;
    requiredProps: 'entityId';
    apiName: 'RentalVehicle';
    description: 'A motor vehicle in the rental fleet available for self-drive hire to renters.';
    displayName: 'Rental Vehicle';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      agreements: $ObjectMetadata.Link<RentalAgreement, true>;
      recall: $ObjectMetadata.Link<RecallNotice, false>;
      vehicle: $ObjectMetadata.Link<InspectionRecord, false>;
      vehicleRef4: $ObjectMetadata.Link<FleetSafetyEvent, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LicensePlate'
       */
      licensePlate: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Make'
       */
      make: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MileageKm'
       */
      mileageKm: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Model'
       */
      model: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Vin'
       */
      vin: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'YearOfManufacture'
       */
      yearOfManufacture: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.RentalVehicle';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const RentalVehicle = {
  type: 'object',
  apiName: 'RentalVehicle',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RentalVehicle',
  },
} satisfies RentalVehicle & { internalDoNotUseMetadata: { rid: string } } as RentalVehicle;
