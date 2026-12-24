// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as WebhooksAPI from '../webhooks';
import { APIPromise } from '../../core/api-promise';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';

/**
 * Phone calls from the numbers you hold, driven by your own callback URL.
 *
 * `POST /v3/channels/voice` enables a number for calls, with the callback URL Sent asks what to do with each call on it, and `POST /v3/voice/tokens` mints a short-lived token that lets a user of your app place and receive calls as that number. When a call arrives or a caller presses a key, a signed question is POSTed to the callback URL and the answer decides the call; `POST /v3/channels/voice/{number}/test` checks the URL answers the way we need before a real call reaches it, and `POST /v3/channels/voice/{number}/rotate-secret` replaces the signing secret. The call events themselves (`call.completed` and the rest) arrive through your webhooks.
 *
 * Every call is a record under `/v3/voice/calls`: read it, list its recordings once one is ready, hang it up, start or stop recording, and add, mute or remove conference participants while it is live. A leg to a phone number runs for at most what your balance affords at the destination's rate.
 *
 * **Voice agents.** `POST /v3/voice/agents` creates an agent that answers calls through the Sent Voice Gateway: `session_type` says whether Sent carries the call as text (speech recognised and spoken for the agent) or as audio, `websocket_url` is where the gateway dials the agent for each call (leave it out and the agent dials in with your API key), and `tools`, `transfer_targets`, `fallback` and `limits` say what it may do on a call. The agent's `signing_secret` is shown on create and on `POST /v3/voice/agents/{id}/rotate-secret` only. Voices and languages for text sessions come from `GET /v3/voice/voices`. A number takes calls to an agent once it is bound to it on `/v3/channels/voice`.
 */
export class Tokens extends APIResource {
  /**
   * Mints a short-lived token for one of your app users. Call this from your backend
   * and return the token to your app, which passes it to the voice client SDK to
   * register. The identity is bound to the given number, or to your default app-call
   * number when omitted, and calls placed by that identity are routed through the
   * bound number. Minting again re-binds the identity, so an identity can move
   * between numbers. Live tokens are never stored for replay. A retry can mint a new
   * token. Sandbox responses can be replayed.
   *
   * @example
   * ```ts
   * const apiResponseOfVoiceToken =
   *   await client.voice.tokens.create();
   * ```
   */
  create(params: TokenCreateParams, options?: RequestOptions): APIPromise<APIResponseOfVoiceToken> {
    const { 'Idempotency-Key': idempotencyKey, 'x-profile-id': xProfileID, ...body } = params;
    return this._client.post('/v3/voice/tokens', {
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
export interface APIResponseOfVoiceToken {
  /**
   * A short-lived token your app passes to the voice client SDK to register
   */
  data?: VoiceToken | null;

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
 * A short-lived token your app passes to the voice client SDK to register
 */
export interface VoiceToken {
  /**
   * The signed token. Hand it to the client SDK unchanged. Treat it as opaque: read
   * the identity, number, and expiry from this response, not from the token.
   */
  token?: string;

  /**
   * When the token expires (UTC)
   */
  expires_at?: string;

  /**
   * The identity the token was minted for
   */
  identity?: string;

  /**
   * The phone number this identity is now bound to, in E.164 format
   */
  number?: string;
}

export interface TokenCreateParams {
  /**
   * Body param: Your identifier for the app user, such as an agent or account id.
   * Letters, digits, hyphens and underscores only, up to 200 characters.
   */
  identity?: string;

  /**
   * Body param: One of your voice-enabled phone numbers in E.164 format. Calls
   * placed by this identity are routed through that number. Omit to use your default
   * app-call number.
   */
  number?: string | null;

  /**
   * Body param: Set to true to simulate this change. Validation can read live data.
   * Rate limits and replay handling still apply.
   */
  sandbox?: boolean;

  /**
   * Body param: Token lifetime in seconds. Defaults to 600 and cannot exceed 3600.
   */
  ttl?: number | null;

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

export declare namespace Tokens {
  export {
    type APIResponseOfVoiceToken as APIResponseOfVoiceToken,
    type VoiceToken as VoiceToken,
    type TokenCreateParams as TokenCreateParams,
  };
}
