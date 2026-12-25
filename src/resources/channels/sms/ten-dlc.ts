// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as WebhooksAPI from '../../webhooks';
import * as MarketsAPI from '../markets';
import { APIPromise } from '../../../core/api-promise';
import { buildHeaders } from '../../../internal/headers';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

/**
 * The senders you send from, one per channel.
 *
 * **SMS is a list of markets**, each keyed by `(country, number_type)` — a customer can hold `us/10dlc` and `gb/alphanumeric` at once, so a market is addressed by the pair rather than by country alone. **WhatsApp and RCS are single**: a customer has one business account and one agent. **Voice is per number**: each number you hold can carry phone calls on its own (`POST /v3/channels/voice`), each with the callback URL Sent asks what to do with its calls, one of them is the default line for calls placed from your app, and voice tokens are minted with `POST /v3/voice/tokens`. Read your voice numbers with `GET /v3/channels/voice` and change one with `PATCH /v3/channels/voice/{number}`.
 *
 * ## Compliance lives on the market
 *
 * Adding a market records everything that market registers with, in its `compliance` object. Only **US `TEN_DLC`** registers with a regime — The Campaign Registry — and it is the only market whose compliance carries `brand` and `campaign`. Everywhere else compliance is documents, and many markets ask for none at all.
 *
 * `GET` and `PATCH` on a market return and accept the same shape, so what comes back can be sent back: an omitted key is left alone, and a key reported in `requirements` is the path into the body that clears it.
 *
 * Call `GET /v3/compliance/requirements` first — it answers what a market demands before you hold it, with a body you can fill in and post.
 */
export class TenDlc extends APIResource {
  /**
   * Registers **a new campaign** on the US `TEN_DLC` market you already hold — the
   * one market that registers campaigns. Use it when you want numbers for a
   * different use case than the market's existing campaign covers. The campaign is
   * filed under the brand the market files under — your organization's when you
   * inherit its identity.
   *
   * ## What to send
   *
   * The new campaign's fields, at the top level of the body: use cases, consent
   * narrative, daily volume, sample messages and keywords, under their keys
   * (`description`, `message_flow`, `use_cases`, `volume`, …). Send `volume` as a
   * positive whole number in a string, e.g. `"1000"`. Supply all required fields.
   * Errors name the rejected field. `id` and `inherit` are ignored.
   *
   * The identity is the market's and is not sent here. A market whose identity has
   * no registration yet, or one not yet submitted for review, is `400`.
   *
   * ## What happens
   *
   * The campaign is recorded and goes for review; it is not filed with The Campaign
   * Registry by this call. **It comes without numbers**: send its `id` from
   * `compliance.campaigns` to `POST /v3/channels/sms/{country}/{type}/numbers` to
   * give it some. **The campaign you already have, and its numbers, are not
   * touched** — including a campaign you run on from your organization.
   *
   * **Each accepted creation adds a new campaign**, charged on submission. Reuse an
   * `Idempotency-Key` to replay a stored success. If the outcome is unclear, check
   * the market before retrying.
   *
   * To change a campaign, use
   * `PATCH /v3/channels/sms/US/TEN_DLC/campaigns/{campaignId}`.
   * `PATCH /v3/channels/sms/US/TEN_DLC` changes brand fields, answers and documents.
   * It rejects `compliance.campaign` and `numbers` (`400`).
   *
   * Returns **the market**, in the shape `GET /v3/channels/sms/US/TEN_DLC` returns,
   * with `202`.
   *
   * @example
   * ```ts
   * const apiResponseOfChannelMarket =
   *   await client.channels.sms.tenDlc.addCampaign({
   *     description:
   *       'Appointment reminders for patients who opted in when booking.',
   *     help_keywords: 'HELP',
   *     help_message:
   *       'Example Clinic: Call +12125550100 for help. Reply STOP to opt out.',
   *     message_flow:
   *       'Patients opt in on the booking form by checking a consent box.',
   *     opt_in_keywords: 'START',
   *     opt_in_message:
   *       'Example Clinic: You are subscribed to reminders. Reply STOP to opt out.',
   *     opt_out_keywords: 'STOP',
   *     opt_out_message:
   *       'Example Clinic: You have unsubscribed from reminders.',
   *     privacy_policy_link: 'https://example.com/privacy',
   *     terms_and_conditions_link: 'https://example.com/terms',
   *     use_cases: [
   *       {
   *         sample_messages: [
   *           'Reminder: your appointment is tomorrow at 10:00. Reply STOP to opt out.',
   *         ],
   *         use_case: 'ACCOUNT_NOTIFICATION',
   *       },
   *     ],
   *     volume: '1000',
   *     'Idempotency-Key': 'req_abc123_retry1',
   *   });
   * ```
   */
  addCampaign(
    params: TenDlcAddCampaignParams,
    options?: RequestOptions,
  ): APIPromise<MarketsAPI.APIResponseOfChannelMarket> {
    const { 'Idempotency-Key': idempotencyKey, 'x-profile-id': xProfileID, ...body } = params;
    return this._client.post('/v3/channels/sms/US/TEN_DLC/campaigns', {
      body,
      ...options,
      headers: buildHeaders([
        {
          'Idempotency-Key': idempotencyKey,
          ...(xProfileID != null ? { 'x-profile-id': xProfileID } : undefined),
        },
        options?.headers,
      ]),
    });
  }

  /**
   * Every campaign your US `TEN_DLC` market registers, oldest first, each with its
   * `id`, where it stands and `inherit` (`true` for your organization's) beside its
   * fields — the list `GET /v3/channels/sms/US/TEN_DLC` reports under
   * `compliance.campaigns`. Add one with `POST` on this path, and change one of your
   * own with `PATCH /v3/channels/sms/US/TEN_DLC/campaigns/{id}`.
   *
   * Each campaign has a `status` of its own, so a market on several says which is
   * approved: `ACTIVE` once the carriers have elected it, `PENDING_REVIEW` until
   * then, `ACTION_NEEDED` when it came back for correction, `DECLINED` when the
   * carriers refused it, `INACTIVE` once it has ended. Why the market is held up is
   * the market's own `reason`, which names the campaign concerned. `status` is
   * read-only and ignored when the entry is sent back.
   *
   * A customer without a US `TEN_DLC` market is `404`.
   *
   * @example
   * ```ts
   * const response =
   *   await client.channels.sms.tenDlc.listCampaigns();
   * ```
   */
  listCampaigns(
    params: TenDlcListCampaignsParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<TenDlcListCampaignsResponse> {
    const { 'x-profile-id': xProfileID } = params ?? {};
    return this._client.get('/v3/channels/sms/US/TEN_DLC/campaigns', {
      ...options,
      headers: buildHeaders([
        { ...(xProfileID != null ? { 'x-profile-id': xProfileID } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * Changes **one campaign of your own** on the US `TEN_DLC` market, named by its
   * `id` in the market's `compliance.campaigns`.
   *
   * ## What to send
   *
   * The fields to change, at the top level of the body, under their keys
   * (`description`, `message_flow`, `use_cases`, `help_message`, …). A field you
   * leave out keeps its value, and a rejected one is keyed by its name. `id` and
   * `"inherit": false` are ignored, so an entry of `campaigns` can be sent as read;
   * `"inherit": true` is `400`, because this call changes a campaign's fields, not
   * whose campaign you run on. The campaign only: add numbers with
   * `POST /v3/channels/sms/US/TEN_DLC/numbers`, and change the brand or documents
   * with `PATCH /v3/channels/sms/US/TEN_DLC`.
   *
   * ## When it can be changed
   *
   * Until it is filed with The Campaign Registry, and again when we ask you to
   * correct it. That correction sends it back for review. A filed campaign is
   * otherwise `409`, and so is a change between low and high volume once it is
   * registered. A campaign you run on from your organization is `409` too: it is the
   * organization's to change. So is one out of service: expired, deactivated or
   * released.
   *
   * Returns **the market**, in the shape `GET /v3/channels/sms/US/TEN_DLC` returns.
   *
   * @example
   * ```ts
   * const apiResponseOfChannelMarket =
   *   await client.channels.sms.tenDlc.updateCampaign(
   *     '3f2a6c1e-8b4d-4e2a-9c7f-1d5b0a9e4c21',
   *   );
   * ```
   */
  updateCampaign(
    campaignID: string,
    params: TenDlcUpdateCampaignParams,
    options?: RequestOptions,
  ): APIPromise<MarketsAPI.APIResponseOfChannelMarket> {
    const { 'Idempotency-Key': idempotencyKey, 'x-profile-id': xProfileID, ...body } = params;
    return this._client.patch(path`/v3/channels/sms/US/TEN_DLC/campaigns/${campaignID}`, {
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

export interface TenDlcCampaignUseCase {
  /**
   * Sample messages. TCR sample1..sample5 for this use case. One to five, each 20 to
   * 1024 characters and carrying the brand name and an opt-out instruction. At most
   * five across the campaign, and at least two when a high-volume campaign has a
   * single use case.
   */
  sample_messages: Array<unknown>;

  /**
   * Use case. What this entry sends. MIXED and LOW_VOLUME are refused — volume
   * decides those.
   */
  use_case:
    | 'MARKETING'
    | 'ACCOUNT_NOTIFICATION'
    | 'CUSTOMER_CARE'
    | 'FRAUD_ALERT'
    | '2FA'
    | 'DELIVERY_NOTIFICATION'
    | 'SECURITY_ALERT'
    | 'M2M'
    | 'HIGHER_EDUCATION'
    | 'POLLING_VOTING'
    | 'PUBLIC_SERVICE_ANNOUNCEMENT';
}

/**
 * Standard API response envelope for all v3 endpoints
 */
export interface TenDlcListCampaignsResponse {
  /**
   * The response data (null if error)
   */
  data?: Array<{ [key: string]: unknown }> | null;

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

export interface TenDlcAddCampaignParams {
  /**
   * Body param: What this programme sends. TCR description: what recipients will get
   * and why, in a sentence. The only one of these TCR takes verbatim as a
   * description of the programme, which is why it is asked for rather than derived
   * from the customer's name.
   */
  description: string;

  /**
   * Body param: Help keywords. TCR helpKeywords, comma separated, e.g. HELP,INFO.
   */
  help_keywords: string;

  /**
   * Body param: Help reply. TCR helpMessage. Its presence is what sets
   * subscriberHelp.
   */
  help_message: string;

  /**
   * Body param: Consent narrative. TCR messageFlow: how recipients opt in, in prose.
   * Under 40 characters is refused, and carriers reject vague descriptions — say
   * where opt-in happens, that the box is unchecked by default, and that consent is
   * not a condition of purchase.
   */
  message_flow: string;

  /**
   * Body param: Opt-in keywords. TCR optinKeywords, comma separated, e.g. START,YES.
   */
  opt_in_keywords: string;

  /**
   * Body param: Opt-in confirmation. TCR optinMessage. Should state message
   * frequency and that rates may apply. Its presence is what sets subscriberOptin.
   */
  opt_in_message: string;

  /**
   * Body param: Opt-out keywords. TCR optoutKeywords, comma separated. STOP, END,
   * CANCEL, UNSUBSCRIBE and QUIT are honoured regardless of what is declared.
   */
  opt_out_keywords: string;

  /**
   * Body param: Opt-out confirmation. TCR optoutMessage. Its presence is what sets
   * subscriberOptout.
   */
  opt_out_message: string;

  /**
   * Body param: Privacy policy URL. TCR privacyPolicyLink.
   */
  privacy_policy_link: string;

  /**
   * Body param: Terms and conditions URL. TCR termsAndConditionsLink.
   */
  terms_and_conditions_link: string;

  /**
   * Body param: Use cases. What the campaign sends, and an example of each. One to
   * five entries; how they register is decided by volume, never declared.
   */
  use_cases: Array<TenDlcCampaignUseCase>;

  /**
   * Body param: Expected daily volume. Required for a new campaign. Send the
   * expected messages per day as a positive whole number in a string, e.g. "1000".
   * Omit on a partial update to keep the stored value. Below 2000 messages per day
   * the campaign registers as LOW_VOLUME. At or above that threshold the standard
   * tier applies: a single use case or MIXED. Submission to TCR locks the volume
   * tier.
   */
  volume: string;

  /**
   * Header param: Use a fresh key per operation. Use 1–255 letters, decimal digits,
   * hyphens or underscores (ASCII recommended; the server also accepts Unicode
   * letters and decimal digits in a single UTF-16 unit). Other keys are ignored.
   * Eligible stored successes replay for 24 hours; see Idempotency.
   */
  'Idempotency-Key': string;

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

export interface TenDlcListCampaignsParams {
  /**
   * An organization can select one of its profiles. The caller's own UUID leaves
   * scope unchanged. A profile key cannot select another account.
   */
  'x-profile-id'?: string;
}

export interface TenDlcUpdateCampaignParams {
  /**
   * Body param: What this programme sends. TCR description: what recipients will get
   * and why, in a sentence. The only one of these TCR takes verbatim as a
   * description of the programme, which is why it is asked for rather than derived
   * from the customer's name.
   */
  description?: string;

  /**
   * Body param: Help keywords. TCR helpKeywords, comma separated, e.g. HELP,INFO.
   */
  help_keywords?: string;

  /**
   * Body param: Help reply. TCR helpMessage. Its presence is what sets
   * subscriberHelp.
   */
  help_message?: string;

  /**
   * Body param: Consent narrative. TCR messageFlow: how recipients opt in, in prose.
   * Under 40 characters is refused, and carriers reject vague descriptions — say
   * where opt-in happens, that the box is unchecked by default, and that consent is
   * not a condition of purchase.
   */
  message_flow?: string;

  /**
   * Body param: Opt-in keywords. TCR optinKeywords, comma separated, e.g. START,YES.
   */
  opt_in_keywords?: string;

  /**
   * Body param: Opt-in confirmation. TCR optinMessage. Should state message
   * frequency and that rates may apply. Its presence is what sets subscriberOptin.
   */
  opt_in_message?: string;

  /**
   * Body param: Opt-out keywords. TCR optoutKeywords, comma separated. STOP, END,
   * CANCEL, UNSUBSCRIBE and QUIT are honoured regardless of what is declared.
   */
  opt_out_keywords?: string;

  /**
   * Body param: Opt-out confirmation. TCR optoutMessage. Its presence is what sets
   * subscriberOptout.
   */
  opt_out_message?: string;

  /**
   * Body param: Privacy policy URL. TCR privacyPolicyLink.
   */
  privacy_policy_link?: string;

  /**
   * Body param: Set to true to simulate this change. Validation can read live data.
   * Rate limits and replay handling still apply.
   */
  sandbox?: boolean;

  /**
   * Body param: Terms and conditions URL. TCR termsAndConditionsLink.
   */
  terms_and_conditions_link?: string;

  /**
   * Body param: Use cases. What the campaign sends, and an example of each. One to
   * five entries; how they register is decided by volume, never declared.
   */
  use_cases?: Array<TenDlcCampaignUseCase>;

  /**
   * Body param: Expected daily volume. Required for a new campaign. Send the
   * expected messages per day as a positive whole number in a string, e.g. "1000".
   * Omit on a partial update to keep the stored value. Below 2000 messages per day
   * the campaign registers as LOW_VOLUME. At or above that threshold the standard
   * tier applies: a single use case or MIXED. Submission to TCR locks the volume
   * tier.
   */
  volume?: string;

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

export declare namespace TenDlc {
  export {
    type TenDlcCampaignUseCase as TenDlcCampaignUseCase,
    type TenDlcListCampaignsResponse as TenDlcListCampaignsResponse,
    type TenDlcAddCampaignParams as TenDlcAddCampaignParams,
    type TenDlcListCampaignsParams as TenDlcListCampaignsParams,
    type TenDlcUpdateCampaignParams as TenDlcUpdateCampaignParams,
  };
}
