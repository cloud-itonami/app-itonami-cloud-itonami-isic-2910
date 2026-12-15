import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EndOfLineDefect } from './EndOfLineDefect.js';
import type { TypeApprovalEvidence } from './TypeApprovalEvidence.js';
import type { RobotDispatchOrder } from './RobotDispatchOrder.js';
import type { CertificateOfConformity } from './CertificateOfConformity.js';
import type { UpstreamPartPedigree } from './UpstreamPartPedigree.js';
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

export namespace VehicleAssemblyRecord {
  export type PropertyKeys =
    | 'buildPhase'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isCompleted'
    | 'productionTimestamp'
    | 'updatedAt'
    | 'validationDigest'
    | 'vin';

  export interface Links {
    readonly approvals: TypeApprovalEvidence.ObjectSet;
    readonly certificates: CertificateOfConformity.ObjectSet;
    readonly defects: EndOfLineDefect.ObjectSet;
    readonly dispatchOrders: RobotDispatchOrder.ObjectSet;
    readonly parts: UpstreamPartPedigree.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BuildPhase'
     */
    readonly buildPhase: $PropType['string'] | undefined;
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
     *   display name: 'IsCompleted'
     */
    readonly isCompleted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProductionTimestamp'
     */
    readonly productionTimestamp: $PropType['timestamp'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<VehicleAssemblyRecord, VehicleAssemblyRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VehicleAssemblyRecord.Props = keyof VehicleAssemblyRecord.Props,
  > = $Osdk.Instance<VehicleAssemblyRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VehicleAssemblyRecord.Props = keyof VehicleAssemblyRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface VehicleAssemblyRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'VehicleAssemblyRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: VehicleAssemblyRecord.ObjectSet;
    props: VehicleAssemblyRecord.Props;
    linksType: VehicleAssemblyRecord.Links;
    strictProps: VehicleAssemblyRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'VehicleAssemblyRecord';
    description: 'A single motor vehicle built on the assembly line, tracking its build phase, VIN, and production timeline.';
    displayName: 'Vehicle Assembly Record';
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
      approvals: $ObjectMetadata.Link<TypeApprovalEvidence, true>;
      certificates: $ObjectMetadata.Link<CertificateOfConformity, true>;
      defects: $ObjectMetadata.Link<EndOfLineDefect, true>;
      dispatchOrders: $ObjectMetadata.Link<RobotDispatchOrder, true>;
      parts: $ObjectMetadata.Link<UpstreamPartPedigree, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BuildPhase'
       */
      buildPhase: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsCompleted'
       */
      isCompleted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProductionTimestamp'
       */
      productionTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    };
    rid: 'ri.VehicleAssemblyRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const VehicleAssemblyRecord = {
  type: 'object',
  apiName: 'VehicleAssemblyRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.VehicleAssemblyRecord',
  },
} satisfies VehicleAssemblyRecord & { internalDoNotUseMetadata: { rid: string } } as VehicleAssemblyRecord;
