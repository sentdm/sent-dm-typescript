// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as CampaignsAPI from './campaigns';
import * as WebhooksAPI from '../webhooks';
import { APIPromise } from '../../core/api-promise';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

/**
 * **Deprecated — use Sender Profiles.**
 *
 * The original profile resource, kept because it has live callers. It still works, and its replacement is `/v3/sender-profiles`, which takes the identity and the campaign in one call instead of across three.
 *
 * New integrations should not start here.
 */
export class Campaigns extends APIResource {
  /**
   * **Deprecated.** This endpoint is replaced by `/v3/sender-profiles` and will be
   * removed in a future release. It still behaves exactly as before, so nothing
   * needs to change today — but new integrations should use `/v3/sender-profiles`,
   * which models a profile's markets, compliance, brand, campaigns and billing
   * explicitly.
   *
   * Creates a new campaign scoped under the brand of the specified profile. Each
   * campaign must include at least one use case with sample messages.
   *
   * @deprecated
   */
  create(profileID: string, params: CampaignCreateParams, options?: RequestOptions): APIPromise<APIResponseOfBrandCampaign> {
    const { 'Idempotency-Key': idempotencyKey, 'x-profile-id': xProfileID, ...body } = params
    return this._client.post(path`/v3/profiles/${profileID}/campaigns`, { body, ...options, headers: buildHeaders([{...(idempotencyKey != null ? { 'Idempotency-Key': idempotencyKey } : undefined), ...(xProfileID != null ? { 'x-profile-id': xProfileID } : undefined)}, options?.headers]) });
  }

  /**
   * **Deprecated.** This endpoint is replaced by `/v3/sender-profiles` and will be
   * removed in a future release. It still behaves exactly as before, so nothing
   * needs to change today — but new integrations should use `/v3/sender-profiles`,
   * which models a profile's markets, compliance, brand, campaigns and billing
   * explicitly.
   *
   * Updates an existing campaign under the brand of the specified profile. Once the
   * campaign has been submitted to TCR its volume can no longer move between low
   * volume (under 2,000 messages a day) and high volume.
   *
   * @deprecated
   */
  update(campaignID: string, params: CampaignUpdateParams, options?: RequestOptions): APIPromise<APIResponseOfBrandCampaign> {
    const { profileId, 'Idempotency-Key': idempotencyKey, 'x-profile-id': xProfileID, ...body } = params
    return this._client.put(path`/v3/profiles/${profileId}/campaigns/${campaignID}`, { body, ...options, headers: buildHeaders([{...(idempotencyKey != null ? { 'Idempotency-Key': idempotencyKey } : undefined), ...(xProfileID != null ? { 'x-profile-id': xProfileID } : undefined)}, options?.headers]) });
  }

  /**
   * **Deprecated.** This endpoint is replaced by `/v3/sender-profiles` and will be
   * removed in a future release. It still behaves exactly as before, so nothing
   * needs to change today — but new integrations should use `/v3/sender-profiles`,
   * which models a profile's markets, compliance, brand, campaigns and billing
   * explicitly.
   *
   * Retrieves all campaigns linked to the profile's brand, including use cases and
   * sample messages. A profile with inherit_tcr_campaign=true gets its
   * organization's campaigns and, beside them, any campaign of its own (added with
   * POST /v3/channels/sms/US/TEN_DLC/campaigns); `isInherited` says which is which.
   *
   * @deprecated
   */
  list(profileID: string, params: CampaignListParams | null | undefined = {}, options?: RequestOptions): APIPromise<APIResponseOfListOfBrandCampaign> {
    const { 'x-profile-id': xProfileID } = params ?? {}
    return this._client.get(path`/v3/profiles/${profileID}/campaigns`, { ...options, headers: buildHeaders([{...(xProfileID != null ? { 'x-profile-id': xProfileID } : undefined)}, options?.headers]) });
  }

  /**
   * **Deprecated.** This endpoint is replaced by `/v3/sender-profiles` and will be
   * removed in a future release. It still behaves exactly as before, so nothing
   * needs to change today — but new integrations should use `/v3/sender-profiles`,
   * which models a profile's markets, compliance, brand, campaigns and billing
   * explicitly.
   *
   * Deletes a campaign from the profile's own brand. A profile with only an
   * inherited brand can list campaigns but gets 404 here. Numbers are detached
   * before deregistration. If some remain bound, the campaign stays and the request
   * can return 400 with other numbers already detached. Check assignments before
   * retrying.
   *
   * @deprecated
   */
  delete(campaignID: string, params: CampaignDeleteParams, options?: RequestOptions): APIPromise<void> {
    const { profileId, 'x-profile-id': xProfileID, ...body } = params
    return this._client.delete(path`/v3/profiles/${profileId}/campaigns/${campaignID}`, { body, ...options, headers: buildHeaders([{Accept: '*/*', ...(xProfileID != null ? { 'x-profile-id': xProfileID } : undefined)}, options?.headers]) });
  }
}

/**
 * Standard API response envelope for all v3 endpoints
 */
export interface APIResponseOfBrandCampaign {
  /**
   * The response data (null if error)
   */
  data?: BrandCampaign | unknown | null;

  /**
   * Error details. Omitted on success.
   */
  error?: WebhooksAPI.ErrorDetail | unknown | null;

  /**
   * Request and response metadata
   */
  meta?: WebhooksAPI.APIMeta;

  /**
   * Indicates whether the request was successful
   */
  success?: boolean;
}

/**
 * Standard API response envelope for all v3 endpoints
 */
export interface APIResponseOfListOfBrandCampaign {
  /**
   * The response data (null if error)
   */
  data?: Array<BrandCampaign> | null;

  /**
   * Error details. Omitted on success.
   */
  error?: WebhooksAPI.ErrorDetail | unknown | null;

  /**
   * Request and response metadata
   */
  meta?: WebhooksAPI.APIMeta;

  /**
   * Indicates whether the request was successful
   */
  success?: boolean;
}

/**
 * A 10DLC campaign registered for a brand.
 */
export interface BrandCampaign {
  id?: string;

  billedDate?: string | null;

  brandId?: string | null;

  cost?: number | null;

  createdAt?: string;

  customerId?: string;

  /**
   * True once every carrier has completed its DCA election and the campaign is
   * operationally ready for traffic.
   */
  dcaElectionsComplete?: boolean | null;

  dcaElectionsCompletedAt?: string | null;

  description?: string;

  /**
   * True when the one-time campaign submission fee has already been charged.
   */
  hasSubmissionTransaction?: boolean;

  helpKeywords?: string | null;

  helpMessage?: string | null;

  /**
   * Whether the campaign is the organization's, which the profile runs on, rather
   * than one of the profile's own. A profile running on its organization's campaign
   * can hold campaigns of its own beside it, and the list returns both.
   */
  isInherited?: boolean;

  messageFlow?: string | null;

  name?: string;

  optinKeywords?: string | null;

  optinMessage?: string | null;

  optoutKeywords?: string | null;

  optoutMessage?: string | null;

  privacyPolicyLink?: string | null;

  status?: 'SENT_CREATED' | 'ACTIVE' | 'EXPIRED' | null;

  submittedAt?: string | null;

  submittedToTCR?: boolean;

  /**
   * The Campaign Registry identifier, once the campaign has been accepted.
   */
  tcrCampaignId?: string | null;

  /**
   * Surfaced so customers can see why a submission did not reach the registry.
   */
  tcrSyncError?: string | null;

  termsAndConditionsLink?: string | null;

  /**
   * Campaign type (for example KYC or App).
   */
  type?: string;

  updatedAt?: string | null;

  useCases?: Array<CampaignUseCase>;

  /**
   * Expected messaging volume for this campaign — customer-supplied on
   * create/update, and the input to both the TCR usecase classification (LOW_VOLUME
   * vs MIXED/specific) and the campaign fee tier. Surfaced so customers can read
   * back the value they set.
   */
  volume?: string | null;
}

/**
 * Campaign data for create or update operation
 */
export interface CampaignData {
  /**
   * Campaign description
   */
  description: string;

  /**
   * Campaign name
   */
  name: string;

  /**
   * Campaign type (e.g., "KYC", "App").
   *
   * Still required of a caller, and consulted by nothing. It named the signup path
   * that produced the campaign, was written to a column no query filters on, no TCR
   * payload carries and no fee or status decision reads, and is now defaulted at the
   * entity instead. It stays required so that a request which was valid before is
   * still valid — dropping it would be the client-visible change, not keeping it.
   */
  type: string;

  /**
   * List of use cases with sample messages
   */
  useCases: Array<CampaignUseCaseData>;

  /**
   * Required and nonblank for TCR applications. Comma-separated keywords that
   * trigger help message (e.g., "HELP, INFO, SUPPORT")
   */
  helpKeywords?: string | null;

  /**
   * Required and nonblank for TCR applications. Message sent when user requests help
   */
  helpMessage?: string | null;

  /**
   * Required and nonblank for TCR applications. Description of how messages flow in
   * the campaign
   */
  messageFlow?: string | null;

  /**
   * Required and nonblank for TCR applications. Comma-separated keywords that
   * trigger opt-in (e.g., "YES, START, SUBSCRIBE")
   */
  optinKeywords?: string | null;

  /**
   * Required and nonblank for TCR applications. Message sent when user opts in
   */
  optinMessage?: string | null;

  /**
   * Required and nonblank for TCR applications. Comma-separated keywords that
   * trigger opt-out (e.g., "STOP, UNSUBSCRIBE, END")
   */
  optoutKeywords?: string | null;

  /**
   * Required and nonblank for TCR applications. Message sent when user opts out
   */
  optoutMessage?: string | null;

  /**
   * Required and nonblank for TCR applications. URL to privacy policy
   */
  privacyPolicyLink?: string | null;

  /**
   * Required and nonblank for TCR applications. URL to terms and conditions
   */
  termsAndConditionsLink?: string | null;

  /**
   * Optional. If nonblank, supply a whole number from 1 through 2,147,483,647.
   */
  volume?: string | null;
}

/**
 * Customer-facing use-case representation for the public v3 campaign contract.
 * Exists for the same reason as BrandCampaignV3Response: nesting the
 * TcrCampaignUseCase database entity in a public response means any column added
 * to that table silently becomes part of the customer-facing contract. This DTO is
 * an explicit allowlist, so a new column stays invisible until it is added here on
 * purpose. This mirrors exactly the fields the entity already serialized, so it
 * removes nothing from the current response shape. It only closes the future-leak
 * path.
 */
export interface CampaignUseCase {
  id?: string;

  campaignId?: string;

  createdAt?: string;

  customerId?: string;

  messagingUseCaseUs?: MessagingUseCaseUs;

  /**
   * Sample messages submitted to the registry for this use case.
   */
  sampleMessages?: Array<string>;

  updatedAt?: string | null;
}

/**
 * Campaign use case with sample messages
 */
export interface CampaignUseCaseData {
  messagingUseCaseUs: MessagingUseCaseUs;

  /**
   * Sample messages for this use case (1-5 messages, max 1024 characters each)
   */
  sampleMessages: Array<string>;
}

export type MessagingUseCaseUs = 'MARKETING' | 'ACCOUNT_NOTIFICATION' | 'CUSTOMER_CARE' | 'FRAUD_ALERT' | 'TWO_FA' | 'DELIVERY_NOTIFICATION' | 'SECURITY_ALERT' | 'M2M' | 'MIXED' | 'HIGHER_EDUCATION' | 'POLLING_VOTING' | 'PUBLIC_SERVICE_ANNOUNCEMENT' | 'LOW_VOLUME'

export interface CampaignCreateParams {
  /**
   * Body param: Campaign data for create or update operation
   */
  campaign: CampaignData;

  /**
   * Body param: Set to true to simulate this change. Validation can read live data.
   * Rate limits and replay handling still apply.
   */
  sandbox?: boolean;

  /**
   * Header param: Use a fresh key per operation. Use 1–255 letters, decimal digits,
   * hyphens or underscores (ASCII recommended; the server also accepts Unicode
   * letters and decimal digits in a single UTF-16 unit). Other keys are ignored.
   * Eligible stored successes replay for 24 hours; see Idempotency.
   */
  'Idempotency-Key'?: string;

  /**
   * Header param: An organization can select one of its profiles. The caller's own
   * UUID leaves scope unchanged. A profile key cannot select another account.
   */
  'x-profile-id'?: string;
}

export interface CampaignUpdateParams {
  /**
   * Path param: Profile ID from route
   */
  profileId: string;

  /**
   * Body param: Campaign data for create or update operation
   */
  campaign: CampaignData;

  /**
   * Body param: Set to true to simulate this change. Validation can read live data.
   * Rate limits and replay handling still apply.
   */
  sandbox?: boolean;

  /**
   * Header param: Use a fresh key per operation. Use 1–255 letters, decimal digits,
   * hyphens or underscores (ASCII recommended; the server also accepts Unicode
   * letters and decimal digits in a single UTF-16 unit). Other keys are ignored.
   * Eligible stored successes replay for 24 hours; see Idempotency.
   */
  'Idempotency-Key'?: string;

  /**
   * Header param: An organization can select one of its profiles. The caller's own
   * UUID leaves scope unchanged. A profile key cannot select another account.
   */
  'x-profile-id'?: string;
}

export interface CampaignListParams {
  /**
   * An organization can select one of its profiles. The caller's own UUID leaves
   * scope unchanged. A profile key cannot select another account.
   */
  'x-profile-id'?: string;
}

export interface CampaignDeleteParams {
  /**
   * Path param: Profile ID from route parameter
   */
  profileId: string;

  /**
   * Body param: Set to true to simulate this change. Validation can read live data.
   * Rate limits and replay handling still apply.
   */
  sandbox?: boolean;

  /**
   * Header param: An organization can select one of its profiles. The caller's own
   * UUID leaves scope unchanged. A profile key cannot select another account.
   */
  'x-profile-id'?: string;
}

export declare namespace Campaigns {
  export {
    type APIResponseOfBrandCampaign as APIResponseOfBrandCampaign,
    type APIResponseOfListOfBrandCampaign as APIResponseOfListOfBrandCampaign,
    type BrandCampaign as BrandCampaign,
    type CampaignData as CampaignData,
    type CampaignUseCase as CampaignUseCase,
    type CampaignUseCaseData as CampaignUseCaseData,
    type MessagingUseCaseUs as MessagingUseCaseUs,
    type CampaignCreateParams as CampaignCreateParams,
    type CampaignUpdateParams as CampaignUpdateParams,
    type CampaignListParams as CampaignListParams,
    type CampaignDeleteParams as CampaignDeleteParams
  };
}
