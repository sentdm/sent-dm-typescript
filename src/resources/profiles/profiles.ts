// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as WebhooksAPI from '../webhooks';
import * as CampaignsAPI from './campaigns';
import {
  APIResponseOfBrandCampaign,
  APIResponseOfListOfBrandCampaign,
  BrandCampaign,
  CampaignCreateParams,
  CampaignData,
  CampaignDeleteParams,
  CampaignListParams,
  CampaignUpdateParams,
  CampaignUseCase,
  CampaignUseCaseData,
  Campaigns,
  MessagingUseCaseUs,
} from './campaigns';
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
export class Profiles extends APIResource {
  campaigns: CampaignsAPI.Campaigns = new CampaignsAPI.Campaigns(this._client);

  /**
   * **Deprecated.** This endpoint is replaced by `/v3/sender-profiles` and will be
   * removed in a future release. New integrations should use `/v3/sender-profiles`,
   * which models a profile's markets, compliance, brand, campaigns and billing
   * explicitly.
   *
   * Creates a new sender profile within an organization. Profiles represent
   * different brands, departments, or use cases, each with their own messaging
   * configuration and settings. Requires admin role in the organization: a signed-in
   * admin, or an API key issued with the admin role.
   *
   * ## WhatsApp Business Account
   *
   * To connect WhatsApp, provide `whatsapp_business_account` with `waba_id` and
   * `access_token`. You can also supply `phone_number_id` for an existing number.
   * Obtain these from Meta Business Manager by creating a System User with
   * `whatsapp_business_messaging` and `whatsapp_business_management` permissions.
   * With a number, Sent’s Meta app must be subscribed to the account’s webhooks:
   * Sent subscribes it with your `access_token`, which has to be issued for Sent’s
   * app. The request fails when the subscription cannot be confirmed.
   *
   * Omit the object to create a profile without WhatsApp. The organization’s account
   * is never inherited. Only creation with credentials returns a live `waba_id`.
   * Profile reads and updates omit it. Sandbox creation can return a placeholder ID.
   *
   * ## Brand
   *
   * Include the optional `brand` field to create the brand for this profile at the
   * same time. Cannot be used when `inherit_tcr_brand` is `true`.
   *
   * ## Payment Details
   *
   * `billing_model` defaults to `profile`. Explicit `profile` and
   * `profile_and_organization` require `billing_contact` for validation. This legacy
   * route does not save an invoice recipient or register a card. Omit
   * `payment_details` and manage payment methods in the dashboard.
   *
   * @deprecated
   */
  create(params: ProfileCreateParams, options?: RequestOptions): APIPromise<APIResponseOfProfileDetail> {
    const { 'Idempotency-Key': idempotencyKey, 'x-profile-id': xProfileID, ...body } = params;
    return this._client.post('/v3/profiles', {
      body,
      ...options,
      headers: buildHeaders([
        {
          ...(idempotencyKey != null ? { 'Idempotency-Key': idempotencyKey } : undefined),
          ...(xProfileID != null ? { 'x-profile-id': xProfileID } : undefined),
        },
        options?.headers,
      ]),
    });
  }

  /**
   * **Deprecated.** This endpoint is replaced by `/v3/sender-profiles` and will be
   * removed in a future release. New integrations should use `/v3/sender-profiles`,
   * which models a profile's markets, compliance, brand, campaigns and billing
   * explicitly.
   *
   * Retrieves detailed information about a specific sender profile within an
   * organization, including brand and KYC information if a brand has been
   * configured.
   *
   * @deprecated
   */
  retrieve(
    profileID: string,
    params: ProfileRetrieveParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<APIResponseOfProfileDetail> {
    const { 'x-profile-id': xProfileID } = params ?? {};
    return this._client.get(path`/v3/profiles/${profileID}`, {
      ...options,
      headers: buildHeaders([
        { ...(xProfileID != null ? { 'x-profile-id': xProfileID } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * **Deprecated.** This endpoint is replaced by `/v3/sender-profiles` and will be
   * removed in a future release. New integrations should use `/v3/sender-profiles`,
   * which models a profile's markets, compliance, brand, campaigns and billing
   * explicitly.
   *
   * Updates a profile's configuration and settings. Requires admin role in the
   * organization: a signed-in admin, or an API key issued with the admin role.
   * Supply at least one supported change. An SMS number can be changed on its own.
   * Number transfers involve separate operations. If release or association fails,
   * other profile edits may already be saved and the old number may have been
   * released. Check assignments before retrying. Replace an existing US SMS sender
   * with a US number. Without a US sender, a first non-US assignment adds a sender
   * in that market and `sending_phone_number` stays null. Check
   * `GET /v3/channels/sms` for market senders. A number being released cannot be the
   * final sender on the other channel. A WhatsApp-only change cannot release a
   * number used by SMS in any market, MMS or voice. Configure WhatsApp on the
   * profile before assigning a WhatsApp number. Changing the number clears its old
   * Meta phone number ID. The new number needs registration before it can send. An
   * empty `sending_phone_number` releases the current US sender when paired with
   * another supported edit. Empty input alone returns 400. Whitespace alone is
   * ignored. Set `short_name` to `""` to clear it. Omission, null and
   * whitespace-only input leave it unchanged.
   *
   * ## Brand Management
   *
   * Include the optional `brand` field to create or update the brand associated with
   * this profile. The brand holds KYC and TCR compliance data (legal business info,
   * contact details, messaging vertical). Once a brand has been submitted to TCR it
   * cannot be modified. Setting `inherit_tcr_brand: true` and providing `brand` in
   * the same request is not allowed.
   *
   * ## Payment Details
   *
   * Only `billing_model` changes billing. Switching to `profile` or
   * `profile_and_organization` requires `billing_contact`. It is validated for
   * compatibility but does not change the invoice recipient. A change of payer
   * returns `400` while the current payer has a negative balance. Sandbox checks
   * billing transitions only for an existing profile you administer in this
   * organization, and does not check the payer's balance: a change it accepts can
   * still return `400` live. A request with only `billing_contact` returns `400`. Do
   * not send `payment_details`: this route does not register a card. Manage payment
   * methods in the dashboard.
   *
   * ## Deprecated fields
   *
   * `sending_phone_number_profile_id` and `sending_whatsapp_number_profile_id` are
   * **accepted and ignored**. Sender borrowing is gone: a profile cannot send from
   * another profile's number, because two profiles behind one sender makes an
   * inbound reply and a delivery receipt ambiguous about whose they are.
   *
   * Neither field counts as a change. Sending only retired fields returns `400`.
   * Both read back as `null`.
   *
   * Give the profile a sender of its own instead — `POST /v3/channels/sms` or
   * `POST /v3/channels/whatsapp`, sent with the `x-profile-id` header naming it.
   *
   * @deprecated
   */
  update(
    profileID: string,
    params: ProfileUpdateParams,
    options?: RequestOptions,
  ): APIPromise<APIResponseOfProfileDetail> {
    const { 'Idempotency-Key': idempotencyKey, 'x-profile-id': xProfileID, ...body } = params;
    return this._client.patch(path`/v3/profiles/${profileID}`, {
      body,
      ...options,
      headers: buildHeaders([
        {
          ...(idempotencyKey != null ? { 'Idempotency-Key': idempotencyKey } : undefined),
          ...(xProfileID != null ? { 'x-profile-id': xProfileID } : undefined),
        },
        options?.headers,
      ]),
    });
  }

  /**
   * **Deprecated.** This endpoint is replaced by `/v3/sender-profiles` and will be
   * removed in a future release. New integrations should use `/v3/sender-profiles`,
   * which models a profile's markets, compliance, brand, campaigns and billing
   * explicitly.
   *
   * Retrieves all sender profiles within an organization, including brand
   * information for each profile. Profiles represent different brands, departments,
   * or use cases within an organization, each with their own messaging
   * configuration. When authenticated as a specific sender profile, only that
   * profile is returned.
   *
   * @deprecated
   */
  list(
    params: ProfileListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<APIResponseOfProfilesList> {
    const { 'x-profile-id': xProfileID } = params ?? {};
    return this._client.get('/v3/profiles', {
      ...options,
      headers: buildHeaders([
        { ...(xProfileID != null ? { 'x-profile-id': xProfileID } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * **Deprecated.** This endpoint is replaced by `/v3/sender-profiles` and will be
   * removed in a future release. New integrations should use `/v3/sender-profiles`,
   * which models a profile's markets, compliance, brand, campaigns and billing
   * explicitly.
   *
   * Soft deletes a sender profile. The profile will be marked as deleted but data is
   * retained. Resource cleanup is best effort. Numbers may remain assigned. WhatsApp
   * deregistration is attempted only for the last live account using the number.
   * Requires admin role in the organization: a signed-in admin, or an API key issued
   * with the admin role.
   *
   * A number it holds that your WhatsApp Business Account still carries refuses the
   * delete with a `409 CONFLICT_012`, and nothing is deleted: the number would
   * return to our shared inventory while Meta still routes WhatsApp to it, and only
   * you can take it off the account — deregister **and** delete it in WhatsApp
   * Manager, then try again. A `409 CONFLICT_013` means the account could not be
   * read, so we cannot tell.
   *
   * @deprecated
   */
  delete(
    profileID: string,
    params: ProfileDeleteParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<void> {
    const { 'x-profile-id': xProfileID, ...body } = params ?? {};
    return this._client.delete(path`/v3/profiles/${profileID}`, {
      body,
      ...options,
      headers: buildHeaders([
        { Accept: '*/*', ...(xProfileID != null ? { 'x-profile-id': xProfileID } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * **Deprecated.** This endpoint is replaced by `/v3/sender-profiles` and will be
   * removed in a future release. New integrations should use `/v3/sender-profiles`,
   * which models a profile's markets, compliance, brand, campaigns and billing
   * explicitly.
   *
   * Checks setup prerequisites in order. A failure returns 400 at that step; correct
   * it and retry to check the remaining steps. An already onboarded profile that
   * passes the initial checks returns 200. Otherwise a successful request returns
   * 202 and starts background provisioning. Sent attempts to report the outcome to
   * `webHookUrl`. A 202 does not guarantee activation or callback delivery.
   *
   * Requires admin role: a signed-in admin, or an API key issued with the admin
   * role. The key can be the organization's or the profile's own, and its account
   * must be an admin or owner of the profile, or of the organization it belongs to.
   * The key a new profile is issued is a developer key and is refused.
   *
   * Live setup checks the following prerequisites. The last check applies only to
   * profiles that still need onboarding. Sandbox returns a simulated 202 after
   * access checks and skips provisioning.
   *
   * - Profile must have a name, short name, and description (short name max 50
   *   characters, description max 5000)
   * - webHookUrl must be supplied on the request
   * - A KYC form submission is required
   * - A brand is required, either on the profile or inherited from the parent
   *   organization
   * - TCR applications must have at least one campaign, own or inherited
   * - Main destinations outside the US must satisfy the applicable document groups
   * - TCR applications must state whether they inherit the organization's TCR brand
   *   and campaign
   *
   * Outcome:
   *
   * - Successful onboarding sets the profile's public status to `approved`. Check
   *   the brand, campaigns and channels separately for registration and
   *   availability.
   * - A profile can complete setup without WhatsApp.
   * - If the callback does not arrive, read the profile before retrying. A failed
   *   attempt can leave some setup steps complete.
   *
   * @deprecated
   */
  complete(
    profileID: string,
    params: ProfileCompleteParams,
    options?: RequestOptions,
  ): APIPromise<APIResponseOfProfileCompletionResult> {
    const { 'Idempotency-Key': idempotencyKey, 'x-profile-id': xProfileID, ...body } = params;
    return this._client.post(path`/v3/profiles/${profileID}/complete`, {
      body,
      ...options,
      headers: buildHeaders([
        {
          ...(idempotencyKey != null ? { 'Idempotency-Key': idempotencyKey } : undefined),
          ...(xProfileID != null ? { 'x-profile-id': xProfileID } : undefined),
        },
        options?.headers,
      ]),
    });
  }
}

/**
 * Standard API response envelope for all v3 endpoints
 */
export interface APIResponseOfProfileCompletionAccepted {
  /**
   * Response acknowledging that profile completion has been accepted and started in
   * the background. Live setup attempts to report its outcome to the supplied
   * webhook URL. Sandbox sends no callback.
   */
  data?: ProfileCompletionAccepted | null;

  /**
   * Error information
   */
  error?: WebhooksAPI.ErrorDetail | null;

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
export interface APIResponseOfProfileCompletionResult {
  /**
   * Response when a profile is already in the completed state and no further action
   * is taken.
   */
  data?: ProfileCompletionResult | null;

  /**
   * Error information
   */
  error?: WebhooksAPI.ErrorDetail | null;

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
export interface APIResponseOfProfileDetail {
  /**
   * Detailed profile response for v3 API
   */
  data?: ProfileDetail | null;

  /**
   * Error information
   */
  error?: WebhooksAPI.ErrorDetail | null;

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
export interface APIResponseOfProfilesList {
  /**
   * The profiles in the organization.
   */
  data?: ProfilesList | null;

  /**
   * Error information
   */
  error?: WebhooksAPI.ErrorDetail | null;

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
 * Billing contact info returned in profile responses
 */
export interface BillingContact {
  address?: string | null;

  email?: string | null;

  name?: string | null;

  phone?: string | null;
}

/**
 * Legacy contact validated on explicit profile billing selections at creation and
 * on switches to profile billing. Supplying a contact does not update invoice
 * delivery.
 */
export interface BillingContactInfo {
  /**
   * Required for validation. This legacy field does not change the invoice
   * recipient.
   */
  email: string;

  /**
   * Full name of the billing contact or company (required)
   */
  name: string;

  /**
   * Billing address (optional). Free-form text including street, city, state, postal
   * code, and country.
   */
  address?: string | null;

  /**
   * Phone number for the billing contact (optional)
   */
  phone?: string | null;
}

export interface BrandBusiness {
  /**
   * City
   */
  city?: string | null;

  /**
   * Country code (e.g., US, CA)
   */
  country?: string | null;

  /**
   * Country where the business is registered
   */
  country_of_registration?: string | null;

  /**
   * Business entity type
   */
  entity_type?: string | null;

  /**
   * Legal business name
   */
  legal_name?: string | null;

  /**
   * Postal/ZIP code
   */
  postal_code?: string | null;

  /**
   * State/province code
   */
  state?: string | null;

  /**
   * Street address
   */
  street?: string | null;

  /**
   * Tax ID/EIN number
   */
  tax_id?: string | null;

  /**
   * Type of tax ID (e.g., us_ein, ca_bn)
   */
  tax_id_type?: string | null;

  /**
   * Business website URL
   */
  url?: string | null;
}

/**
 * Business details and address for brand KYC
 */
export interface BrandBusinessInfo {
  /**
   * City
   */
  city?: string | null;

  /**
   * Country code (e.g., US, CA)
   */
  country?: string | null;

  /**
   * Country where the business is registered
   */
  countryOfRegistration?: string | null;

  entityType?: EntityType | null;

  /**
   * Legal business name
   */
  legalName?: string | null;

  /**
   * Postal/ZIP code
   */
  postalCode?: string | null;

  /**
   * State/province code
   */
  state?: string | null;

  /**
   * Street address
   */
  street?: string | null;

  /**
   * Tax ID/EIN number
   */
  taxId?: string | null;

  /**
   * Type of tax ID (e.g., us_ein, ca_bn)
   */
  taxIdType?: string | null;

  /**
   * Business website URL
   */
  url?: string | null;
}

export interface BrandCompliance {
  brand_relationship?: TcrBrandRelationship | null;

  /**
   * List of destination countries for messaging
   */
  destination_countries?: Array<DestinationCountry>;

  /**
   * Whether this is a TCR (Campaign Registry) application
   */
  is_tcr_application?: boolean;

  /**
   * Additional notes about the business or use case
   */
  notes?: string | null;

  /**
   * Phone number prefix for messaging (e.g., "+1")
   */
  phone_number_prefix?: string | null;

  /**
   * @deprecated Always null. The brand's free-text primary use case is no longer
   * stored: it reached neither TCR nor any decision, and its column is dropped with
   * no backfill, because the values were prose and the typed equivalent is the
   * campaign's MessagingUseCaseUS.
   *
   * Retained so existing v3 clients reading primary_use_case keep deserializing.
   * Unlike the profile sharing flags, which can answer false truthfully, there is no
   * value to report here — the field is present and empty rather than present and
   * wrong.
   */
  primary_use_case?: string | null;

  vertical?: TcrVertical | null;
}

/**
 * Compliance and TCR information for brand registration
 */
export interface BrandComplianceInfo {
  brandRelationship: TcrBrandRelationship;

  vertical: TcrVertical;

  /**
   * List of destination countries for messaging
   */
  destinationCountries?: Array<DestinationCountry> | null;

  /**
   * Whether this is a TCR (Campaign Registry) application
   */
  isTcrApplication?: boolean | null;

  /**
   * Additional notes about the business or use case
   */
  notes?: string | null;

  /**
   * Phone number prefix for messaging (e.g., "+1")
   */
  phoneNumberPrefix?: string | null;
}

export interface BrandContact {
  /**
   * Business/brand name
   */
  business_name?: string | null;

  /**
   * Contact email address
   */
  email?: string | null;

  /**
   * Primary contact name
   */
  name?: string;

  /**
   * Contact phone as submitted. No specific format is enforced.
   */
  phone?: string | null;

  /**
   * Contact phone country code (e.g., "1" for US)
   */
  phone_country_code?: string | null;

  /**
   * Contact's role in the business
   */
  role?: string | null;
}

/**
 * Contact information for brand KYC
 */
export interface BrandContactInfo {
  /**
   * Primary contact name (required)
   */
  name: string;

  /**
   * Business/brand name
   */
  businessName?: string | null;

  /**
   * Contact email address
   */
  email?: string | null;

  /**
   * Contact phone number in E.164 format
   */
  phone?: string | null;

  /**
   * Contact phone country code (e.g., "1" for US)
   */
  phoneCountryCode?: string | null;

  /**
   * Contact's role in the business
   */
  role?: string | null;
}

/**
 * Brand response with nested contact, business, and compliance sections — mirrors
 * the request structure.
 */
export interface BrandWithKYC {
  /**
   * Unique identifier for the brand
   */
  id?: string;

  /**
   * Business details and address information
   */
  business?: BrandBusiness | null;

  /**
   * Compliance and TCR-related information
   */
  compliance?: BrandCompliance | null;

  /**
   * Contact information for the brand
   */
  contact?: BrandContact | null;

  /**
   * When the brand was created
   */
  created_at?: string;

  /**
   * @deprecated Deprecated and scheduled for removal. Identifies the Campaign
   * Service Provider that registered the brand, which is Sent, so the value is the
   * same for every brand and every account. Nothing on your side can act on it and
   * there is no replacement. Stop reading it.
   */
  csp_id?: string | null;

  identity_status?: TcrBrandIdentityStatus | null;

  /**
   * Whether this brand is inherited from the parent organization
   */
  is_inherited?: boolean;

  status?: TcrBrandStatus | null;

  /**
   * When the brand was submitted to TCR
   */
  submitted_at?: string | null;

  /**
   * Whether this brand has been submitted to TCR
   */
  submitted_to_tcr?: boolean;

  /**
   * TCR brand ID (populated after TCR submission)
   */
  tcr_brand_id?: string | null;

  /**
   * Universal EIN from TCR
   */
  universal_ein?: string | null;

  /**
   * When the brand was last updated
   */
  updated_at?: string | null;
}

/**
 * Brand and KYC data grouped into contact, business, and compliance sections
 */
export interface BrandsBrandData {
  /**
   * Compliance and TCR information for brand registration
   */
  compliance: BrandComplianceInfo;

  /**
   * Contact information for brand KYC
   */
  contact: BrandContactInfo;

  /**
   * Business details and address for brand KYC
   */
  business?: BrandBusinessInfo | null;
}

export interface DestinationCountry {
  id?: string;

  isMain?: boolean;
}

export type EntityType = 'PRIVATE_PROFIT' | 'PUBLIC_PROFIT' | 'NON_PROFIT' | 'SOLE_PROPRIETOR' | 'GOVERNMENT';

export interface PaymentDetails {
  /**
   * Card number (digits only, 13–19 characters)
   */
  card_number: string;

  /**
   * Card security code (3–4 digits)
   */
  cvc: string;

  /**
   * Card expiry date in MM/YY format (e.g. "09/27")
   */
  expiry: string;

  /**
   * Billing ZIP / postal code associated with the card
   */
  zip_code: string;
}

/**
 * Response acknowledging that profile completion has been accepted and started in
 * the background. Live setup attempts to report its outcome to the supplied
 * webhook URL. Sandbox sends no callback.
 */
export interface ProfileCompletionAccepted {
  /**
   * Human-readable message describing the accepted state.
   */
  message?: string;
}

/**
 * Response when a profile is already in the completed state and no further action
 * is taken.
 */
export interface ProfileCompletionResult {
  /**
   * Human-readable message describing the result.
   */
  message?: string;

  /**
   * An already onboarded profile returns 200 with status approved. New background
   * work returns a separate 202 response.
   */
  status?: string;
}

/**
 * Detailed profile response for v3 API
 */
export interface ProfileDetail {
  /**
   * Profile unique identifier
   */
  id?: string;

  /**
   * @deprecated Always false. A profile no longer shares contacts with sibling
   * profiles — it sees only what it owns. Retained so existing v3 clients reading
   * allow_contact_sharing keep deserializing; it carries no information.
   */
  allow_contact_sharing?: boolean | null;

  /**
   * Whether number changes are allowed during onboarding. Populated on writes only.
   */
  allow_number_change_during_onboarding?: boolean | null;

  /**
   * @deprecated Always false. A profile no longer shares templates with sibling
   * profiles. Retained so existing v3 clients reading allow_template_sharing keep
   * deserializing; it carries no information.
   */
  allow_template_sharing?: boolean | null;

  /**
   * Billing contact info returned in profile responses
   */
  billing_contact?: BillingContact | null;

  /**
   * Billing model: profile, organization, or profile_and_organization
   */
  billing_model?: string;

  /**
   * Brand response with nested contact, business, and compliance sections — mirrors
   * the request structure.
   */
  brand?: BrandWithKYC | null;

  /**
   * When the profile was created
   */
  created_at?: string;

  /**
   * Profile description
   */
  description?: string | null;

  /**
   * Profile email (inherited from organization)
   */
  email?: string | null;

  /**
   * Profile icon URL
   */
  icon?: string | null;

  /**
   * @deprecated Always false. A profile no longer inherits its organization's
   * contacts. Retained so existing v3 clients reading inherit_contacts keep
   * deserializing; it carries no information.
   */
  inherit_contacts?: boolean | null;

  /**
   * Whether this profile inherits TCR brand from the organization
   */
  inherit_tcr_brand?: boolean;

  /**
   * Whether this profile inherits TCR campaign from the organization
   */
  inherit_tcr_campaign?: boolean;

  /**
   * @deprecated Always false. A profile no longer inherits its organization's
   * templates. Retained so existing v3 clients reading inherit_templates keep
   * deserializing; it carries no information.
   */
  inherit_templates?: boolean | null;

  /**
   * Profile name
   */
  name?: string;

  /**
   * Parent organization ID
   */
  organization_id?: string | null;

  /**
   * SMS number when available on create or update. Unset on list and detail reads.
   */
  sending_phone_number?: string | null;

  /**
   * @deprecated Deprecated. Always null. Sender borrowing is gone: a profile no
   * longer points at another profile for its SMS sender, and every profile owns the
   * sender it sends from.
   *
   * Kept on the wire, and never populated, because those are two different promises.
   * Removing the key changes the response's shape — a generated client loses the
   * property and stops compiling on the next regenerate, for a value that is now
   * null for every profile in existence. Keeping it null costs a key and breaks
   * nobody, and null is the honest answer rather than a placeholder: there is no
   * borrowing left to report.
   *
   * Nothing could populate it. Migration 260813161500 dropped the column and copied
   * each borrower its own channel-provider row; its Down() says outright that the
   * borrower-to-lender pairing is not recoverable. The only surviving trace is a
   * notes string on the copied row.
   */
  sending_phone_number_profile_id?: string | null;

  /**
   * @deprecated
   */
  sending_whatsapp_number_profile_id?: string | null;

  /**
   * Profile short name/abbreviation. 3–11 characters: letters, numbers, and spaces
   * only, with at least one letter.
   */
  short_name?: string | null;

  /**
   * Profile setup status: incomplete, processing, pending_review or approved.
   */
  status?: string;

  /**
   * When the profile was last updated
   */
  updated_at?: string | null;

  /**
   * WhatsApp Business Account ID on live creation with supplied credentials. Unset
   * on reads and updates.
   */
  waba_id?: string | null;

  /**
   * WhatsApp number when available on create or update. Unset on list and detail
   * reads.
   */
  whatsapp_phone_number?: string | null;
}

/**
 * The profiles in the organization.
 */
export interface ProfilesList {
  /**
   * Pagination metadata for list responses
   */
  pagination?: WebhooksAPI.PaginationMeta;

  /**
   * The profiles on this page.
   */
  profiles?: Array<ProfileDetail>;
}

export type TcrBrandIdentityStatus = 'SELF_DECLARED' | 'UNVERIFIED' | 'VERIFIED' | 'VETTED_VERIFIED';

export type TcrBrandRelationship =
  | 'BASIC_ACCOUNT'
  | 'MEDIUM_ACCOUNT'
  | 'LARGE_ACCOUNT'
  | 'SMALL_ACCOUNT'
  | 'KEY_ACCOUNT';

export type TcrBrandStatus = 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';

export type TcrCampaignStatus = 'SENT_CREATED' | 'ACTIVE' | 'EXPIRED';

export type TcrVertical =
  | 'PROFESSIONAL'
  | 'REAL_ESTATE'
  | 'HEALTHCARE'
  | 'HUMAN_RESOURCES'
  | 'ENERGY'
  | 'ENTERTAINMENT'
  | 'RETAIL'
  | 'TRANSPORTATION'
  | 'AGRICULTURE'
  | 'INSURANCE'
  | 'POSTAL'
  | 'EDUCATION'
  | 'HOSPITALITY'
  | 'FINANCIAL'
  | 'POLITICAL'
  | 'GAMBLING'
  | 'LEGAL'
  | 'CONSTRUCTION'
  | 'NGO'
  | 'MANUFACTURING'
  | 'GOVERNMENT'
  | 'TECHNOLOGY'
  | 'COMMUNICATION';

export interface ProfileCreateParams {
  /**
   * @deprecated Body param: Deprecated. Accepted and ignored. Contact and template
   * sharing between sender profiles is gone — a profile sees only what it owns, and
   * the organization still sees all of its profiles' contacts and templates through
   * read-time widening. The four columns behind these flags were dropped by
   * M260720120000.
   *
   * Bound rather than dropped so the properties survive on the wire and in a
   * generated client: an SDK that assigns them keeps compiling, which is the
   * compatibility this exists for. Deliberately not refused either — a 400 would
   * break an integration that is otherwise working, and the capability they ask for
   * is gone either way. Same rule as SendingPhoneNumberProfileId.
   *
   * The read is what makes this survivable: every profile reports all four as false,
   * so a caller that checks its own write can see it did not take. Requests carrying
   * one are logged, so we can tell when nobody sends them any more and the fields
   * can go for real.
   */
  allow_contact_sharing?: boolean | null;

  /**
   * @deprecated Body param
   */
  allow_template_sharing?: boolean | null;

  /**
   * Body param: Legacy contact validated on explicit profile billing selections at
   * creation and on switches to profile billing. Supplying a contact does not update
   * invoice delivery.
   */
  billing_contact?: BillingContactInfo | null;

  /**
   * Body param: Omission defaults to profile without requiring billing_contact.
   * Explicit profile or profile_and_organization requires billing_contact. Use
   * organization for organization billing.
   */
  billing_model?: string | null;

  /**
   * Body param: Brand and KYC data grouped into contact, business, and compliance
   * sections
   */
  brand?: BrandsBrandData | null;

  /**
   * Body param: Profile description (optional)
   */
  description?: string | null;

  /**
   * Body param: HTTP or HTTPS icon URL. On PATCH, an empty string clears it.
   */
  icon?: string | null;

  /**
   * @deprecated Body param
   */
  inherit_contacts?: boolean | null;

  /**
   * Body param: Whether this profile inherits TCR brand from organization (default:
   * false)
   */
  inherit_tcr_brand?: boolean | null;

  /**
   * Body param: Whether this profile inherits TCR campaign from organization
   * (default: false)
   */
  inherit_tcr_campaign?: boolean | null;

  /**
   * @deprecated Body param
   */
  inherit_templates?: boolean | null;

  /**
   * Body param: Profile name (required)
   */
  name?: string;

  /**
   * Body param: Deprecated. Omit this field. No card is registered or forwarded to a
   * payment processor.
   */
  payment_details?: PaymentDetails | null;

  /**
   * Body param: Set to true to simulate this change. Validation can read live data.
   * Rate limits and replay handling still apply.
   */
  sandbox?: boolean;

  /**
   * Body param: Profile short name/abbreviation (optional). Must be 3–11 characters,
   * contain only letters, numbers, and spaces, and include at least one letter.
   * Example: "SALES", "Mkt 2", "Support1".
   */
  short_name?: string | null;

  /**
   * Body param: Direct WhatsApp Business Account credentials for a profile. An
   * omitted account leaves WhatsApp unconfigured; it is never inherited. Credentials
   * must be obtained from Meta Business Manager by creating a System User with
   * whatsapp_business_messaging and whatsapp_business_management scopes.
   */
  whatsapp_business_account?: ProfileCreateParams.WhatsappBusinessAccount | null;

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

export namespace ProfileCreateParams {
  /**
   * Direct WhatsApp Business Account credentials for a profile. An omitted account
   * leaves WhatsApp unconfigured; it is never inherited. Credentials must be
   * obtained from Meta Business Manager by creating a System User with
   * whatsapp_business_messaging and whatsapp_business_management scopes.
   */
  export interface WhatsappBusinessAccount {
    /**
     * System User access token with whatsapp_business_messaging and
     * whatsapp_business_management permissions. This value is stored securely and
     * never returned in API responses.
     */
    access_token: string;

    /**
     * WhatsApp Business Account ID from Meta Business Manager
     */
    waba_id: string;

    /**
     * Phone Number ID of an existing number already registered under this WABA in Meta
     * Business Manager. Optional — when omitted, a number will be provisioned from our
     * pool and registered in the WABA during the onboarding flow. When provided, the
     * number must already exist in the WABA.
     */
    phone_number_id?: string | null;
  }
}

export interface ProfileRetrieveParams {
  /**
   * An organization can select one of its profiles. The caller's own UUID leaves
   * scope unchanged. A profile key cannot select another account.
   */
  'x-profile-id'?: string;
}

export interface ProfileUpdateParams {
  /**
   * @deprecated Body param: Deprecated. Accepted and ignored. Contact and template
   * sharing between sender profiles is gone — a profile sees only what it owns, and
   * the organization still sees all of its profiles' contacts and templates through
   * read-time widening. The four columns behind these flags were dropped by
   * M260720120000.
   *
   * Retired the same way as SendingPhoneNumberProfileId, and for the same reason:
   * the properties stay bound so an SDK that assigns them keeps compiling, and a 400
   * would break a working integration over a capability that is gone regardless.
   * Every profile reports all four as false, so a caller that checks its own write
   * can see it did not take.
   */
  allow_contact_sharing?: boolean | null;

  /**
   * Body param: Whether number changes are allowed during onboarding (optional)
   */
  allow_number_change_during_onboarding?: boolean | null;

  /**
   * @deprecated Body param
   */
  allow_template_sharing?: boolean | null;

  /**
   * Body param: Legacy contact validated on explicit profile billing selections at
   * creation and on switches to profile billing. Supplying a contact does not update
   * invoice delivery.
   */
  billing_contact?: BillingContactInfo | null;

  /**
   * Body param: Billing model: profile, organization, or profile_and_organization
   * (optional). Switching to either profile billing model requires billing_contact.
   *
   * - "organization": the organization's billing details are used; no profile-level
   *   billing info needed.
   * - "profile": the profile is billed independently.
   * - "profile_and_organization": the profile is billed first with the organization
   *   as fallback.
   */
  billing_model?: string | null;

  /**
   * Body param: Brand and KYC data grouped into contact, business, and compliance
   * sections
   */
  brand?: BrandsBrandData | null;

  /**
   * Body param: Profile description (optional)
   */
  description?: string | null;

  /**
   * Body param: HTTP or HTTPS icon URL. On PATCH, an empty string clears it.
   */
  icon?: string | null;

  /**
   * @deprecated Body param
   */
  inherit_contacts?: boolean | null;

  /**
   * Body param: Whether this profile inherits TCR brand from organization (optional)
   */
  inherit_tcr_brand?: boolean | null;

  /**
   * Body param: Whether this profile inherits TCR campaign from organization
   * (optional)
   */
  inherit_tcr_campaign?: boolean | null;

  /**
   * @deprecated Body param
   */
  inherit_templates?: boolean | null;

  /**
   * Body param: Profile name (optional)
   */
  name?: string | null;

  /**
   * Body param: Deprecated. Omit this field. No card is registered or forwarded to a
   * payment processor.
   */
  payment_details?: PaymentDetails | null;

  /**
   * Body param: Set to true to simulate this change. Validation can read live data.
   * Rate limits and replay handling still apply.
   */
  sandbox?: boolean;

  /**
   * Body param: Direct phone number for SMS sending (optional). Replace a US sender
   * with another US number. With no US sender, a first non-US assignment appears in
   * GET /v3/channels/sms and leaves the profile's US sending_phone_number null. An
   * empty string alongside another supported edit releases the current US sender.
   * Empty input alone returns 400. Omission, null and whitespace leave the number
   * unchanged.
   */
  sending_phone_number?: string | null;

  /**
   * @deprecated Body param: Deprecated. Accepted and ignored. Sender borrowing is
   * gone: a profile cannot send from another profile's SMS number. This field reads
   * back as null. A request with only retired fields returns 400.
   *
   * Give the profile a sender of its own instead: POST /v3/channels/sms with the
   * x-profile-id header naming it.
   */
  sending_phone_number_profile_id?: string | null;

  /**
   * @deprecated Body param
   */
  sending_whatsapp_number_profile_id?: string | null;

  /**
   * Body param: Set to an empty string to clear. Omit or send null to leave
   * unchanged. A new name must be 3–11 ASCII letters, digits and spaces, including
   * at least one letter. Whitespace alone is ignored.
   */
  short_name?: string | null;

  /**
   * Body param: Direct phone number for WhatsApp sending (optional). An empty string
   * clears it. The profile changes after the inventory transfer succeeds. A
   * replacement needs its own Meta registration before it can send.
   */
  whatsapp_phone_number?: string | null;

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

export interface ProfileListParams {
  /**
   * An organization can select one of its profiles. The caller's own UUID leaves
   * scope unchanged. A profile key cannot select another account.
   */
  'x-profile-id'?: string;
}

export interface ProfileDeleteParams {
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

export interface ProfileCompleteParams {
  /**
   * Body param: Public HTTPS callback. Local and private destinations, numeric host
   * shortcuts and restricted ports are rejected.
   */
  webHookUrl: string;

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

Profiles.Campaigns = Campaigns;

export declare namespace Profiles {
  export {
    type APIResponseOfProfileCompletionAccepted as APIResponseOfProfileCompletionAccepted,
    type APIResponseOfProfileCompletionResult as APIResponseOfProfileCompletionResult,
    type APIResponseOfProfileDetail as APIResponseOfProfileDetail,
    type APIResponseOfProfilesList as APIResponseOfProfilesList,
    type BillingContact as BillingContact,
    type BillingContactInfo as BillingContactInfo,
    type BrandBusiness as BrandBusiness,
    type BrandBusinessInfo as BrandBusinessInfo,
    type BrandCompliance as BrandCompliance,
    type BrandComplianceInfo as BrandComplianceInfo,
    type BrandContact as BrandContact,
    type BrandContactInfo as BrandContactInfo,
    type BrandWithKYC as BrandWithKYC,
    type BrandsBrandData as BrandsBrandData,
    type DestinationCountry as DestinationCountry,
    type EntityType as EntityType,
    type PaymentDetails as PaymentDetails,
    type ProfileCompletionAccepted as ProfileCompletionAccepted,
    type ProfileCompletionResult as ProfileCompletionResult,
    type ProfileDetail as ProfileDetail,
    type ProfilesList as ProfilesList,
    type TcrBrandIdentityStatus as TcrBrandIdentityStatus,
    type TcrBrandRelationship as TcrBrandRelationship,
    type TcrBrandStatus as TcrBrandStatus,
    type TcrCampaignStatus as TcrCampaignStatus,
    type TcrVertical as TcrVertical,
    type ProfileCreateParams as ProfileCreateParams,
    type ProfileRetrieveParams as ProfileRetrieveParams,
    type ProfileUpdateParams as ProfileUpdateParams,
    type ProfileListParams as ProfileListParams,
    type ProfileDeleteParams as ProfileDeleteParams,
    type ProfileCompleteParams as ProfileCompleteParams,
  };

  export {
    Campaigns as Campaigns,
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
    type CampaignDeleteParams as CampaignDeleteParams,
  };
}
