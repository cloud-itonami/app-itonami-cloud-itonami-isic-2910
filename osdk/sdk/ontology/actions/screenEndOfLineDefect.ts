import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace screenEndOfLineDefect {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    defectCode: {
      displayName: 'DefectCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    detectedTimestamp: {
      displayName: 'DetectedTimestamp';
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
    isResolved: {
      displayName: 'IsResolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    severity: {
      displayName: 'Severity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Records a quality defect detected during end-of-line screening, classifying severity and linking to the vehicle.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly defectCode: ActionParam.PrimitiveType<'string'>;

    readonly detectedTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isResolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly severity: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a quality defect detected during end-of-line screening, classifying severity and linking to the vehicle.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: screenEndOfLineDefect.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<screenEndOfLineDefect.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a quality defect detected during end-of-line screening, classifying severity and linking to the vehicle.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} defectCode
 * @param {ActionParam.PrimitiveType<"timestamp">} detectedTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isResolved]
 * @param {ActionParam.PrimitiveType<"integer">} severity
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface screenEndOfLineDefect extends ActionDefinition<screenEndOfLineDefect.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'screenEndOfLineDefect';
    description: 'Records a quality defect detected during end-of-line screening, classifying severity and linking to the vehicle.';
    displayName: 'Screen End-of-Line Defect';
    modifiedEntities: {
      EndOfLineDefect: {
        created: true;
        modified: false;
      };
    };
    parameters: screenEndOfLineDefect.ParamsDefinition;
    rid: 'ri.action.screen-end-of-line-defect';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'screen-end-of-line-defect';

    signatures: screenEndOfLineDefect.Signatures;
  };
  apiName: 'screenEndOfLineDefect';
  type: 'action';
  unsanitizedApiName: 'screen-end-of-line-defect';
  osdkMetadata: typeof $osdkMetadata;
}

export const screenEndOfLineDefect: screenEndOfLineDefect = {
  apiName: 'screenEndOfLineDefect',
  type: 'action',
  unsanitizedApiName: 'screen-end-of-line-defect',
  osdkMetadata: $osdkMetadata,
};
