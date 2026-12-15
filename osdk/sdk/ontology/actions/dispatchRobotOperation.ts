import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchRobotOperation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dispatchedTimestamp: {
      displayName: 'DispatchedTimestamp';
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
    isCompleted: {
      displayName: 'IsCompleted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    operationCode: {
      displayName: 'OperationCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    robotCellId: {
      displayName: 'RobotCellId';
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
   * Issues a dispatch order to a robotic cell to perform a specific assembly or quality operation on a vehicle.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatchedTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompleted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly operationCode: ActionParam.PrimitiveType<'string'>;

    readonly robotCellId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issues a dispatch order to a robotic cell to perform a specific assembly or quality operation on a vehicle.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchRobotOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchRobotOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issues a dispatch order to a robotic cell to perform a specific assembly or quality operation on a vehicle.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} dispatchedTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompleted]
 * @param {ActionParam.PrimitiveType<"string">} operationCode
 * @param {ActionParam.PrimitiveType<"string">} robotCellId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchRobotOperation extends ActionDefinition<dispatchRobotOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchRobotOperation';
    description: 'Issues a dispatch order to a robotic cell to perform a specific assembly or quality operation on a vehicle.';
    displayName: 'Dispatch Robot Operation';
    modifiedEntities: {
      RobotDispatchOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchRobotOperation.ParamsDefinition;
    rid: 'ri.action.dispatch-robot-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-robot-operation';

    signatures: dispatchRobotOperation.Signatures;
  };
  apiName: 'dispatchRobotOperation';
  type: 'action';
  unsanitizedApiName: 'dispatch-robot-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchRobotOperation: dispatchRobotOperation = {
  apiName: 'dispatchRobotOperation',
  type: 'action',
  unsanitizedApiName: 'dispatch-robot-operation',
  osdkMetadata: $osdkMetadata,
};
