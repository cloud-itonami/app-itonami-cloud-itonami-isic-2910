import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace certifyUpstreamPart {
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
    isCertified: {
      displayName: 'IsCertified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    partNumber: {
      displayName: 'PartNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    receivedTimestamp: {
      displayName: 'ReceivedTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    supplierName: {
      displayName: 'SupplierName';
      multiplicity: false;
      nullable: false;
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
   * Marks an upstream component as quality-certified upon incoming inspection, enabling its use in vehicle assembly.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCertified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly partNumber: ActionParam.PrimitiveType<'string'>;

    readonly receivedTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly supplierName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks an upstream component as quality-certified upon incoming inspection, enabling its use in vehicle assembly.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: certifyUpstreamPart.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<certifyUpstreamPart.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks an upstream component as quality-certified upon incoming inspection, enabling its use in vehicle assembly.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isCertified]
 * @param {ActionParam.PrimitiveType<"string">} partNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} receivedTimestamp
 * @param {ActionParam.PrimitiveType<"string">} supplierName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface certifyUpstreamPart extends ActionDefinition<certifyUpstreamPart.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'certifyUpstreamPart';
    description: 'Marks an upstream component as quality-certified upon incoming inspection, enabling its use in vehicle assembly.';
    displayName: 'Certify Upstream Part';
    modifiedEntities: {
      UpstreamPartPedigree: {
        created: true;
        modified: false;
      };
    };
    parameters: certifyUpstreamPart.ParamsDefinition;
    rid: 'ri.action.certify-upstream-part';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'certify-upstream-part';

    signatures: certifyUpstreamPart.Signatures;
  };
  apiName: 'certifyUpstreamPart';
  type: 'action';
  unsanitizedApiName: 'certify-upstream-part';
  osdkMetadata: typeof $osdkMetadata;
}

export const certifyUpstreamPart: certifyUpstreamPart = {
  apiName: 'certifyUpstreamPart',
  type: 'action',
  unsanitizedApiName: 'certify-upstream-part',
  osdkMetadata: $osdkMetadata,
};
