import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace suspendSellerProfile {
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
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sellerId: {
      displayName: 'SellerId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sellerName: {
      displayName: 'SellerName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalSubmissions: {
      displayName: 'TotalSubmissions';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    trustTier: {
      displayName: 'TrustTier';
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
   * Suspends a seller profile when duplicate detection exceeds the configured governance threshold.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly sellerId: ActionParam.PrimitiveType<'string'>;

    readonly sellerName: ActionParam.PrimitiveType<'string'>;

    readonly totalSubmissions?: ActionParam.PrimitiveType<'integer'> | null;

    readonly trustTier?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Suspends a seller profile when duplicate detection exceeds the configured governance threshold.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: suspendSellerProfile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<suspendSellerProfile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Suspends a seller profile when duplicate detection exceeds the configured governance threshold.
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
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"string">} sellerId
 * @param {ActionParam.PrimitiveType<"string">} sellerName
 * @param {ActionParam.PrimitiveType<"integer">} [totalSubmissions]
 * @param {ActionParam.PrimitiveType<"string">} [trustTier]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface suspendSellerProfile extends ActionDefinition<suspendSellerProfile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'suspendSellerProfile';
    description: 'Suspends a seller profile when duplicate detection exceeds the configured governance threshold.';
    displayName: 'Suspend Seller Profile';
    modifiedEntities: {
      SellerProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: suspendSellerProfile.ParamsDefinition;
    rid: 'ri.action.suspend-seller-profile';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'suspend-seller-profile';

    signatures: suspendSellerProfile.Signatures;
  };
  apiName: 'suspendSellerProfile';
  type: 'action';
  unsanitizedApiName: 'suspend-seller-profile';
  osdkMetadata: typeof $osdkMetadata;
}

export const suspendSellerProfile: suspendSellerProfile = {
  apiName: 'suspendSellerProfile',
  type: 'action',
  unsanitizedApiName: 'suspend-seller-profile',
  osdkMetadata: $osdkMetadata,
};
