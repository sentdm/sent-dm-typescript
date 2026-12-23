// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as WebhooksAPI from '../../webhooks';
import * as CallsAPI from './calls';
import { APIPromise } from '../../../core/api-promise';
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
export class Participants extends APIResource {
  /**
   * Mutes or unmutes one participant of the conference room a live call is in, named
   * by the participant's own call id from the participants list: send muted true to
   * silence them, muted false to let them be heard again. Muting a participant who
   * is already muted succeeds, as does unmuting one who is not. A participant who is
   * not in this call's room answers 404. A call that has ended answers 409, as does
   * a call that is not in a conference.
   *
   * @example
   * ```ts
   * await client.voice.calls.participants.update(
   *   'call_9f2ab000-0000-4000-8000-000000000002',
   *   { id: 'call_9f2ab000-0000-4000-8000-000000000001' },
   * );
   * ```
   */
  update(participantID: string, params: ParticipantUpdateParams, options?: RequestOptions): APIPromise<void> {
    const { id, 'Idempotency-Key': idempotencyKey, 'x-profile-id': xProfileID, ...body } = params;
    return this._client.patch(path`/v3/voice/calls/${id}/participants/${participantID}`, {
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
   * Lists who is in the conference room one of your live calls is in: each
   * participant's own call id, who they are, whether the room mutes them, and how
   * long they have been connected. The call itself is one of the participants. Use a
   * participant's id to mute or remove them; it is also a call id, so GET
   * /v3/voice/calls/{id} accepts it. A call that has ended answers 409, as does a
   * call that is not in a conference.
   *
   * @example
   * ```ts
   * const apiResponseOfListOfCallParticipant =
   *   await client.voice.calls.participants.list(
   *     'call_9f2ab000-0000-4000-8000-000000000001',
   *   );
   * ```
   */
  list(
    id: string,
    params: ParticipantListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<APIResponseOfListOfCallParticipant> {
    const { 'x-profile-id': xProfileID } = params ?? {};
    return this._client.get(path`/v3/voice/calls/${id}/participants`, {
      ...options,
      headers: buildHeaders([
        { ...(xProfileID != null ? { 'x-profile-id': xProfileID } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * Dials one of your app users or a phone number into a call that is in a
   * conference room, and answers with the participant's own call record. Use
   * `DELETE /v3/voice/calls/{id}/participants/{participantId}` to remove an app
   * user. Hangup returns 409 for a participant without a phone leg. Every
   * participant needs a payment method on file and a positive balance. A phone
   * participant is called from caller_id, which must be one of your numbers, or from
   * the call's owning number when omitted, and needs a destination you may call.
   * Only a call your answer connected to a conference can take participants: a call
   * connected to a user or a number answers 409.
   *
   * @example
   * ```ts
   * const apiResponseOfCall =
   *   await client.voice.calls.participants.add(
   *     'call_9f2ab000-0000-4000-8000-000000000001',
   *   );
   * ```
   */
  add(
    id: string,
    params: ParticipantAddParams,
    options?: RequestOptions,
  ): APIPromise<CallsAPI.APIResponseOfCall> {
    const { 'Idempotency-Key': idempotencyKey, 'x-profile-id': xProfileID, ...body } = params;
    return this._client.post(path`/v3/voice/calls/${id}/participants`, {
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
   * Removes one participant from the conference room a live call is in, named by the
   * participant's own call id from the participants list. Their leg ends and is
   * reported through call.completed like any other call; everyone else stays
   * connected. A participant who is not in this call's room answers 404. A call that
   * has ended answers 409, as does a call that is not in a conference.
   *
   * @example
   * ```ts
   * await client.voice.calls.participants.remove(
   *   'call_9f2ab000-0000-4000-8000-000000000002',
   *   { id: 'call_9f2ab000-0000-4000-8000-000000000001' },
   * );
   * ```
   */
  remove(participantID: string, params: ParticipantRemoveParams, options?: RequestOptions): APIPromise<void> {
    const { id, 'x-profile-id': xProfileID, ...body } = params;
    return this._client.delete(path`/v3/voice/calls/${id}/participants/${participantID}`, {
      body,
      ...options,
      headers: buildHeaders([
        { Accept: '*/*', ...(xProfileID != null ? { 'x-profile-id': xProfileID } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * Removes every participant from the conference room a live call is in, the call
   * itself included. Every leg ends and is reported through call.completed like any
   * other call. A room that is already empty answers 204 as well. A call that has
   * ended answers 409, as does a call that is not in a conference.
   *
   * @example
   * ```ts
   * await client.voice.calls.participants.removeAll(
   *   'call_9f2ab000-0000-4000-8000-000000000001',
   * );
   * ```
   */
  removeAll(
    id: string,
    params: ParticipantRemoveAllParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<void> {
    const { 'x-profile-id': xProfileID, ...body } = params ?? {};
    return this._client.delete(path`/v3/voice/calls/${id}/participants`, {
      body,
      ...options,
      headers: buildHeaders([
        { Accept: '*/*', ...(xProfileID != null ? { 'x-profile-id': xProfileID } : undefined) },
        options?.headers,
      ]),
    });
  }
}

/**
 * Standard API response envelope for all v3 endpoints
 */
export interface APIResponseOfListOfCallParticipant {
  /**
   * The response data (null if error)
   */
  data?: Array<CallParticipant> | null;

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
 * A participant of a conference call
 */
export interface CallParticipant {
  /**
   * The participant's own call id: what the mute and remove endpoints take, and what
   * GET /v3/voice/calls/{id} accepts
   */
  id?: string;

  /**
   * How long the participant has been connected to the room, in seconds
   */
  duration_seconds?: number;

  /**
   * user for one of your app users, number for a phone number, anonymous for a
   * caller who withheld their number
   */
  kind?: string;

  /**
   * True while the room mutes this participant
   */
  muted?: boolean;

  /**
   * The app user's identity or the phone number in E.164 format. Null when the kind
   * is anonymous
   */
  value?: string | null;
}

/**
 * A participant to add to a call
 */
export interface CallParticipantTarget {
  /**
   * user for one of your app users, number for a phone number
   */
  kind?: string;

  /**
   * For user, an identity matching ^[A-Za-z0-9_-]{1,200}$. For number, an E.164
   * phone number.
   */
  value?: string;
}

export interface ParticipantUpdateParams {
  /**
   * Path param: The call id from the route, as carried by call webhooks and the
   * calls list, for example call_9f2ab000-0000-4000-8000-000000000001
   */
  id: string;

  /**
   * Body param: true to mute the participant, false to unmute them
   */
  muted?: boolean;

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

export interface ParticipantListParams {
  /**
   * An organization can select one of its profiles. The caller's own UUID leaves
   * scope unchanged. A profile key cannot select another account.
   */
  'x-profile-id'?: string;
}

export interface ParticipantAddParams {
  /**
   * Body param: The number shown to a phone participant as the caller, in E.164
   * format. Must be one of your numbers. The call's owning number when omitted
   */
  caller_id?: string | null;

  /**
   * Body param: Set to true to simulate this change. Validation can read live data.
   * Rate limits and replay handling still apply.
   */
  sandbox?: boolean;

  /**
   * Body param: A participant to add to a call
   */
  to?: CallParticipantTarget;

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

export interface ParticipantRemoveParams {
  /**
   * Path param: The call id from the route, as carried by call webhooks and the
   * calls list, for example call_9f2ab000-0000-4000-8000-000000000001
   */
  id: string;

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

export interface ParticipantRemoveAllParams {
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

export declare namespace Participants {
  export {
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
