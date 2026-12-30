// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as WebhooksAPI from './webhooks';
import { APIPromise } from '../core/api-promise';
import { ContactsPage, type ContactsPageParams, PagePromise } from '../core/pagination';
import { buildHeaders } from '../internal/headers';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

/**
 * The people you message, and their channel identities.
 *
 * A contact holds one identity per channel — a phone number, a WhatsApp number — so routing can choose between them for the same person. Opt-out is recorded against the contact and honoured on every send, whichever channel it came through.
 *
 * `GET /v3/contacts/{id}/message-summary` is the per-contact view of what you have sent and what happened to it.
 */
export class Contacts extends APIResource {
  /**
   * Creates a new contact by phone number and associates it with the authenticated
   * customer.
   *
   * @example
   * ```ts
   * const apiResponseOfContact = await client.contacts.create({
   *   phone_number: '+1234567890',
   * });
   * ```
   */
  create(params: ContactCreateParams, options?: RequestOptions): APIPromise<APIResponseOfContact> {
    const { 'Idempotency-Key': idempotencyKey, 'x-profile-id': xProfileID, ...body } = params;
    return this._client.post('/v3/contacts', {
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
   * Retrieves a specific contact by their unique identifier. Returns detailed
   * contact information including phone formats, available channels, and opt-out
   * status.
   *
   * @example
   * ```ts
   * const apiResponseOfContact = await client.contacts.retrieve(
   *   '6ba7b810-9dad-11d1-80b4-00c04fd430c8',
   * );
   * ```
   */
  retrieve(
    id: string,
    params: ContactRetrieveParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<APIResponseOfContact> {
    const { 'x-profile-id': xProfileID } = params ?? {};
    return this._client.get(path`/v3/contacts/${id}`, {
      ...options,
      headers: buildHeaders([
        { ...(xProfileID != null ? { 'x-profile-id': xProfileID } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * Updates a contact's default channel and/or opt-out status.
   *
   * @example
   * ```ts
   * const apiResponseOfContact = await client.contacts.update(
   *   '6ba7b810-9dad-11d1-80b4-00c04fd430c8',
   * );
   * ```
   */
  update(
    id: string,
    params: ContactUpdateParams,
    options?: RequestOptions,
  ): APIPromise<APIResponseOfContact> {
    const { 'Idempotency-Key': idempotencyKey, 'x-profile-id': xProfileID, ...body } = params;
    return this._client.patch(path`/v3/contacts/${id}`, {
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
   * Lists contacts by search term, channel and the agent that created them. A
   * nonblank `phone` selects a single contact instead, bypassing those filters and
   * paging. An unmatched phone returns 404.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const contactResponse of client.contacts.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    params: ContactListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<ContactResponsesContactsPage, ContactResponse> {
    const { 'x-profile-id': xProfileID, ...query } = params ?? {};
    return this._client.getAPIList('/v3/contacts', ContactsPage<ContactResponse>, {
      query,
      ...options,
      headers: buildHeaders([
        { ...(xProfileID != null ? { 'x-profile-id': xProfileID } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * **Deprecated.** Use `PATCH /v3/contacts/{id}` with `{"opt_out": true}` instead,
   * and expect this to be removed in a future release. It still behaves exactly as
   * before, so nothing needs to change today.
   *
   * Opting out stops sends while keeping the contact visible. Deletion removes the
   * association. Sent retains opt-out history and restores the opt-out when the
   * contact is added again.
   *
   * Dissociates a contact from the authenticated customer.
   *
   * @deprecated
   */
  delete(
    id: string,
    params: ContactDeleteParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<void> {
    const { 'x-profile-id': xProfileID, ...body } = params ?? {};
    return this._client.delete(path`/v3/contacts/${id}`, {
      body,
      ...options,
      headers: buildHeaders([
        { Accept: '*/*', ...(xProfileID != null ? { 'x-profile-id': xProfileID } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * Returns counts, time bounds and channels. Per-channel percentages exclude
   * FILTERED, BLOCKED, SCHEDULED and CANCELLED from the denominator; counts and
   * channels include them. Success: SENT, DELIVERED or READ outbound, RECEIVED
   * inbound. Failure: FAILED.
   *
   * @example
   * ```ts
   * const apiResponseOfContactMessageSummary =
   *   await client.contacts.retrieveMessageSummary(
   *     '6ba7b810-9dad-11d1-80b4-00c04fd430c8',
   *   );
   * ```
   */
  retrieveMessageSummary(
    contactID: string,
    params: ContactRetrieveMessageSummaryParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<APIResponseOfContactMessageSummary> {
    const { 'x-profile-id': xProfileID } = params ?? {};
    return this._client.get(path`/v3/contacts/${contactID}/message-summary`, {
      ...options,
      headers: buildHeaders([
        { ...(xProfileID != null ? { 'x-profile-id': xProfileID } : undefined) },
        options?.headers,
      ]),
    });
  }
}

export type ContactResponsesContactsPage = ContactsPage<ContactResponse>;

/**
 * Standard API response envelope for all v3 endpoints
 */
export interface APIResponseOfContact {
  /**
   * Contact response for v3 API Uses snake_case for JSON property names
   */
  data?: ContactResponse | null;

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
export interface APIResponseOfContactMessageSummary {
  /**
   * The response data (null if error)
   */
  data?: ContactMessageSummary | null;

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
export interface APIResponseOfContactsList {
  /**
   * A paginated list of contacts.
   */
  data?: ContactsList | null;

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

export interface ChannelScore {
  channel?: string;

  /**
   * Percentage ending in FAILED. Excludes FILTERED, BLOCKED, SCHEDULED and CANCELLED
   * from the denominator.
   */
  fail_score?: number;

  /**
   * Percentage reaching SENT/DELIVERED/READ outbound or RECEIVED inbound. Excludes
   * FILTERED, BLOCKED, SCHEDULED and CANCELLED from the denominator.
   */
  success_score?: number;
}

export interface ContactMessageSummary {
  channel_scores?: Array<ChannelScore>;

  channels_used?: Array<string>;

  contact_id?: string;

  first_message_at?: string | null;

  last_message_at?: string | null;

  message_count?: number;
}

/**
 * Contact response for v3 API Uses snake_case for JSON property names
 */
export interface ContactResponse {
  /**
   * Unique identifier for the contact
   */
  id?: string;

  /**
   * Comma-separated list of available messaging channels (e.g., "sms,whatsapp")
   */
  available_channels?: string;

  /**
   * Country calling code (e.g., 1 for US/Canada)
   */
  country_code?: string;

  /**
   * When the contact was created
   */
  created_at?: string;

  /**
   * The agent that created this contact, or null when no agent is recorded, which
   * includes every contact from before this was recorded. Read-only.
   */
  created_by_agent_id?: string | null;

  /**
   * Which customer owns this — the key's own, or the profile named in x-profile-id.
   * Says whose resource this is, which the resource's own id does not.
   */
  customer_id?: string;

  /**
   * Default messaging channel to use (e.g., "sms" or "whatsapp")
   */
  default_channel?: string;

  /**
   * Phone number in E.164 format (e.g., +1234567890)
   */
  format_e164?: string;

  /**
   * Phone number in international format (e.g., +1 234-567-890)
   */
  format_international?: string;

  /**
   * Phone number in national format (e.g., (234) 567-890)
   */
  format_national?: string;

  /**
   * Phone number in RFC 3966 format (e.g., tel:+1-234-567-890)
   */
  format_rfc?: string;

  /**
   * @deprecated Always false. Contacts are no longer shared or inherited between
   * sender profiles — a profile sees only the contacts it owns. Retained so existing
   * v3 clients reading is_inherited keep deserializing; it carries no information.
   */
  is_inherited?: boolean;

  /**
   * Whether the contact has opted out of messaging. Single source of truth — opt-out
   * is per-contact, not per-channel.
   */
  opt_out?: boolean;

  /**
   * Stored numbers contain digits without the leading plus. Use format_e164 for the
   * plus-prefixed number. Sandbox creation echoes the supplied number and sandbox
   * updates use a sample number.
   */
  phone_number?: string;

  /**
   * ISO 3166-1 alpha-2 country code (e.g., US, CA, GB)
   */
  region_code?: string;

  /**
   * When the contact was last updated
   */
  updated_at?: string | null;
}

/**
 * A paginated list of contacts.
 */
export interface ContactsList {
  /**
   * The contacts on this page.
   */
  contacts?: Array<ContactResponse>;

  /**
   * Pagination metadata for list responses
   */
  pagination?: WebhooksAPI.PaginationMeta;
}

export interface ContactCreateParams {
  /**
   * Body param: Phone number of the contact to create
   */
  phone_number: string;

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

export interface ContactRetrieveParams {
  /**
   * An organization can select one of its profiles. The caller's own UUID leaves
   * scope unchanged. A profile key cannot select another account.
   */
  'x-profile-id'?: string;
}

export interface ContactUpdateParams {
  /**
   * Body param: Default messaging channel, such as sms, whatsapp or rcs. The channel
   * must be available for this contact.
   */
  default_channel?: string | null;

  /**
   * Body param: Whether the contact has opted out of messaging. Single source of
   * truth — opt-out is per-contact, not per-channel.
   */
  opt_out?: boolean | null;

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

export interface ContactListParams extends ContactsPageParams {
  /**
   * Query param: Optional channel filter (sms, whatsapp)
   */
  channel?: string | null;

  /**
   * Query param: Only contacts this agent created. Use `none` for contacts with no
   * agent recorded.
   */
  created_by_agent_id?: string | null;

  /**
   * Query param: Optional phone number filter (alternative to list view)
   */
  phone?: string | null;

  /**
   * Query param: Optional search term for filtering contacts
   */
  search?: string | null;

  /**
   * Header param: An organization can select one of its profiles. The caller's own
   * UUID leaves scope unchanged. A profile key cannot select another account.
   */
  'x-profile-id'?: string;
}

export interface ContactDeleteParams {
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

export interface ContactRetrieveMessageSummaryParams {
  /**
   * An organization can select one of its profiles. The caller's own UUID leaves
   * scope unchanged. A profile key cannot select another account.
   */
  'x-profile-id'?: string;
}

export declare namespace Contacts {
  export {
    type APIResponseOfContact as APIResponseOfContact,
    type APIResponseOfContactMessageSummary as APIResponseOfContactMessageSummary,
    type APIResponseOfContactsList as APIResponseOfContactsList,
    type ChannelScore as ChannelScore,
    type ContactMessageSummary as ContactMessageSummary,
    type ContactResponse as ContactResponse,
    type ContactsList as ContactsList,
    type ContactResponsesContactsPage as ContactResponsesContactsPage,
    type ContactCreateParams as ContactCreateParams,
    type ContactRetrieveParams as ContactRetrieveParams,
    type ContactUpdateParams as ContactUpdateParams,
    type ContactListParams as ContactListParams,
    type ContactDeleteParams as ContactDeleteParams,
    type ContactRetrieveMessageSummaryParams as ContactRetrieveMessageSummaryParams,
  };
}
