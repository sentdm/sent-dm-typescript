// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as NumbersAPI from './numbers';
import * as WebhooksAPI from './webhooks';
import { APIPromise } from '../core/api-promise';
import { buildHeaders } from '../internal/headers';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

/**
 * What a phone number actually is, before you send to it.
 *
 * A lookup returns the number's country, line type and carrier, which is what decides whether it is reachable on a channel and what it costs. Worth doing on import rather than on send: a landline in a contact list is a message that can never be delivered.
 */
export class Numbers extends APIResource {
  /**
   * Looks up a normalized phone number. Available fields depend on the provider: a
   * carrier name can be available without line type, porting or VoIP data. The
   * internal fallback can create an index contact and seed channel records for a new
   * number, returning 200 with number, validity, line type and country code when
   * available.
   *
   * @example
   * ```ts
   * const apiResponseOfNumberLookupResult =
   *   await client.numbers.lookup('+12025551234');
   * ```
   */
  lookup(phoneNumber: string, params: NumberLookupParams | null | undefined = {}, options?: RequestOptions): APIPromise<APIResponseOfNumberLookupResult> {
    const { 'x-profile-id': xProfileID } = params ?? {}
    return this._client.get(path`/v3/numbers/lookup/${phoneNumber}`, { ...options, headers: buildHeaders([{...(xProfileID != null ? { 'x-profile-id': xProfileID } : undefined)}, options?.headers]) });
  }
}

/**
 * Standard API response envelope for all v3 endpoints
 */
export interface APIResponseOfNumberLookupResult {
  /**
   * The response data (null if error)
   */
  data?: NumberLookupResult | unknown | null;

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

export interface NumberLookupResult {
  carrier_name?: string | null;

  country_code?: string | null;

  is_ported?: boolean | null;

  is_valid?: boolean;

  is_voip?: boolean | null;

  line_type?: string | null;

  mobile_country_code?: string | null;

  mobile_network_code?: string | null;

  phone_number?: string;
}

export interface NumberLookupParams {
  /**
   * An organization can select one of its profiles. The caller's own UUID leaves
   * scope unchanged. A profile key cannot select another account.
   */
  'x-profile-id'?: string;
}

export declare namespace Numbers {
  export {
    type APIResponseOfNumberLookupResult as APIResponseOfNumberLookupResult,
    type NumberLookupResult as NumberLookupResult,
    type NumberLookupParams as NumberLookupParams
  };
}
