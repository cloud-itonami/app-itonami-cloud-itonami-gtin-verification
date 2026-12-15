import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runCheckDigitVerification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkDigit: {
      displayName: 'CheckDigit';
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
    gtinCode: {
      displayName: 'GtinCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gtinFormat: {
      displayName: 'GtinFormat';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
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
   * Computes the GTIN check digit and validates the barcode format, producing a VerificationResult.
   */
  export interface Params {
    readonly checkDigit: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly gtinCode: ActionParam.PrimitiveType<'string'>;

    readonly gtinFormat: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Computes the GTIN check digit and validates the barcode format, producing a VerificationResult.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runCheckDigitVerification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runCheckDigitVerification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Computes the GTIN check digit and validates the barcode format, producing a VerificationResult.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} checkDigit
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} gtinCode
 * @param {ActionParam.PrimitiveType<"string">} gtinFormat
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runCheckDigitVerification extends ActionDefinition<runCheckDigitVerification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runCheckDigitVerification';
    description: 'Computes the GTIN check digit and validates the barcode format, producing a VerificationResult.';
    displayName: 'Run Check-Digit Verification';
    modifiedEntities: {
      BarcodeRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: runCheckDigitVerification.ParamsDefinition;
    rid: 'ri.action.run-check-digit-verification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-check-digit-verification';

    signatures: runCheckDigitVerification.Signatures;
  };
  apiName: 'runCheckDigitVerification';
  type: 'action';
  unsanitizedApiName: 'run-check-digit-verification';
  osdkMetadata: typeof $osdkMetadata;
}

export const runCheckDigitVerification: runCheckDigitVerification = {
  apiName: 'runCheckDigitVerification',
  type: 'action',
  unsanitizedApiName: 'run-check-digit-verification',
  osdkMetadata: $osdkMetadata,
};
