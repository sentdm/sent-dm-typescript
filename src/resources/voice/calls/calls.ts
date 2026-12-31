// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as WebhooksAPI from '../../webhooks';
import * as ParticipantsAPI from './participants';
import {
  APIResponseOfListOfCallParticipant,
  CallParticipant,
  CallParticipantTarget,
  ParticipantAddParams,
  ParticipantListParams,
  ParticipantRemoveAllParams,
  ParticipantRemoveParams,
  ParticipantUpdateParams,
  Participants,
} from './participants';
import { APIPromise } from '../../../core/api-promise';
import { CallsPage, type CallsPageParams, PagePromise } from '../../../core/pagination';
import { buildHeaders } from '../../../internal/headers';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

/**
 * Phone calls from the numbers you hold, driven by your own callback URL.
 *
 * `POST /v3/channels/voice` enables a number for calls, with the callback URL Sent asks what to do with each call on it, and `POST /v3/voice/tokens` mints a short-lived token that lets a user of your app place and receive calls as that number. When a call arrives or a caller presses a key, a signed question is POSTed to the callback URL and the answer decides the call; `POST /v3/channels/voice/{number}/test` checks the URL answers the way we need before a real call reaches it, and `POST /v3/channels/voice/{number}/rotate-secret` replaces the signing secret. The call events themselves (`call.completed` and the rest) arrive through your webhooks.
 *
 * Every call is a record under `/v3/voice/calls`: read it, list its recordings once one is ready, hang it up, start or stop recording, and add, mute or remove conference participants while it is live. A leg to a phone number runs for at most what your balance affords at the destination's rate.
 *
 * **Voice agents.** `POST /v3/voice/agents` creates an agent that answers calls through the Sent Voice Gateway: `session_type` says whether Sent carries the call as text (speech recognised and spoken for the agent) or as audio, `websocket_url` is where the gateway dials the agent for each call (leave it out and the agent dials in with your API key), and `tools`, `transfer_targets`, `fallback` and `limits` say what it may do on a call. The agent's `signing_secret` is shown on create and on `POST /v3/voice/agents/{id}/rotate-secret` only. Voices and languages for text sessions come from `GET /v3/voice/voices`. A number takes calls to an agent once it is bound to it on `/v3/channels/voice`.
 */
export class Calls extends APIResource {
  participants: ParticipantsAPI.Participants = new ParticipantsAPI.Participants(this._client);

  /**
   * Retrieves one of your calls by id: the parties, the owning number, the phone
   * number the call was connected to and the caller id it showed, the current status
   * with its failure reason, duration, price with the billed legs and what each
   * cost, recording availability, and a timeline of when the call entered each
   * status.
   *
   * @example
   * ```ts
   * const apiResponseOfCall = await client.voice.calls.retrieve(
   *   'call_9f2ab000-0000-4000-8000-000000000001',
   * );
   * ```
   */
  retrieve(
    id: string,
    params: CallRetrieveParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<APIResponseOfCall> {
    const { 'x-profile-id': xProfileID } = params ?? {};
    return this._client.get(path`/v3/voice/calls/${id}`, {
      ...options,
      headers: buildHeaders([
        { ...(xProfileID != null ? { 'x-profile-id': xProfileID } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * Retrieves a paginated list of your calls, most recent first. Filter by
   * direction, status, the owning number, the mode (inapp, or agent for calls your
   * voice agents answered), the agent that answered, and the time the call started
   * (from and to are inclusive). Each call carries the phone number it was connected
   * to, the caller id it showed, and the billed legs with what each cost. Use the
   * call webhooks for real-time updates; this list is for looking calls up
   * afterwards.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const call of client.voice.calls.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    params: CallListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<CallsCallsPage, Call> {
    const { 'x-profile-id': xProfileID, ...query } = params ?? {};
    return this._client.getAPIList('/v3/voice/calls', CallsPage<Call>, {
      query,
      ...options,
      headers: buildHeaders([
        { ...(xProfileID != null ? { 'x-profile-id': xProfileID } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * Ends one of your live calls. The call then ends the way any other call does once
   * the disconnect is reported: an answered call as COMPLETED with call.completed, a
   * call still ringing as NO_ANSWER, REJECTED or FAILED with call.failed. A call
   * that has already ended answers 409, as do a call with no phone leg, such as one
   * between two app users, and a call one of your voice agents answers.
   *
   * @example
   * ```ts
   * await client.voice.calls.hangup(
   *   'call_9f2ab000-0000-4000-8000-000000000001',
   * );
   * ```
   */
  hangup(id: string, params: CallHangupParams, options?: RequestOptions): APIPromise<void> {
    const { 'Idempotency-Key': idempotencyKey, 'x-profile-id': xProfileID, ...body } = params;
    return this._client.post(path`/v3/voice/calls/${id}/hangup`, {
      body,
      ...options,
      headers: buildHeaders([
        {
          Accept: '*/*',
          ...(idempotencyKey != null ? { 'Idempotency-Key': idempotencyKey } : undefined),
          ...(xProfileID != null ? { 'x-profile-id': xProfileID } : undefined),
        },
        options?.headers,
      ]),
    });
  }

  /**
   * Returns pre-signed links to the recordings of one of your calls, each valid
   * until its url_expires_at. A recording appears once the call was recorded, by a
   * connect answer with record set, a startRecording instruction or the recordings
   * command, and the call.recording_ready webhook has been sent; until then, and for
   * a call that was never recorded, the list is empty. A call recorded more than
   * once lists every recording, oldest first, each under the recording_id its
   * call.recording_ready webhook carried.
   *
   * @example
   * ```ts
   * const apiResponseOfCallRecordings =
   *   await client.voice.calls.listRecordings(
   *     'call_9f2ab000-0000-4000-8000-000000000001',
   *   );
   * ```
   */
  listRecordings(
    id: string,
    params: CallListRecordingsParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<APIResponseOfCallRecordings> {
    const { 'x-profile-id': xProfileID } = params ?? {};
    return this._client.get(path`/v3/voice/calls/${id}/recordings`, {
      ...options,
      headers: buildHeaders([
        { ...(xProfileID != null ? { 'x-profile-id': xProfileID } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * Starts or stops recording one of your live calls. Use start to begin recording
   * mid-call, or stop to end a recording, whether it was started here or by a
   * connect answer with record set. A call that has already ended answers 409, as do
   * a call with no phone leg, such as one between two app users, and a call one of
   * your voice agents answers, neither of which can be recorded this way.
   *
   * @example
   * ```ts
   * await client.voice.calls.record(
   *   'call_9f2ab000-0000-4000-8000-000000000001',
   * );
   * ```
   */
  record(id: string, params: CallRecordParams, options?: RequestOptions): APIPromise<void> {
    const { 'Idempotency-Key': idempotencyKey, 'x-profile-id': xProfileID, ...body } = params;
    return this._client.post(path`/v3/voice/calls/${id}/recordings`, {
      body,
      ...options,
      headers: buildHeaders([
        {
          Accept: '*/*',
          ...(idempotencyKey != null ? { 'Idempotency-Key': idempotencyKey } : undefined),
          ...(xProfileID != null ? { 'x-profile-id': xProfileID } : undefined),
        },
        options?.headers,
      ]),
    });
  }
}

export type CallsCallsPage = CallsPage<Call>;

/**
 * Standard API response envelope for all v3 endpoints
 */
export interface APIResponseOfCall {
  /**
   * A call record
   */
  data?: Call | null;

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
export interface APIResponseOfCallRecordings {
  /**
   * The recordings of a call, each as a short-lived download link
   */
  data?: CallRecordings | null;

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
export interface APIResponseOfCallsList {
  /**
   * Paginated list of calls
   */
  data?: CallsList | null;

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
 * A call record
 */
export interface Call {
  /**
   * The call id, the same one carried by the call.request question and every call
   * webhook
   */
  id?: string;

  /**
   * The voice agent that answered the call, such as
   * agent_9f2ab000-0000-4000-8000-000000000001. Null for an inapp call
   */
  agent_id?: string | null;

  /**
   * When the call was answered (UTC). Null until then, and always null for a call
   * between two of your app users
   */
  answered_at?: string | null;

  /**
   * The caller id shown on the phone leg, in E.164 format: the one your answer
   * chose, which may be the number that called, or the owning number when it chose
   * none. Null for a call with no phone leg
   */
  caller_id_used?: string | null;

  /**
   * The phone number the call was connected to, in E.164 format: the number your
   * answer dialed, or the fallback number a call to one of your voice agents
   * reached. Null when the call was not connected to a phone number
   */
  connected_number?: string | null;

  /**
   * outbound for a call placed from your app, inbound for a call to one of your
   * numbers
   */
  direction?: string;

  /**
   * Billable duration in seconds. Null while the call is live
   */
  duration_seconds?: number | null;

  /**
   * When the call ended (UTC). Null while the call is live
   */
  ended_at?: string | null;

  /**
   * Why the call did not complete: callback_timeout, invalid_answer,
   * insufficient_balance, payment_method_missing, destination_blocked,
   * callback_not_configured, concurrent_call_limit, rejected, no_answer, or for an
   * agent call agent_busy, agent_unreachable or caller_excluded (every agent on the
   * number excludes the caller's country). Null while the call is live, when it
   * completed, and when it failed without a recorded reason.
   */
  failure_reason?: string | null;

  /**
   * One end of a call
   */
  from?: CallParty;

  /**
   * The legs the price covers, one entry per billed leg, each with its own cost: a
   * call your answer connected to a phone number ran the caller's leg to your number
   * and the leg to the connected number at once, and both are billed. Null until the
   * call has been priced
   */
  legs?: Array<CallLeg> | null;

  /**
   * The calling mode: inapp for a call between people in your app and phone numbers,
   * routed by your number's callback URL; agent for a call one of your voice agents
   * answered
   */
  mode?: string;

  /**
   * Your number that owns the call, in E.164 format: the dialed number for an
   * inbound call, the caller's bound number for a call placed from your app
   */
  number?: string;

  /**
   * What the call cost. Null until it has been priced
   */
  price?: number | null;

  /**
   * True once a recording of the call is available
   */
  recording_available?: boolean;

  /**
   * When the call was placed (UTC)
   */
  started_at?: string;

  /**
   * INITIATED, RINGING, ANSWERED, COMPLETED, FAILED, NO_ANSWER or REJECTED
   */
  status?: string;

  /**
   * When the call entered each status, oldest first. Only returned when reading one
   * call
   */
  timeline?: Array<CallTimelineEntry> | null;

  /**
   * One end of a call
   */
  to?: CallParty;
}

/**
 * One leg of a call the price covers
 */
export interface CallLeg {
  /**
   * The whole minutes the leg was billed for
   */
  billed_minutes?: number;

  /**
   * What the leg cost, in the same unit as the call's price
   */
  cost?: number;

  /**
   * The currency of the cost: USD
   */
  currency?: string;

  /**
   * inbound for the caller's leg (to your number, or from your app user on a call to
   * a phone), outbound for a leg placed on your behalf
   */
  direction?: string;

  /**
   * The phone number the leg reached, in E.164 format: your number for the inbound
   * leg, the number dialed for an outbound one. Null for a leg to or from one of
   * your app users, or to a room
   */
  number?: string | null;
}

/**
 * One end of a call
 */
export interface CallParty {
  /**
   * user for one of your app users, number for a phone number, conference for a
   * room, anonymous for a caller who withheld their number
   */
  kind?: string;

  /**
   * The app user's identity, the phone number in E.164 format, or the room name.
   * Null when the kind is anonymous
   */
  value?: string | null;
}

/**
 * A short-lived link to a call recording
 */
export interface CallRecording {
  /**
   * A pre-signed link that downloads the recording as an MP3 file. Anyone holding it
   * can download the recording until it expires
   */
  download_url?: string;

  /**
   * The recording's id, the one the call.recording_ready webhook announced it under
   */
  recording_id?: string;

  /**
   * When the link stops working (UTC). Request the recordings again for a fresh link
   */
  url_expires_at?: string;
}

/**
 * The recordings of a call, each as a short-lived download link
 */
export interface CallRecordings {
  /**
   * Every recording of the call, oldest first. Empty until the first
   * call.recording_ready webhook has been sent, and for a call that was never
   * recorded
   */
  recordings?: Array<CallRecording>;
}

/**
 * When a call entered a status
 */
export interface CallTimelineEntry {
  /**
   * INITIATED, RINGING, ANSWERED, COMPLETED, FAILED, NO_ANSWER or REJECTED
   */
  status?: string;

  /**
   * When the call entered this status (UTC)
   */
  timestamp?: string;
}

/**
 * Paginated list of calls
 */
export interface CallsList {
  /**
   * The calls on this page, most recent first
   */
  calls?: Array<Call>;

  /**
   * Pagination metadata for list responses
   */
  pagination?: WebhooksAPI.PaginationMeta;
}

export interface CallRetrieveParams {
  /**
   * An organization can select one of its profiles. The caller's own UUID leaves
   * scope unchanged. A profile key cannot select another account.
   */
  'x-profile-id'?: string;
}

export interface CallListParams extends CallsPageParams {
  /**
   * Query param: Optional filter on the voice agent that answered the call, such as
   * agent_9f2ab000-0000-4000-8000-000000000001
   */
  agent_id?: string | null;

  /**
   * Query param: Filter by direction: outbound, inbound. Trimmed and matched
   * ignoring case.
   */
  direction?: string | null;

  /**
   * Query param: Only calls started at or after this time (ISO 8601)
   */
  from?: string | null;

  /**
   * Query param: Filter by mode: inapp, agent. Trimmed and matched ignoring case.
   */
  mode?: string | null;

  /**
   * Query param: Optional filter on the number that owns the call, one of your
   * voice-enabled numbers in E.164 format
   */
  number?: string | null;

  /**
   * Query param: Filter by status: INITIATED, RINGING, ANSWERED, COMPLETED, FAILED,
   * NO_ANSWER, REJECTED. Trimmed and matched ignoring case.
   */
  status?: string | null;

  /**
   * Query param: Only calls started at or before this time (ISO 8601)
   */
  to?: string | null;

  /**
   * Header param: An organization can select one of its profiles. The caller's own
   * UUID leaves scope unchanged. A profile key cannot select another account.
   */
  'x-profile-id'?: string;
}

export interface CallHangupParams {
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

export interface CallListRecordingsParams {
  /**
   * An organization can select one of its profiles. The caller's own UUID leaves
   * scope unchanged. A profile key cannot select another account.
   */
  'x-profile-id'?: string;
}

export interface CallRecordParams {
  /**
   * Body param: start or stop, trimmed and matched ignoring case.
   */
  action?: string;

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

Calls.Participants = Participants;

export declare namespace Calls {
  export {
    type APIResponseOfCall as APIResponseOfCall,
    type APIResponseOfCallRecordings as APIResponseOfCallRecordings,
    type APIResponseOfCallsList as APIResponseOfCallsList,
    type Call as Call,
    type CallLeg as CallLeg,
    type CallParty as CallParty,
    type CallRecording as CallRecording,
    type CallRecordings as CallRecordings,
    type CallTimelineEntry as CallTimelineEntry,
    type CallsList as CallsList,
    type CallsCallsPage as CallsCallsPage,
    type CallRetrieveParams as CallRetrieveParams,
    type CallListParams as CallListParams,
    type CallHangupParams as CallHangupParams,
    type CallListRecordingsParams as CallListRecordingsParams,
    type CallRecordParams as CallRecordParams,
  };

  export {
    Participants as Participants,
    type APIResponseOfListOfCallParticipant as APIResponseOfListOfCallParticipant,
    type CallParticipant as CallParticipant,
    type CallParticipantTarget as CallParticipantTarget,
    type ParticipantUpdateParams as ParticipantUpdateParams,
    type ParticipantListParams as ParticipantListParams,
    type ParticipantAddParams as ParticipantAddParams,
    type ParticipantRemoveParams as ParticipantRemoveParams,
    type ParticipantRemoveAllParams as ParticipantRemoveAllParams,
  };
}
