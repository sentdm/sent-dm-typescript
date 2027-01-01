// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as SMSAPI from './channels/sms/sms';
import { APIPromise } from '../core/api-promise';
import {
  PagePromise,
  WebhookEventsPage,
  type WebhookEventsPageParams,
  WebhooksPage,
  type WebhooksPageParams,
} from '../core/pagination';
import { buildHeaders } from '../internal/headers';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

/**
 * Delivery reports and inbound messages, pushed to you.
 *
 * Subscribe an endpoint to the event types you care about — `GET /v3/webhooks/event-types` lists them — and we POST each one as it happens, retrying on failure. Polling `GET /v3/messages/{id}` works and does not scale.
 *
 * **Verify the signature.** Every delivery is signed with your endpoint's secret; an unverified endpoint is one anybody can post to. `rotate-secret` replaces it, `test` sends a specimen event, and `GET /v3/webhooks/{id}/events` shows what we tried to deliver and what your endpoint answered — which is the first place to look when something appears to be missing.
 */
export class Webhooks extends APIResource {
  /**
   * Creates a new webhook endpoint for the authenticated customer. Deliveries are
   * signed with the webhook-id, webhook-timestamp and webhook-signature headers and
   * retried on a fixed schedule. sender_profile, retry_count and timeout_seconds are
   * accepted and ignored; an organization's webhook reaches its sender profiles
   * through is_inheritable.
   *
   * @example
   * ```ts
   * const apiResponseWebhook = await client.webhooks.create();
   * ```
   */
  create(params: WebhookCreateParams, options?: RequestOptions): APIPromise<APIResponseWebhook> {
    const { 'Idempotency-Key': idempotencyKey, 'x-profile-id': xProfileID, ...body } = params;
    return this._client.post('/v3/webhooks', {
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
   * Retrieves a single webhook by ID for the authenticated customer.
   *
   * @example
   * ```ts
   * const apiResponseWebhook = await client.webhooks.retrieve(
   *   'd4f5a6b7-c8d9-4e0f-a1b2-c3d4e5f6a7b8',
   * );
   * ```
   */
  retrieve(
    id: string,
    params: WebhookRetrieveParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<APIResponseWebhook> {
    const { 'x-profile-id': xProfileID } = params ?? {};
    return this._client.get(path`/v3/webhooks/${id}`, {
      ...options,
      headers: buildHeaders([
        { ...(xProfileID != null ? { 'x-profile-id': xProfileID } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * Updates an existing webhook for the authenticated customer. sender_profile,
   * retry_count and timeout_seconds are accepted and ignored: a webhook reaches
   * sender profiles through is_inheritable, and deliveries are retried on a fixed
   * schedule.
   *
   * @example
   * ```ts
   * const apiResponseWebhook = await client.webhooks.update(
   *   'd4f5a6b7-c8d9-4e0f-a1b2-c3d4e5f6a7b8',
   * );
   * ```
   */
  update(id: string, params: WebhookUpdateParams, options?: RequestOptions): APIPromise<APIResponseWebhook> {
    const { 'Idempotency-Key': idempotencyKey, 'x-profile-id': xProfileID, ...body } = params;
    return this._client.put(path`/v3/webhooks/${id}`, {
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
   * Retrieves a paginated list of webhooks for the authenticated customer.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const webhookResponse of client.webhooks.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    params: WebhookListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<WebhookResponsesWebhooksPage, WebhookResponse> {
    const { 'x-profile-id': xProfileID, ...query } = params ?? {};
    return this._client.getAPIList('/v3/webhooks', WebhooksPage<WebhookResponse>, {
      query,
      ...options,
      headers: buildHeaders([
        { ...(xProfileID != null ? { 'x-profile-id': xProfileID } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * Deletes a webhook you own. Omit the body for a live deletion. Set
   * `sandbox: true` in an application/json body or use `?sandbox=true` to simulate.
   * True in either place prevents deletion and returns 204 with `X-Sandbox: true`.
   * Malformed JSON, unsupported body types and invalid or repeated sandbox query
   * values are refused. Inherited webhooks return 409 CONFLICT_016. Use the owning
   * organization's credentials.
   *
   * @example
   * ```ts
   * await client.webhooks.delete(
   *   'd4f5a6b7-c8d9-4e0f-a1b2-c3d4e5f6a7b8',
   * );
   * ```
   */
  delete(
    id: string,
    params: WebhookDeleteParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<void> {
    const { 'x-profile-id': xProfileID, ...body } = params ?? {};
    return this._client.delete(path`/v3/webhooks/${id}`, {
      body,
      ...options,
      headers: buildHeaders([
        { Accept: '*/*', ...(xProfileID != null ? { 'x-profile-id': xProfileID } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * Retrieves all available webhook event types that can be subscribed to.
   *
   * @example
   * ```ts
   * const apiResponseOfWebhookEventTypesList =
   *   await client.webhooks.listEventTypes();
   * ```
   */
  listEventTypes(
    params: WebhookListEventTypesParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<APIResponseOfWebhookEventTypesList> {
    const { 'x-profile-id': xProfileID } = params ?? {};
    return this._client.get('/v3/webhooks/event-types', {
      ...options,
      headers: buildHeaders([
        { ...(xProfileID != null ? { 'x-profile-id': xProfileID } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * Pages through a window of up to 1,000 delivery events. Totals and `has_more`
   * refer to that window. `event_data` can be null if the payload is no longer
   * available. For an inheritable webhook, the organization can distinguish profiles
   * by `payload.account_id`. Each profile sees only its own events.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const webhookDelivery of client.webhooks.listEvents(
   *   'd4f5a6b7-c8d9-4e0f-a1b2-c3d4e5f6a7b8',
   * )) {
   *   // ...
   * }
   * ```
   */
  listEvents(
    id: string,
    params: WebhookListEventsParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<WebhookDeliveriesWebhookEventsPage, WebhookDelivery> {
    const { 'x-profile-id': xProfileID, ...query } = params ?? {};
    return this._client.getAPIList(path`/v3/webhooks/${id}/events`, WebhookEventsPage<WebhookDelivery>, {
      query,
      ...options,
      headers: buildHeaders([
        { ...(xProfileID != null ? { 'x-profile-id': xProfileID } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * Generates a new signing secret for a webhook you own. Update your receiver
   * promptly and allow both secrets during the transition. Inherited webhooks return
   * 409 CONFLICT_016. Use the owning organization's credentials.
   *
   * @example
   * ```ts
   * const apiResponseOfWebhookSecret =
   *   await client.webhooks.rotateSecret(
   *     'd4f5a6b7-c8d9-4e0f-a1b2-c3d4e5f6a7b8',
   *   );
   * ```
   */
  rotateSecret(
    id: string,
    params: WebhookRotateSecretParams,
    options?: RequestOptions,
  ): APIPromise<APIResponseOfWebhookSecret> {
    const { 'Idempotency-Key': idempotencyKey, 'x-profile-id': xProfileID, ...body } = params;
    return this._client.post(path`/v3/webhooks/${id}/rotate-secret`, {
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
   * Sends a test event to the specified webhook endpoint to verify connectivity. A
   * version 1 webhook is tested at once and the answer says whether it was
   * delivered; a version 2 webhook's test is queued and delivered right after, and
   * the answer says it was queued.
   *
   * @example
   * ```ts
   * const apiResponseOfWebhookTest = await client.webhooks.test(
   *   'd4f5a6b7-c8d9-4e0f-a1b2-c3d4e5f6a7b8',
   * );
   * ```
   */
  test(
    id: string,
    params: WebhookTestParams,
    options?: RequestOptions,
  ): APIPromise<APIResponseOfWebhookTest> {
    const { 'Idempotency-Key': idempotencyKey, 'x-profile-id': xProfileID, ...body } = params;
    return this._client.post(path`/v3/webhooks/${id}/test`, {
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
   * Activates or deactivates a webhook you own. Inherited webhooks return 409
   * CONFLICT_016. Use the owning organization's credentials.
   *
   * @example
   * ```ts
   * const apiResponseWebhook =
   *   await client.webhooks.toggleStatus(
   *     'd4f5a6b7-c8d9-4e0f-a1b2-c3d4e5f6a7b8',
   *   );
   * ```
   */
  toggleStatus(
    id: string,
    params: WebhookToggleStatusParams,
    options?: RequestOptions,
  ): APIPromise<APIResponseWebhook> {
    const { 'Idempotency-Key': idempotencyKey, 'x-profile-id': xProfileID, ...body } = params;
    return this._client.patch(path`/v3/webhooks/${id}/toggle-status`, {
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

export type WebhookResponsesWebhooksPage = WebhooksPage<WebhookResponse>;

export type WebhookDeliveriesWebhookEventsPage = WebhookEventsPage<WebhookDelivery>;

/**
 * The envelope Sent POSTs to a subscribed webhook endpoint. Every event shares
 * this shape and varies only in Payload.
 */
export interface AgentEvent {
  /**
   * The specific event within the family, for example message.delivered,
   * message.received or contact.opt_out. Absent on events that have no subtype, so
   * treat it as optional.
   */
  event?: string | null;

  /**
   * The event family, for example message, templates or contact. Route on this
   * first, then on event for the specific change.
   */
  field?: string;

  /**
   * Body of an agent.\* webhook (Sent Agents). The event is the agent service's own
   * record, forwarded without renaming: EventId is its id, so a subscriber can
   * dedupe a redelivery.
   */
  payload?: AgentEventPayload | null;

  /**
   * Groups every delivery that came from one action, so a subscriber can batch
   * without the feed having to send an aggregate event that averages several states.
   * Omitted on families that do not set it.
   */
  request_id?: string | null;

  /**
   * When Sent emitted the event, in UTC (yyyy-MM-ddTHH:mm:ssZ). This is the emission
   * time, not the time the underlying change happened. Use the timestamp inside the
   * payload for the latter.
   */
  timestamp?: string;
}

/**
 * Body of an agent.\* webhook (Sent Agents). The event is the agent service's own
 * record, forwarded without renaming: EventId is its id, so a subscriber can
 * dedupe a redelivery.
 */
export interface AgentEventPayload {
  /**
   * The agent service's event id. The same event is never delivered under two ids.
   */
  event_id: string;

  /**
   * When the agent service recorded it, UTC, to the millisecond.
   */
  occurred_at: string;

  /**
   * The sender profile the agent runs on.
   */
  account_id?: string;

  /**
   * Who caused it: system, the agent service's customer, or an approver.
   */
  actor?: string | null;

  /**
   * The agent.
   */
  agent_id?: string;

  /**
   * The agent's name, as it is listed. Absent for an agent services no longer holds.
   */
  agent_name?: string | null;

  /**
   * The version of the agent the event is of: the one its conversation runs, or the
   * active one for an event of the agent itself. Absent when the agent service does
   * not say it.
   */
  agent_version?: number | null;

  /**
   * The contact of that conversation; absent on agent-level events.
   */
  contact_id?: string | null;

  /**
   * The contact's phone number, in E.164, so a receiver knows who the event is about
   * without asking for the contact. Read from the account's contacts as the webhook
   * is built: the agent service's own record names a contact by id only. Absent on
   * agent-level events, and for a contact the account no longer holds.
   */
  contact_phone_number?: string | null;

  /**
   * Event fields. For a pending plan decision with an ID, Sent can add the
   * decision's reasoning.
   */
  data?: unknown;

  /**
   * The conversation (agent × contact) the event belongs to; absent on agent-level
   * events.
   */
  instance_id?: string | null;

  /**
   * Where the event stands among the agent's events: a number that grows with each,
   * so two events of the same second are put in order by it. Not a count: there are
   * gaps between an agent's own. Absent from an agent service that does not say it.
   */
  sequence?: number | null;
}

/**
 * Request and response metadata
 */
export interface APIMeta {
  /**
   * Unique identifier for this request (for tracing and support)
   */
  request_id?: string;

  /**
   * Server timestamp when the response was generated
   */
  timestamp?: string;

  /**
   * API version used for this request
   */
  version?: string;
}

/**
 * Standard API response envelope for all v3 endpoints
 */
export interface APIResponseOfWebhookEventTypesList {
  /**
   * The webhook event types a customer can subscribe to.
   */
  data?: WebhookEventTypesList | null;

  /**
   * Error information
   */
  error?: ErrorDetail | null;

  /**
   * Request and response metadata
   */
  meta?: APIMeta;

  /**
   * Indicates whether the request was successful
   */
  success?: boolean;
}

/**
 * Standard API response envelope for all v3 endpoints
 */
export interface APIResponseOfWebhookEventsList {
  /**
   * A paginated list of webhook delivery records.
   */
  data?: WebhookEventsList | null;

  /**
   * Error information
   */
  error?: ErrorDetail | null;

  /**
   * Request and response metadata
   */
  meta?: APIMeta;

  /**
   * Indicates whether the request was successful
   */
  success?: boolean;
}

/**
 * Standard API response envelope for all v3 endpoints
 */
export interface APIResponseOfWebhookSecret {
  /**
   * The response data (null if error)
   */
  data?: WebhookSecret | null;

  /**
   * Error information
   */
  error?: ErrorDetail | null;

  /**
   * Request and response metadata
   */
  meta?: APIMeta;

  /**
   * Indicates whether the request was successful
   */
  success?: boolean;
}

/**
 * Standard API response envelope for all v3 endpoints
 */
export interface APIResponseOfWebhookTest {
  /**
   * The response data (null if error)
   */
  data?: WebhookTest | null;

  /**
   * Error information
   */
  error?: ErrorDetail | null;

  /**
   * Request and response metadata
   */
  meta?: APIMeta;

  /**
   * Indicates whether the request was successful
   */
  success?: boolean;
}

/**
 * Standard API response envelope for all v3 endpoints
 */
export interface APIResponseOfWebhooksList {
  /**
   * A paginated list of webhooks.
   */
  data?: WebhooksList | null;

  /**
   * Error information
   */
  error?: ErrorDetail | null;

  /**
   * Request and response metadata
   */
  meta?: APIMeta;

  /**
   * Indicates whether the request was successful
   */
  success?: boolean;
}

/**
 * Standard API response envelope for all v3 endpoints
 */
export interface APIResponseWebhook {
  /**
   * The response data (null if error)
   */
  data?: WebhookResponse | null;

  /**
   * Error information
   */
  error?: ErrorDetail | null;

  /**
   * Request and response metadata
   */
  meta?: APIMeta;

  /**
   * Indicates whether the request was successful
   */
  success?: boolean;
}

/**
 * The envelope Sent POSTs to a subscribed webhook endpoint. Every event shares
 * this shape and varies only in Payload.
 */
export interface CallEvent {
  /**
   * The specific event within the family, for example message.delivered,
   * message.received or contact.opt_out. Absent on events that have no subtype, so
   * treat it as optional.
   */
  event?: string | null;

  /**
   * The event family, for example message, templates or contact. Route on this
   * first, then on event for the specific change.
   */
  field?: string;

  /**
   * Body of a call.initiated, call.answered, call.agent_connected, call.completed,
   * call.failed or call.recording_ready event. Which of them occurred is the
   * envelope's event.
   *
   * Shaped like the message, inbound, template and channel payloads: account_id
   * names the account the event is about, channel names the channel, and updated_at
   * is when the change happened on the call, in the same yyyy-MM-ddTHH:mm:ssZ form.
   * Every event says how the call is handled in mode, and an agent call names its
   * agent in agent_id. duration_seconds and price are added on call.completed,
   * reason on call.failed and recording_id on call.recording_ready; each is omitted
   * rather than sent as null when it does not apply.
   *
   * Casing is snake_case because these ride the same webhook stream customers
   * already parse message_id from; the question/answer contract is a separate
   * surface and stays camelCase. Nothing here is provider-shaped: no provider call
   * id, no namespaced identity.
   */
  payload?: CallEventPayload | null;

  /**
   * Groups every delivery that came from one action, so a subscriber can batch
   * without the feed having to send an aggregate event that averages several states.
   * Omitted on families that do not set it.
   */
  request_id?: string | null;

  /**
   * When Sent emitted the event, in UTC (yyyy-MM-ddTHH:mm:ssZ). This is the emission
   * time, not the time the underlying change happened. Use the timestamp inside the
   * payload for the latter.
   */
  timestamp?: string;
}

/**
 * Body of a call.initiated, call.answered, call.agent_connected, call.completed,
 * call.failed or call.recording_ready event. Which of them occurred is the
 * envelope's event.
 *
 * Shaped like the message, inbound, template and channel payloads: account_id
 * names the account the event is about, channel names the channel, and updated_at
 * is when the change happened on the call, in the same yyyy-MM-ddTHH:mm:ssZ form.
 * Every event says how the call is handled in mode, and an agent call names its
 * agent in agent_id. duration_seconds and price are added on call.completed,
 * reason on call.failed and recording_id on call.recording_ready; each is omitted
 * rather than sent as null when it does not apply.
 *
 * Casing is snake_case because these ride the same webhook stream customers
 * already parse message_id from; the question/answer contract is a separate
 * surface and stays camelCase. Nothing here is provider-shaped: no provider call
 * id, no namespaced identity.
 */
export interface CallEventPayload {
  /**
   * Sent's call id, the same one the customer saw on the first question.
   */
  call_id: string;

  /**
   * The account the call belongs to: the key's own customer, or the sender profile
   * it acted as.
   */
  account_id?: string;

  /**
   * The voice agent that answers the call, agent\_…. Only on an agent call.
   */
  agent_id?: string | null;

  /**
   * Always voice.
   */
  channel?: string;

  /**
   * The currency of price: always USD. Sent with price and omitted without it.
   */
  currency?: string | null;

  /**
   * How long the call lasted. Only on call.completed.
   */
  duration_seconds?: number | null;

  /**
   * inapp, a call routed by the number's callback URL, or agent, a call one of the
   * account's voice agents answers. The same value GET /v3/voice/calls returns.
   */
  mode?: string;

  /**
   * The customer number that owns the call, in E.164 format.
   */
  number?: string;

  /**
   * What the call was charged. Only on call.completed, and omitted there until
   * billing has recorded the charge.
   */
  price?: number | null;

  /**
   * The machine-readable reason the call did not complete. Only on call.failed, and
   * omitted when no reason was recorded.
   */
  reason?: string | null;

  /**
   * The recording that became available, the same id GET
   * /v3/voice/calls/{id}/recordings lists it under. Only on call.recording_ready,
   * which is sent once per recording.
   */
  recording_id?: string | null;

  /**
   * When the change happened on the call, as opposed to when the event was emitted.
   */
  updated_at?: string;
}

/**
 * The envelope Sent POSTs to a subscribed webhook endpoint. Every event shares
 * this shape and varies only in Payload.
 */
export interface ChannelEvent {
  /**
   * The specific event within the family, for example message.delivered,
   * message.received or contact.opt_out. Absent on events that have no subtype, so
   * treat it as optional.
   */
  event?: string | null;

  /**
   * The event family, for example message, templates or contact. Route on this
   * first, then on event for the specific change.
   */
  field?: string;

  /**
   * Body of a channel event: where one of the customer's channels stands in
   * provisioning and compliance. Delivered when a milestone moves — a registration
   * filed, a verdict returned, a resubmission asked for, a sender gone live — so a
   * customer's own onboarding UI does not have to poll GET /v3/channels.
   *
   * The subject is one item, never the account. A customer's "SMS channel" has no
   * status; a market does. Country, NumberType and SenderValue name which one, so a
   * customer terminating only to Kosovo never receives an event about US 10DLC.
   *
   * Status is the stable half of the contract. It is the same five-value set GET
   * /v3/channels publishes, computed through the same code, so an event and a read
   * of the same market cannot disagree. A subscriber that reads nothing but the
   * status and the subject fields is a correct subscriber. The sub-type on the
   * envelope names the specific milestone and is additive — that vocabulary comes
   * from registries and carriers, which are parties Sent does not control.
   *
   * Status means provisioning and compliance are complete, not that a send will
   * succeed right now. An account can be suspended, or a destination blocked by a
   * routing rule, without either showing up here. Those are separate surfaces and
   * deliberately not modelled on this payload.
   */
  payload?: ChannelEventPayload | null;

  /**
   * Groups every delivery that came from one action, so a subscriber can batch
   * without the feed having to send an aggregate event that averages several states.
   * Omitted on families that do not set it.
   */
  request_id?: string | null;

  /**
   * When Sent emitted the event, in UTC (yyyy-MM-ddTHH:mm:ssZ). This is the emission
   * time, not the time the underlying change happened. Use the timestamp inside the
   * payload for the latter.
   */
  timestamp?: string;
}

/**
 * Body of a channel event: where one of the customer's channels stands in
 * provisioning and compliance. Delivered when a milestone moves — a registration
 * filed, a verdict returned, a resubmission asked for, a sender gone live — so a
 * customer's own onboarding UI does not have to poll GET /v3/channels.
 *
 * The subject is one item, never the account. A customer's "SMS channel" has no
 * status; a market does. Country, NumberType and SenderValue name which one, so a
 * customer terminating only to Kosovo never receives an event about US 10DLC.
 *
 * Status is the stable half of the contract. It is the same five-value set GET
 * /v3/channels publishes, computed through the same code, so an event and a read
 * of the same market cannot disagree. A subscriber that reads nothing but the
 * status and the subject fields is a correct subscriber. The sub-type on the
 * envelope names the specific milestone and is additive — that vocabulary comes
 * from registries and carriers, which are parties Sent does not control.
 *
 * Status means provisioning and compliance are complete, not that a send will
 * succeed right now. An account can be suspended, or a destination blocked by a
 * routing rule, without either showing up here. Those are separate surfaces and
 * deliberately not modelled on this payload.
 */
export interface ChannelEventPayload {
  /**
   * ISO 3166-1 alpha-2 destination, e.g. XK. An empty string means the source
   * supplied no country, which can occur on rejection, deactivation and WhatsApp
   * events.
   */
  country: string;

  /**
   * The account whose market this is, named as on every other family. When an
   * organization receives an event for one of its sender profiles this is the
   * profile, so a reseller compares it with its own id and anything different is one
   * of its profiles. Matches customer_id on GET /v3/channels and the sender
   * profile's id. Together with channel, country, and number_type, it identifies the
   * market.
   */
  account_id?: string;

  /**
   * The channel this market belongs to: sms, whatsapp, or rcs. Never sent — that
   * value belongs to message events, where it names the smart-routing brand rather
   * than a channel that can be provisioned.
   */
  channel?: string;

  /**
   * What a market has been given: the identity it registers under, its programme,
   * and any documents attached.
   *
   * What it does not carry is what the market asks for. That is the subject of GET
   * /v3/compliance/requirements, and it is the same answer for every caller — a
   * description of what a compliance regime wants, not a record of one customer's
   * progress through it. It was reported here as well for a while, which put the
   * same array in six response shapes and left a caller deciding which of two
   * sources to believe.
   *
   * Present on a list read for markets that register (carrying brand and campaign),
   * but with documents absent — documents are not fetched for a list, because a
   * catalog lookup and a document read per market would multiply across a page.
   * Absent documents is distinct from an empty list: absent says they were not
   * fetched; empty says the market has been given none. The parent object is null
   * only when the market registers with nobody and compliance was not computed —
   * nothing to show at all.
   */
  compliance?: SMSAPI.SuppliedCompliance | null;

  /**
   * The kind of sender the market uses, for example TEN_DLC, LOCAL, or ALPHANUMERIC.
   * Omitted when the subject has no sender type of its own.
   */
  number_type?: string | null;

  /**
   * Why the market reached this state, as a sentence to show a person: the specific
   * explanation when one was given (a correction explained, a campaign lapse),
   * otherwise what reason_code means for this market. WhatsApp includes a reason
   * only when one was supplied. Use the code when available.
   */
  reason?: string | null;

  /**
   * Why the market is not ACTIVE, as a stable code: an ErrorCodes CHANNEL_xxx value
   * such as CHANNEL_001 (something you owe) or CHANNEL_002 (a correction was
   * requested). The same code the channels resource reports for the market. Switch
   * on this rather than on reason. Omitted while ACTIVE and on WhatsApp events.
   */
  reason_code?: string | null;

  /**
   * The sender itself — a number in E.164, or an alphanumeric sender ID.
   *
   * Always present, and null until a sender exists. The key is on every delivery so
   * a subscriber reads one shape rather than branching on whether the field arrived
   * — the same choice template_id makes on the message payload.
   *
   * It can carry a value at any point in the lifecycle, not only once the market is
   * live: a number ordered and not yet active at the carrier is already known during
   * PROVISIONING, and an alphanumeric sender the customer chose themselves is known
   * before anything is filed. It is null while the market is still waiting on a
   * number, which for a US 10DLC registration is every event up to
   * channel.activated.
   */
  sender_value?: string | null;

  /**
   * Where the market stands: PENDING_REVIEW, ACTION_NEEDED, PROVISIONING, ACTIVE or
   * INACTIVE. PENDING_REVIEW means a registry or a carrier holds it and the wait is
   * theirs; ACTION_NEEDED means it is yours; PROVISIONING means the verdict is in
   * and Sent is acquiring the sender; INACTIVE means it had a working sender and no
   * longer does.
   *
   * Each event name is the transition into one of these, but the two are separate
   * fields and may legitimately differ. A resubmission filed against a market whose
   * sender is already live is channel.submitted carrying ACTIVE: a correction is
   * with the registry and the sender keeps working. Read both.
   */
  status?: string;

  /**
   * When the transition happened, in UTC (yyyy-MM-ddTHH:mm:ssZ).
   */
  updated_at?: string;
}

/**
 * The envelope Sent POSTs to a subscribed webhook endpoint. Every event shares
 * this shape and varies only in Payload.
 */
export interface ContactEvent {
  /**
   * The specific event within the family, for example message.delivered,
   * message.received or contact.opt_out. Absent on events that have no subtype, so
   * treat it as optional.
   */
  event?: string | null;

  /**
   * The event family, for example message, templates or contact. Route on this
   * first, then on event for the specific change.
   */
  field?: string;

  /**
   * Body of a contact.opt_in, contact.opt_out, contact.help or
   * contact.custom_keyword event. Delivered when a contact signals a consent change,
   * asks for help, or sends one of your own auto-reply keywords.
   *
   * These events state the signal outright, so you do not have to recognise keywords
   * in the text of a message.received event. They also cover cases that produce no
   * inbound message at all, such as a network handling an opt-out on your behalf.
   *
   * Two of the four change consent and two do not: contact.help and
   * contact.custom_keyword report the state the contact already had. Read opt_out
   * for the state and the envelope's event for what happened, rather than inferring
   * one from the other.
   *
   * Fields are ordered identity → resulting state → provenance → join keys. The two
   * parties are from and to. Note that the message family has not moved to those
   * names yet — message.received still calls the same two parties inbound_number and
   * outbound_number. Nothing here restates the envelope: which signal occurred is
   * the envelope's event, and when it was emitted is its timestamp. Retries carry
   * the same X-Webhook-Event-ID header, which is what to deduplicate on.
   */
  payload?: ContactEventPayload | null;

  /**
   * Groups every delivery that came from one action, so a subscriber can batch
   * without the feed having to send an aggregate event that averages several states.
   * Omitted on families that do not set it.
   */
  request_id?: string | null;

  /**
   * When Sent emitted the event, in UTC (yyyy-MM-ddTHH:mm:ssZ). This is the emission
   * time, not the time the underlying change happened. Use the timestamp inside the
   * payload for the latter.
   */
  timestamp?: string;
}

/**
 * Body of a contact.opt_in, contact.opt_out, contact.help or
 * contact.custom_keyword event. Delivered when a contact signals a consent change,
 * asks for help, or sends one of your own auto-reply keywords.
 *
 * These events state the signal outright, so you do not have to recognise keywords
 * in the text of a message.received event. They also cover cases that produce no
 * inbound message at all, such as a network handling an opt-out on your behalf.
 *
 * Two of the four change consent and two do not: contact.help and
 * contact.custom_keyword report the state the contact already had. Read opt_out
 * for the state and the envelope's event for what happened, rather than inferring
 * one from the other.
 *
 * Fields are ordered identity → resulting state → provenance → join keys. The two
 * parties are from and to. Note that the message family has not moved to those
 * names yet — message.received still calls the same two parties inbound_number and
 * outbound_number. Nothing here restates the envelope: which signal occurred is
 * the envelope's event, and when it was emitted is its timestamp. Retries carry
 * the same X-Webhook-Event-ID header, which is what to deduplicate on.
 */
export interface ContactEventPayload {
  /**
   * Whether the contact is opted out after this signal — the state to write to your
   * own record. Same meaning as opt_out on the contact resource. On contact.help and
   * contact.custom_keyword this reports the contact's existing state, which neither
   * changes.
   *
   * Two signals from the same contact can arrive out of order, because each one is
   * queued on its own rather than against the contact. Compare the envelope's
   * timestamp before you overwrite a newer state with an older one. That timestamp
   * is second-precision, so treat two signals stamped in the same second as
   * unordered and read the contact resource to settle them.
   */
  opt_out: boolean;

  /**
   * How the signal reached us. INBOUND_KEYWORD means the contact sent a message
   * whose text matched one of the keywords; PROVIDER_SIGNAL means the network
   * reported it; AGENT means a Sent agent opted the contact out. A provider signal
   * usually carries no message_id or text, so read both for null rather than
   * inferring them from this field.
   */
  source: string;

  /**
   * The account the contact belongs to. Present so one endpoint can serve several
   * accounts.
   */
  account_id?: string;

  /**
   * The RCS agent the signal reached, when it reached one.
   *
   * Omitted entirely on channels that have no agent, rather than sent as null — an
   * SMS or WhatsApp payload does not carry this key at all. On RCS, To is null. An
   * agent-triggered opt-out can also omit the RCS agent ID.
   */
  agent_id?: string | null;

  /**
   * The channel the signal arrived on, for example sms or whatsapp.
   */
  channel?: string;

  /**
   * The contact who raised the signal. Always populated, including for contact.help
   * or contact.custom_keyword from a number you have not messaged before — the
   * contact is created if it does not exist yet, so this identifier is always
   * resolvable against the contacts API.
   */
  contact_id?: string;

  /**
   * The contact's number, in E.164 format with the leading + — who raised the
   * signal. The same party message.received publishes as inbound_number.
   */
  from?: string;

  /**
   * The inbound message that carried the signal, matching message_id on the
   * corresponding message.received event so the two can be joined.
   *
   * Sent as null when the signal did not arrive as a message — for example when a
   * network processed an opt-out on your behalf — and also when the message belongs
   * to a different account than this event, which can happen on a shared WhatsApp
   * number. The field is always present, so read it and check for null rather than
   * checking whether the key exists.
   */
  message_id?: string | null;

  /**
   * The auto-reply template whose keyword the contact matched, joinable against the
   * templates API.
   *
   * This is what identifies which signal arrived on contact.custom_keyword: every
   * custom template reports the same event name, so the event alone cannot tell your
   * booking keyword from your opening-hours one. One template holds as many keywords
   * as you configured, so this is steadier to switch on than text.
   *
   * Populated on the compliance sub-types too, where it names the template that
   * replied. Sent as null when no template was involved — a network-reported opt-out
   * matches no keyword. The field is always present, so read it and check for null.
   */
  template_id?: string | null;

  /**
   * The text the contact sent, for example STOP or UNSUBSCRIBE. Sent as null when
   * the signal did not arrive as text. The field is always present, so read it and
   * check for null rather than checking whether the key exists.
   */
  text?: string | null;

  /**
   * The number of yours that received the signal, in E.164 format with the leading
   * +. Tells a multi-number account which of its senders the contact acted on, which
   * nothing else on this payload answers.
   *
   * This is your number, not the contact's. That is the opposite of what to means on
   * POST /v3/messages, where it is the list of recipients you are sending to. Reply
   * to From, not to this field, or the message goes back to yourself.
   *
   * Sent as null when the signal did not arrive at a number of yours — an RCS signal
   * terminates at an agent rather than a number, and a provider-reported opt-out may
   * name no receiving number at all. The field is always present, so read it and
   * check for null rather than checking whether the key exists.
   */
  to?: string | null;
}

/**
 * Error information
 */
export interface ErrorDetail {
  /**
   * Machine-readable error code (e.g., "RESOURCE_001")
   */
  code?: string;

  /**
   * Additional validation error details (field-level errors)
   */
  details?: { [key: string]: Array<string> } | null;

  /**
   * URL to documentation about this error
   */
  doc_url?: string | null;

  /**
   * Human-readable error message
   */
  message?: string;
}

/**
 * One attachment on an inbound message.
 */
export interface InboundMedia {
  /**
   * SHA-256 of the file as the carrier declared it, when it declares one. Verify
   * what you download against this — sent.dm never reads the bytes, so it is the
   * only integrity signal available.
   */
  hash_sha256?: string | null;

  /**
   * Content type as the carrier reported it, for example image/jpeg.
   */
  mime_type?: string | null;

  /**
   * Size in bytes as the carrier declared it. Absent when it declared none.
   */
  size_bytes?: number | null;

  /**
   * Where the carrier hosts the attachment.
   *
   * This link expires and is not authenticated. sent.dm relays it rather than
   * copying the file, so how long it stays fetchable is the carrier's decision and
   * differs between them — assume days, not months. Anyone holding the URL can fetch
   * it until it lapses. Copy the file on receipt if you need it to outlive that
   * window; do not store this URL as a permanent reference.
   */
  url?: string | null;
}

/**
 * The envelope Sent POSTs to a subscribed webhook endpoint. Every event shares
 * this shape and varies only in Payload.
 */
export interface InboundMessageEvent {
  /**
   * The specific event within the family, for example message.delivered,
   * message.received or contact.opt_out. Absent on events that have no subtype, so
   * treat it as optional.
   */
  event?: string | null;

  /**
   * The event family, for example message, templates or contact. Route on this
   * first, then on event for the specific change.
   */
  field?: string;

  /**
   * Body of a message.received event. Delivered when a contact messages one of your
   * numbers.
   */
  payload?: InboundMessageEventPayload | null;

  /**
   * Groups every delivery that came from one action, so a subscriber can batch
   * without the feed having to send an aggregate event that averages several states.
   * Omitted on families that do not set it.
   */
  request_id?: string | null;

  /**
   * When Sent emitted the event, in UTC (yyyy-MM-ddTHH:mm:ssZ). This is the emission
   * time, not the time the underlying change happened. Use the timestamp inside the
   * payload for the latter.
   */
  timestamp?: string;
}

/**
 * Body of a message.received event. Delivered when a contact messages one of your
 * numbers.
 */
export interface InboundMessageEventPayload {
  /**
   * The contact's number in E.164 format, meaning the number the message came from.
   */
  inbound_number: string;

  /**
   * When the message was received, in UTC (yyyy-MM-ddTHH:mm:ssZ).
   */
  received_at: string;

  /**
   * The account the message belongs to.
   */
  account_id?: string;

  /**
   * The channel the message arrived on, for example sms or mms.
   */
  channel?: string;

  /**
   * The currency of price: always USD. Sent with price and omitted without it.
   */
  currency?: string | null;

  /**
   * The answers to a WhatsApp Flow and the message whose Flow was submitted.
   */
  flow_response?: InboundMessageEventPayload.FlowResponse | null;

  /**
   * Attachments the contact sent, present only on channels that carry them (mms
   * today) and omitted otherwise. Some inbound MMS routes forward text only: their
   * attachments are unavailable both here and on the stored message.
   *
   * Each url points at the carrier's own copy of the file — sent.dm records where
   * the attachment is, not the attachment itself. The link is unauthenticated and
   * expires on the carrier's schedule, which differs between them: assume days, not
   * months. Download what you need on receipt; re-reading the message through GET
   * /v3/messages/{id} returns the same stored link, not a fresh one, so once it
   * lapses the entry remains with whatever the carrier declared about the file but
   * the file is no longer reachable.
   */
  media?: Array<InboundMedia> | null;

  /**
   * The inbound message.
   */
  message_id?: string;

  /**
   * Your number in E.164 format, meaning the number the message was addressed to.
   */
  outbound_number?: string;

  /**
   * What receiving this message was charged, in USD. Omitted when it cost nothing.
   */
  price?: number | null;

  /**
   * The ad the contact tapped to start the conversation, present only on whatsapp
   * messages sent from a Click to WhatsApp ad and omitted entirely otherwise.
   *
   * This is Meta's referral object passed through unchanged, with Meta's field names
   * and nesting: source_url, source_id, source_type, headline, body, media_type,
   * image_url (image ads), video_url and thumbnail_url (video ads), ctwa_clid and
   * welcome_message.text. Which fields appear is Meta's decision: ctwa_clid in
   * particular is not sent for ads shown in WhatsApp Status, so treat every field as
   * optional.
   */
  referral?: unknown | null;

  /**
   * The segments Price was charged for: always 1 for a received message. Omitted
   * with price.
   */
  segments?: number | null;

  /**
   * The Sent agent whose conversation this reply arrived in, when the contact is in
   * one, as on the messages it sent. Absent otherwise.
   */
  sent_agent_id?: string | null;

  /**
   * The conversation (agent × contact) the reply belongs to, when it belongs to one.
   */
  sent_instance_id?: string | null;

  /**
   * The message body. Sent as null when the inbound message carried no text, for
   * example a media-only message. The field is always present, so read it and check
   * for null rather than checking whether the key exists.
   */
  text?: string | null;

  /**
   * When the message was received, in UTC (yyyy-MM-ddTHH:mm:ssZ). Same value as
   * ReceivedAt, kept for envelope consistency with outbound events.
   */
  updated_at?: string;
}

export namespace InboundMessageEventPayload {
  /**
   * The answers to a WhatsApp Flow and the message whose Flow was submitted.
   */
  export interface FlowResponse {
    /**
     * The answers as WhatsApp returns them, keyed by the Flow's own field names.
     */
    answers?: unknown;

    flow_id?: string | null;

    /**
     * The Sent message whose Flow was submitted; null when the reply names none this
     * account sent.
     */
    in_reply_to?: string | null;

    template_id?: string | null;
  }
}

/**
 * The envelope Sent POSTs to a subscribed webhook endpoint. Every event shares
 * this shape and varies only in Payload.
 */
export interface LinkEvent {
  /**
   * The specific event within the family, for example message.delivered,
   * message.received or contact.opt_out. Absent on events that have no subtype, so
   * treat it as optional.
   */
  event?: string | null;

  /**
   * The event family, for example message, templates or contact. Route on this
   * first, then on event for the specific change.
   */
  field?: string;

  /**
   * Body of a link event: something happened to a tracked link Sent published on the
   * customer's behalf. A link points either at a URL the customer supplied or at a
   * file Sent hosts for them; LinkKind says which. Delivered when an eligible
   * request is served, or when a published link reaches the end of its life.
   *
   * A click is a request, not a read receipt. link.clicked means the redirect was
   * served; link.downloaded means bytes went out. Neither proves a person saw
   * anything — messaging providers and link scanners fetch URLs on their own, which
   * is what TrafficClass exists to tell apart. Filter on it before reporting a
   * click-through rate; treat likely_human as a hint, never as delivery
   * confirmation.
   *
   * RecordId identifies the link; the X-Webhook-Event-ID header identifies the
   * delivery. One link is hit many times, so those are the two keys a subscriber
   * needs: group by the first, deduplicate on the second — exactly as on every other
   * family. The payload carries no event identifier of its own, for the same reason
   * none of the others do.
   *
   * Nothing here identifies the visitor. No IP address and no visitor token crosses
   * this boundary. Country, Device and Browser are coarse buckets derived at the
   * edge and are absent whenever the request did not supply enough to derive them.
   */
  payload?: LinkEventPayload | null;

  /**
   * Groups every delivery that came from one action, so a subscriber can batch
   * without the feed having to send an aggregate event that averages several states.
   * Omitted on families that do not set it.
   */
  request_id?: string | null;

  /**
   * When Sent emitted the event, in UTC (yyyy-MM-ddTHH:mm:ssZ). This is the emission
   * time, not the time the underlying change happened. Use the timestamp inside the
   * payload for the latter.
   */
  timestamp?: string;
}

/**
 * Body of a link event: something happened to a tracked link Sent published on the
 * customer's behalf. A link points either at a URL the customer supplied or at a
 * file Sent hosts for them; LinkKind says which. Delivered when an eligible
 * request is served, or when a published link reaches the end of its life.
 *
 * A click is a request, not a read receipt. link.clicked means the redirect was
 * served; link.downloaded means bytes went out. Neither proves a person saw
 * anything — messaging providers and link scanners fetch URLs on their own, which
 * is what TrafficClass exists to tell apart. Filter on it before reporting a
 * click-through rate; treat likely_human as a hint, never as delivery
 * confirmation.
 *
 * RecordId identifies the link; the X-Webhook-Event-ID header identifies the
 * delivery. One link is hit many times, so those are the two keys a subscriber
 * needs: group by the first, deduplicate on the second — exactly as on every other
 * family. The payload carries no event identifier of its own, for the same reason
 * none of the others do.
 *
 * Nothing here identifies the visitor. No IP address and no visitor token crosses
 * this boundary. Country, Device and Browser are coarse buckets derived at the
 * edge and are absent whenever the request did not supply enough to derive them.
 */
export interface LinkEventPayload {
  /**
   * The link's public identifier — the eight-character code in the short URL, for
   * example A78B2BU0. Unique across both kinds, and never reused, so it is the
   * stable key to group one link's events by.
   */
  record_id: string;

  /**
   * Where the request appeared to come from, as an ISO 3166-1 alpha-2 code. Named
   * separately from the country on a channel event, which is a destination market
   * the customer registered for — this one is a property of a single visitor and is
   * absent when the edge could not resolve it.
   */
  access_country?: string | null;

  /**
   * How the request was served, when the edge recorded it. Free text describing the
   * outcome — show it to a human rather than branching on it.
   */
  access_outcome?: string | null;

  /**
   * The requesting browser family, for example chrome or safari, or unknown. Derived
   * from the user agent.
   */
  browser?: string | null;

  /**
   * How many bytes were served, for a file access. A ranged request reports the
   * bytes in that range, not the size of the file, so several accesses of one file
   * can each report a part.
   */
  bytes_served?: number | null;

  /**
   * The channel the message carrying this link went out on: sms, whatsapp, or rcs.
   */
  channel?: string | null;

  /**
   * The organization the link belongs to. Always the parent account, never a sender
   * profile — read SenderProfileId for that.
   *
   * This family publishes the owner as an explicit pair rather than the single
   * account_id the other families use. The pair says which organization and which
   * profile without the subscriber deriving either, which is the trade: one more key
   * against not having to know that account_id silently becomes the profile when one
   * exists.
   */
  customer_id?: string;

  /**
   * The requesting device class: mobile, tablet, desktop or unknown. Derived from
   * the user agent.
   */
  device?: string | null;

  /**
   * What the link points at: url for a destination the customer supplied, file for
   * media Sent hosts. Always present, and implied by the event — link.clicked is
   * always url and link.downloaded always file — but published as its own field so a
   * subscriber can branch on the kind without parsing the event name, the same
   * separation the channel family keeps between its event and its status.
   */
  link_kind?: string;

  /**
   * The message the link was published in.
   *
   * The event can arrive before the message is readable through GET /v3/messages: a
   * provider may fetch a link within milliseconds of the send, and nothing here
   * waits for the message row. Retry the read rather than treating an unknown id as
   * an error.
   */
  message_id?: string | null;

  /**
   * When the access or lifecycle change actually happened, in UTC
   * (yyyy-MM-ddTHH:mm:ssZ). The envelope's timestamp is when Sent emitted the event;
   * this is when the thing occurred, and the two differ by the ingest delay.
   */
  occurred_at?: string;

  /**
   * The caller-supplied label tying this link back to a position in the message, for
   * example body:0 for the first link in the body. Present when the link was created
   * with one.
   */
  reference_key?: string | null;

  /**
   * The host of the page that linked here, when the request supplied one. The host
   * only — never a full referring URL.
   */
  referrer_host?: string | null;

  /**
   * The HTTP method of the request that was served, for an access event. Omitted on
   * link.expired and link.revoked, which describe no request.
   */
  request_method?: string | null;

  /**
   * The sender profile that owns the link, or null when the organization owns it
   * directly. Always on the wire so a handler reads one shape rather than branching
   * on whether the key arrived.
   *
   * sender_profile_id, not profile_id: the API already publishes
   * messaging_profile_id and sending_phone_number_profile_id for provider-side
   * profiles, which are a different thing entirely. The unqualified name would read
   * as one of those.
   */
  sender_profile_id?: string | null;

  /**
   * The HTTP status Sent answered the request with: 302 for a link, 200 or 206 for a
   * file. Omitted on lifecycle events.
   */
  status_code?: number | null;

  /**
   * A coarse guess at what made the request: likely_human, provider (a messaging
   * platform prefetching the link), bot, or unknown. Derived from the user agent, so
   * it is a hint for filtering noise rather than a fact to bill or report on.
   */
  traffic_class?: string | null;
}

/**
 * The envelope Sent POSTs to a subscribed webhook endpoint. Every event shares
 * this shape and varies only in Payload.
 */
export interface MessageEvent {
  /**
   * The specific event within the family, for example message.delivered,
   * message.received or contact.opt_out. Absent on events that have no subtype, so
   * treat it as optional.
   */
  event?: string | null;

  /**
   * The event family, for example message, templates or contact. Route on this
   * first, then on event for the specific change.
   */
  field?: string;

  /**
   * Outbound lifecycle event or message charge. A positive inbound charge also
   * generates message.charged with status RECEIVED.
   */
  payload?: MessageEventPayload | null;

  /**
   * Groups every delivery that came from one action, so a subscriber can batch
   * without the feed having to send an aggregate event that averages several states.
   * Omitted on families that do not set it.
   */
  request_id?: string | null;

  /**
   * When Sent emitted the event, in UTC (yyyy-MM-ddTHH:mm:ssZ). This is the emission
   * time, not the time the underlying change happened. Use the timestamp inside the
   * payload for the latter.
   */
  timestamp?: string;
}

/**
 * Outbound lifecycle event or message charge. A positive inbound charge also
 * generates message.charged with status RECEIVED.
 */
export interface MessageEventPayload {
  /**
   * The status the message just reached, for example SENT, DELIVERED, or FAILED.
   * Sent means dispatched and delivered means confirmed, so treat them as distinct
   * outcomes.
   */
  message_status: string;

  /**
   * The account the message belongs to.
   */
  account_id?: string;

  /**
   * The agent attributed to the send, when the send was attributed to one.
   */
  agent_id?: string | null;

  /**
   * The rendered message body, as plain text. Sent as null when we aren't asserting
   * a body for this event. The field is always present, so read it and check for
   * null rather than checking whether the key exists. Truncated to 3072 characters.
   */
  body?: string | null;

  /**
   * The channel the message went out on, for example sms or whatsapp. A message that
   * falls back to another channel reports the channel actually used.
   */
  channel?: string;

  /**
   * message.charged only: the charge this event reports, stable across a redelivery
   * of it. A message can be charged more than once (a carrier-reported failure, then
   * the delivery of the attempt it was rerouted to), and each charge is its own
   * event with its own charge_id. Omitted on every other sub-type.
   */
  charge_id?: string | null;

  /**
   * The currency of price: always USD. Sent with price and omitted without it.
   */
  currency?: string | null;

  /**
   * The message this event describes. Stable across every event in the message's
   * lifecycle, so use it to correlate them.
   */
  message_id?: string;

  /**
   * The recipient's number in E.164 format.
   */
  outbound_number?: string;

  /**
   * When this message is another send of a message you sent earlier, the id of that
   * original message; omitted for every other message. The new send has its own
   * message_id, so this ties its events back to the message you sent. Always the
   * first message, however many sends lie between them.
   */
  parent_message_id?: string | null;

  /**
   * message.charged only: what the message was charged, in USD, channel cost plus
   * markup, for every segment. Omitted on every other sub-type, message.delivered
   * and message.failed included.
   */
  price?: number | null;

  /**
   * A human-readable sentence for ReasonCode, for example "The recipient is not
   * registered on this channel". Omitted whenever reason_code is.
   */
  reason?: string | null;

  /**
   * Why the message reached this status, as a stable platform code such as
   * DELIVERY_007 or BUSINESS_003. Present on message.failed, message.filtered and
   * message.blocked; omitted on every status that needs no explanation. Switch on
   * this rather than on Reason: the code is stable, the wording may be improved. It
   * is the platform's classification of the outcome and never a carrier or vendor
   * code.
   */
  reason_code?: string | null;

  /**
   * message.scheduled only: why the message is held, either because you scheduled it
   * or because the recipient is inside a protected quiet-hours window. Omitted on
   * every other event, including message.cancelled — that is a property of the hold,
   * not of the cancellation, and repeating it there would read as "why was this
   * cancelled", which it does not answer.
   */
  schedule_reason?: string | null;

  /**
   * message.scheduled and message.cancelled only, in UTC (yyyy-MM-ddTHH:mm:ssZ): on
   * message.scheduled it is when the held message will be released for delivery, on
   * message.cancelled the release instant that was called off — the same instant,
   * before and after. A consumer that recorded a future send from the first event
   * has what it needs to un-record it from the second. Omitted on every other event.
   */
  scheduled_at?: string | null;

  /**
   * The units Price was charged for: SMS segments, the units of every content type
   * of an outbound RCS message, 1 on every other channel. Sent with price and
   * omitted with it or when not known.
   */
  segments?: number | null;

  /**
   * The Sent agent (Sent Agents) that sent this message, when one did. Not the RCS
   * agent_id above: that names the RCS sender agent, this names the autonomous agent
   * running on the account.
   */
  sent_agent_id?: string | null;

  /**
   * The conversation (agent × contact) the message belongs to, when a Sent agent
   * sent it.
   */
  sent_instance_id?: string | null;

  /**
   * The template the message was sent from, when it was sent from one.
   */
  template_id?: string | null;

  /**
   * Name of the template the message was sent from. Omitted when the message wasn't
   * template-based.
   */
  template_name?: string | null;

  /**
   * When the message reached the status this event reports, in UTC
   * (yyyy-MM-ddTHH:mm:ssZ).
   */
  updated_at?: string;
}

export interface MutationRequest {
  /**
   * Set to true to simulate this change. Validation can read live data. Rate limits
   * and replay handling still apply.
   */
  sandbox?: boolean;
}

/**
 * @deprecated Cursor-based pagination. Never populated — see Cursors.
 */
export interface PaginationCursors {
  /**
   * Cursor to fetch the next page.
   */
  after?: string | null;

  /**
   * Cursor to fetch the previous page.
   */
  before?: string | null;
}

/**
 * Pagination metadata for list responses
 */
export interface PaginationMeta {
  /**
   * @deprecated Cursor-based pagination. Never populated — see Cursors.
   */
  cursors?: PaginationCursors | null;

  /**
   * Whether there are more pages after this one
   */
  has_more?: boolean;

  /**
   * Current page number (1-indexed)
   */
  page?: number;

  /**
   * Number of items per page
   */
  page_size?: number;

  /**
   * Total number of items across all pages
   */
  total_count?: number;

  /**
   * Total number of pages
   */
  total_pages?: number;
}

/**
 * The envelope Sent POSTs to a subscribed webhook endpoint. Every event shares
 * this shape and varies only in Payload.
 */
export interface TemplateEvent {
  /**
   * The specific event within the family, for example message.delivered,
   * message.received or contact.opt_out. Absent on events that have no subtype, so
   * treat it as optional.
   */
  event?: string | null;

  /**
   * The event family, for example message, templates or contact. Route on this
   * first, then on event for the specific change.
   */
  field?: string;

  /**
   * Template review, category change, quality change or deletion.
   */
  payload?: TemplateEventPayload | null;

  /**
   * Groups every delivery that came from one action, so a subscriber can batch
   * without the feed having to send an aggregate event that averages several states.
   * Omitted on families that do not set it.
   */
  request_id?: string | null;

  /**
   * When Sent emitted the event, in UTC (yyyy-MM-ddTHH:mm:ssZ). This is the emission
   * time, not the time the underlying change happened. Use the timestamp inside the
   * payload for the latter.
   */
  timestamp?: string;
}

/**
 * Template review, category change, quality change or deletion.
 */
export interface TemplateEventPayload {
  /**
   * Review outcome such as APPROVED or REJECTED, or CATEGORY_UPDATED,
   * QUALITY_UPDATED or DELETED.
   */
  status: string;

  /**
   * The template's identifier with Meta, assigned when the template is submitted for
   * review.
   */
  whatsapp_template_id: string;

  /**
   * The account the template belongs to.
   */
  account_id?: string;

  /**
   * Which consent keyword this template answers, when it is one of Sent's
   * auto-replies: OPT_IN, OPT_OUT, HELP, or OTHER for a customer-defined keyword.
   *
   * Omitted for an ordinary template, so its presence is the answer to "is this an
   * auto-reply". Sent creates the three compliance auto-replies at onboarding and
   * they go through review like any other template, so their events arrive mixed in
   * with the customer's own with nothing else to tell them apart.
   *
   * Named for the reader rather than after Template.OptAction, which it is mapped
   * from. The MCP tool result deliberately keeps OptAction, OptKeywords and IsOpt:
   * it mirrors the internal shape on purpose and publishes the keywords too, so
   * renaming one of the three there would leave a surface half in each vocabulary.
   * Two names for one concept, each consistent within its own surface, chosen over a
   * rename that breaks MCP clients silently.
   */
  auto_reply_action?: string | null;

  /**
   * The template's category, for example UTILITY, MARKETING, or AUTHENTICATION.
   */
  category?: string;

  /**
   * The channel leg this decision is about, for example whatsapp, sms, or rcs. A
   * template is reviewed per channel and the legs come back independently, so each
   * one reports separately.
   *
   * Omitted when the decision applies to the template as a whole rather than to one
   * leg. That event is the broader news: a template-wide rejection blocks every
   * channel, whatever the individual legs say.
   */
  channel?: string | null;

  /**
   * The template's language code, for example en_US.
   */
  language?: string;

  /**
   * Explanation when available, including rejection reasons and category or quality
   * changes.
   */
  reason?: string | null;

  /**
   * The template in Sent.
   */
  template_id?: string;

  /**
   * The template's display name.
   */
  template_name?: string;

  /**
   * The template version the event is about: the edit a review decided, while an
   * approved version keeps sending until each channel approves the edit. Omitted
   * when the event is not about a version.
   */
  version?: number | null;
}

export interface WebhookDelivery {
  id?: string;

  created_at?: string;

  delivery_attempts?: number;

  delivery_status?: string;

  error_message?: string | null;

  /**
   * The original event body, or null when the delivery provider no longer has it.
   * One of the eight webhook envelopes:
   *
   * message — an outbound message changed status. message with event:
   * message.received — someone replied to you. templates — a template was approved,
   * rejected, paused or similar. channel — one of your markets moved in provisioning
   * or compliance. contact — a consent signal: opt-in, opt-out or help. link — a
   * tracked short link was clicked or a hosted file downloaded, or one expired or
   * was revoked. call — a phone call changed state or a recording became available.
   * agent — a Sent agent changed status, performed an activity, or awaits a
   * decision.
   *
   * Read field and event to tell which, the same way your endpoint does. The two
   * message envelopes are the reason that is two fields and not one: they share a
   * field and differ by event.
   *
   * Treat the list as open. New families are added over time, and a handler that
   * rejects an envelope it does not recognise will break on the next addition rather
   * than ignore it.
   */
  event_data?:
    | MessageEvent
    | InboundMessageEvent
    | TemplateEvent
    | ChannelEvent
    | ContactEvent
    | LinkEvent
    | CallEvent
    | AgentEvent
    | null;

  event_type?: string;

  http_status_code?: number | null;

  processing_completed_at?: string | null;

  processing_started_at?: string | null;

  response_body?: string | null;
}

export interface WebhookEventType {
  description?: string | null;

  display_name?: string;

  event_type?: string | null;

  is_active?: boolean;

  name?: string;

  sub_types?: Array<WebhookEventType> | null;
}

/**
 * The webhook event types a customer can subscribe to.
 */
export interface WebhookEventTypesList {
  /**
   * The event_types on this page.
   */
  event_types?: Array<WebhookEventType>;

  /**
   * Pagination metadata for list responses
   */
  pagination?: PaginationMeta;
}

/**
 * A paginated list of webhook delivery records.
 */
export interface WebhookEventsList {
  /**
   * The events on this page.
   */
  events?: Array<WebhookDelivery>;

  /**
   * Pagination metadata for list responses
   */
  pagination?: PaginationMeta;
}

export interface WebhookResponse {
  id?: string;

  /**
   * The Sent agent whose events alone this webhook receives; absent on a webhook of
   * the whole account.
   */
  agent_id?: string | null;

  /**
   * Always 0: a webhook's deliveries are in its events (GET
   * /v3/webhooks/{id}/events).
   */
  consecutive_failures?: number;

  created_at?: string;

  /**
   * The agent that created this webhook, or null when no agent did, which includes
   * every webhook from before this was recorded. Read-only, and only a label: it
   * does not limit the events the webhook receives.
   */
  created_by_agent_id?: string | null;

  /**
   * Customer that owns the webhook. An inherited webhook belongs to the
   * organization, even when a sender profile reads it.
   */
  customer_id?: string;

  display_name?: string;

  endpoint_url?: string;

  event_filters?: { [key: string]: Array<string> } | null;

  event_types?: Array<string>;

  is_active?: boolean;

  /**
   * Whether the webhook also receives its organization's sender profiles' events,
   * and each profile sees it and reads the events about itself.
   */
  is_inheritable?: boolean;

  /**
   * Always null: a webhook's deliveries are in its events (GET
   * /v3/webhooks/{id}/events).
   */
  last_delivery_attempt_at?: string | null;

  /**
   * Always null: a webhook's deliveries are in its events (GET
   * /v3/webhooks/{id}/events).
   */
  last_successful_delivery_at?: string | null;

  retry_count?: number;

  /**
   * @deprecated Deprecated: no longer returned. The events a version 1 webhook's
   * sender profile copies received.
   */
  sender_profile?: WebhookSenderProfile | null;

  signing_secret?: string | null;

  timeout_seconds?: number;

  updated_at?: string | null;

  /**
   * Always 2.
   */
  webhook_version?: number;
}

export interface WebhookSecret {
  signing_secret?: string;
}

/**
 * @deprecated Deprecated: no longer returned. The events a version 1 webhook's
 * sender profile copies received.
 */
export interface WebhookSenderProfile {
  event_filters?: { [key: string]: Array<string> } | null;

  event_types?: Array<string>;
}

/**
 * Request-only, accepted and ignored: the selection sender profile copies of a
 * webhook once received.
 */
export interface WebhookSenderProfileConfig {
  /**
   * Keys must be recognized customer event parents. Values are subtype lists.
   */
  event_filters?: { [key: string]: Array<string> } | null;

  event_types?: Array<string>;
}

export interface WebhookTest {
  message?: string;

  success?: boolean;
}

/**
 * A paginated list of webhooks.
 */
export interface WebhooksList {
  /**
   * Pagination metadata for list responses
   */
  pagination?: PaginationMeta;

  /**
   * The webhooks on this page.
   */
  webhooks?: Array<WebhookResponse>;
}

export interface WebhookCreateParams {
  /**
   * Body param: One of your Sent agents: the webhook then receives only that agent's
   * events, its agent events and the messages it sent or received, and is never
   * inheritable: is_inheritable set with it is refused. Only the account the agent
   * runs on can set it, and only on a version 2 webhook.
   */
  agent_id?: string | null;

  /**
   * Body param
   */
  display_name?: string;

  /**
   * Body param: Supply an absolute HTTP or HTTPS URL.
   */
  endpoint_url?: string;

  /**
   * Body param: Keys must be recognized customer event parents. Values are subtype
   * lists.
   */
  event_filters?: { [key: string]: Array<string> } | null;

  /**
   * Body param
   */
  event_types?: Array<string>;

  /**
   * Body param: Also delivers every sender profile's events to this webhook, at the
   * same URL and with the same signing secret, and lets each profile see the webhook
   * and read the events about itself. Off by default: the organization's own events
   * only. Only an organization's version 2 webhook can set it.
   */
  is_inheritable?: boolean;

  /**
   * Body param: Accepted and ignored: a webhook is retried on a fixed schedule.
   */
  retry_count?: number;

  /**
   * Body param: Set to true to simulate this change. Validation can read live data.
   * Rate limits and replay handling still apply.
   */
  sandbox?: boolean;

  /**
   * Body param: Request-only, accepted and ignored: the selection sender profile
   * copies of a webhook once received.
   */
  sender_profile?: WebhookSenderProfileConfig | null;

  /**
   * Body param: Accepted and ignored: the delivery timeout is fixed.
   */
  timeout_seconds?: number;

  /**
   * @deprecated Body param: Deprecated and ignored: every webhook is version 2.
   */
  webhook_version?: number | null;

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

export interface WebhookRetrieveParams {
  /**
   * An organization can select one of its profiles. The caller's own UUID leaves
   * scope unchanged. A profile key cannot select another account.
   */
  'x-profile-id'?: string;
}

export interface WebhookUpdateParams {
  /**
   * Body param
   */
  display_name?: string;

  /**
   * Body param: Supply an absolute HTTP or HTTPS URL.
   */
  endpoint_url?: string;

  /**
   * Body param: Keys must be recognized customer event parents. Values are subtype
   * lists.
   */
  event_filters?: { [key: string]: Array<string> } | null;

  /**
   * Body param
   */
  event_types?: Array<string>;

  /**
   * Body param: Makes this webhook inheritable by the organization's sender profiles
   * (see create), or stops it being inheritable. Omit or pass null to keep it as it
   * is. Only a version 2 webhook can be inheritable, and never an agent's.
   */
  is_inheritable?: boolean | null;

  /**
   * Body param
   */
  retry_count?: number;

  /**
   * Body param: Set to true to simulate this change. Validation can read live data.
   * Rate limits and replay handling still apply.
   */
  sandbox?: boolean;

  /**
   * Body param: Request-only, accepted and ignored: the selection sender profile
   * copies of a webhook once received.
   */
  sender_profile?: WebhookSenderProfileConfig | null;

  /**
   * Body param
   */
  timeout_seconds?: number;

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

export interface WebhookListParams extends WebhooksPageParams {
  /**
   * Query param: Only the webhooks of this Sent agent.
   */
  agent_id?: string | null;

  /**
   * Query param: Only webhooks this agent created. Use `none` for webhooks no agent
   * created.
   */
  created_by_agent_id?: string | null;

  /**
   * Query param
   */
  is_active?: boolean | null;

  /**
   * Query param
   */
  search?: string | null;

  /**
   * Header param: An organization can select one of its profiles. The caller's own
   * UUID leaves scope unchanged. A profile key cannot select another account.
   */
  'x-profile-id'?: string;
}

export interface WebhookDeleteParams {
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

export interface WebhookListEventTypesParams {
  /**
   * An organization can select one of its profiles. The caller's own UUID leaves
   * scope unchanged. A profile key cannot select another account.
   */
  'x-profile-id'?: string;
}

export interface WebhookListEventsParams extends WebhookEventsPageParams {
  /**
   * Query param
   */
  search?: string | null;

  /**
   * Header param: An organization can select one of its profiles. The caller's own
   * UUID leaves scope unchanged. A profile key cannot select another account.
   */
  'x-profile-id'?: string;
}

export interface WebhookRotateSecretParams {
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

export interface WebhookTestParams {
  /**
   * Body param
   */
  event_type?: string;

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

export interface WebhookToggleStatusParams {
  /**
   * Body param
   */
  is_active?: boolean;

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

export declare namespace Webhooks {
  export {
    type AgentEvent as AgentEvent,
    type AgentEventPayload as AgentEventPayload,
    type APIMeta as APIMeta,
    type APIResponseOfWebhookEventTypesList as APIResponseOfWebhookEventTypesList,
    type APIResponseOfWebhookEventsList as APIResponseOfWebhookEventsList,
    type APIResponseOfWebhookSecret as APIResponseOfWebhookSecret,
    type APIResponseOfWebhookTest as APIResponseOfWebhookTest,
    type APIResponseOfWebhooksList as APIResponseOfWebhooksList,
    type APIResponseWebhook as APIResponseWebhook,
    type CallEvent as CallEvent,
    type CallEventPayload as CallEventPayload,
    type ChannelEvent as ChannelEvent,
    type ChannelEventPayload as ChannelEventPayload,
    type ContactEvent as ContactEvent,
    type ContactEventPayload as ContactEventPayload,
    type ErrorDetail as ErrorDetail,
    type InboundMedia as InboundMedia,
    type InboundMessageEvent as InboundMessageEvent,
    type InboundMessageEventPayload as InboundMessageEventPayload,
    type LinkEvent as LinkEvent,
    type LinkEventPayload as LinkEventPayload,
    type MessageEvent as MessageEvent,
    type MessageEventPayload as MessageEventPayload,
    type MutationRequest as MutationRequest,
    type PaginationCursors as PaginationCursors,
    type PaginationMeta as PaginationMeta,
    type TemplateEvent as TemplateEvent,
    type TemplateEventPayload as TemplateEventPayload,
    type WebhookDelivery as WebhookDelivery,
    type WebhookEventType as WebhookEventType,
    type WebhookEventTypesList as WebhookEventTypesList,
    type WebhookEventsList as WebhookEventsList,
    type WebhookResponse as WebhookResponse,
    type WebhookSecret as WebhookSecret,
    type WebhookSenderProfile as WebhookSenderProfile,
    type WebhookSenderProfileConfig as WebhookSenderProfileConfig,
    type WebhookTest as WebhookTest,
    type WebhooksList as WebhooksList,
    type WebhookResponsesWebhooksPage as WebhookResponsesWebhooksPage,
    type WebhookDeliveriesWebhookEventsPage as WebhookDeliveriesWebhookEventsPage,
    type WebhookCreateParams as WebhookCreateParams,
    type WebhookRetrieveParams as WebhookRetrieveParams,
    type WebhookUpdateParams as WebhookUpdateParams,
    type WebhookListParams as WebhookListParams,
    type WebhookDeleteParams as WebhookDeleteParams,
    type WebhookListEventTypesParams as WebhookListEventTypesParams,
    type WebhookListEventsParams as WebhookListEventsParams,
    type WebhookRotateSecretParams as WebhookRotateSecretParams,
    type WebhookTestParams as WebhookTestParams,
    type WebhookToggleStatusParams as WebhookToggleStatusParams,
  };
}
