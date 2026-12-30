// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as TemplatesAPI from './templates';
import * as WebhooksAPI from './webhooks';
import { APIPromise } from '../core/api-promise';
import { ConversationsPage } from '../core/pagination';
import { buildHeaders } from '../internal/headers';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

/**
 * Send a message and follow what happened to it.
 *
 * One endpoint sends on any channel: pass `channel: "sent"` and we pick between SMS, WhatsApp and RCS per recipient using your routing rules, or name a channel to pin it. A send is accepted asynchronously — `POST /v3/messages` returns an id, and delivery is reported through `GET /v3/messages/{id}`, its activities, or a webhook.
 *
 * **A message needs a sender.** What you can send, where, and at what cost is decided by the markets under **Channels**. A `202` can be followed by a routing failure if there is no sender for the destination. Check the individual message status.
 *
 * **A message can be resent.** `POST /v3/messages/{id}/resend` sends a finished message — typically one BLOCKED for insufficient balance — again, as a new message with its own id. It is a new send, not a free retry: every policy runs again, the new message is billed, and its status webhooks fire for its own id. A FILTERED message is never resendable.
 *
 * **A scheduled message can be called off.** `POST /v3/messages/{id}/cancel` cancels a send you scheduled with `scheduled_at`, as long as it has not been released yet. Cancelling is free, fires `message.cancelled`, and is final — a cancelled message cannot be resent.
 */
export class Messages extends APIResource {
  /**
   * Calls off a message you scheduled with `scheduled_at`, before it is released for
   * sending. The message moves to `CANCELLED`, which is terminal, and it is never
   * sent.
   *
   * **Only a SCHEDULED message can be cancelled.** A message that has already been
   * released — queued, in flight, or finished — returns 409. The release sweeper
   * runs continuously, so a cancellation sent within about a minute of the scheduled
   * instant can lose that race and be refused; cancel with time to spare.
   *
   * **One message per call.** A send to many recipients, or on several channels,
   * becomes one message per recipient × channel, each with its own id; cancel the
   * ones you want stopped. There is no bulk cancellation.
   *
   * **Cancelling is free**, and nothing was charged for the hold in the first place
   * — a scheduled message is only priced and billed at release.
   *
   * **The `message.cancelled` event** carries the original `scheduled_at`. Repeating
   * the cancellation returns `200` without creating another event. Webhook delivery
   * can retry. `Idempotency-Key` is honoured.
   *
   * A cancelled message cannot be resent — send a new one.
   *
   * The response is the message itself, in the same shape `GET /v3/messages/{id}`
   * returns, so the `status` you read back is the one now stored on the row, and
   * `scheduled_at` is the time it would have gone out. `GET /v3/messages/{id}` keeps
   * reporting both afterwards.
   *
   * Sent writes CANCELLED before reading the timeline, so the returned `events`
   * includes the cancellation. A separate cached message lookup can briefly show the
   * previous state.
   *
   * @example
   * ```ts
   * const apiResponseOfCancelledMessage =
   *   await client.messages.cancel(
   *     '8ba7b830-9dad-11d1-80b4-00c04fd430c8',
   *   );
   * ```
   */
  cancel(
    id: string,
    params: MessageCancelParams,
    options?: RequestOptions,
  ): APIPromise<APIResponseOfCancelledMessage> {
    const { 'Idempotency-Key': idempotencyKey, 'x-profile-id': xProfileID, ...body } = params;
    return this._client.post(path`/v3/messages/${id}/cancel`, {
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
   * Resends a message you already sent, as a new message, without rebuilding the
   * request. The typical use is recovering a BLOCKED message — for example one
   * refused for insufficient balance — after the account has been topped up.
   *
   * **A resend is a new message.** It gets its own message id, returned in
   * `recipients[0].message_id`, with its own status, delivery attempts and charge.
   * The message you resent is left exactly as it was. Each accepted resend is
   * billed; a client that resends on every failure is charged on every loop.
   *
   * **Every policy runs again.** The resend goes back through the full send pipeline
   * — consent, balance, KYC and channel quota, template approval, quiet hours and
   * channel health — so it can land on BLOCKED, FILTERED or SCHEDULED again rather
   * than being sent, exactly as a fresh send would. Status webhooks (message.queued,
   * message.sent, message.delivered, message.blocked, message.filtered,
   * message.failed) fire for the new message id.
   *
   * **What can be resent.** A message in a terminal state — DELIVERED, FAILED, READ
   * or BLOCKED — or one stuck at SENT for more than 15 minutes. A FILTERED message
   * can never be resent: the recipient opted out or a routing rule refused the send.
   * A message still in flight (QUEUED, PROCESSED, ROUTED), held for quiet hours
   * (SCHEDULED), or SENT less than 15 minutes ago returns 409. A message can be
   * resent more than once, one resend at a time: while an earlier resend of it is
   * still in flight, a new resend returns 409. Each accepted resend is another new
   * message. A resend can itself be resent; the new message's parent is still the
   * original.
   *
   * The resend keeps the channel the message was originally requested on; the
   * channel cannot be changed on a resend. To change channels, send a new message.
   * An identical retry with the same `Idempotency-Key` can replay a stored success.
   * Check the outcome before retrying to avoid duplicate sends.
   *
   * The response has the same shape as `POST /v3/messages`: `recipients` has a
   * single entry whose `message_id` is the new message's id.
   *
   * @example
   * ```ts
   * const messageSendResponse = await client.messages.resend(
   *   '8ba7b830-9dad-11d1-80b4-00c04fd430c8',
   * );
   * ```
   */
  resend(id: string, params: MessageResendParams, options?: RequestOptions): APIPromise<MessageSendResponse> {
    const { 'Idempotency-Key': idempotencyKey, 'x-profile-id': xProfileID, ...body } = params;
    return this._client.post(path`/v3/messages/${id}/resend`, {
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
   * Retrieves the activity log for a specific message. Activities track the message
   * lifecycle including acceptance, processing, sending, delivery, and any errors.
   * Only the newest entry per status is returned, including SCHEDULED, CANCELLED,
   * FILTERED and BLOCKED. SCHEDULED and CANCELLED can carry scheduled_at, the latest
   * hold's due time. Prices are message totals repeated on each activity.
   *
   * @example
   * ```ts
   * const apiResponseOfMessageActivities =
   *   await client.messages.retrieveActivities(
   *     '8ba7b830-9dad-11d1-80b4-00c04fd430c8',
   *   );
   * ```
   */
  retrieveActivities(
    id: string,
    params: MessageRetrieveActivitiesParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<APIResponseOfMessageActivities> {
    const { 'x-profile-id': xProfileID } = params ?? {};
    return this._client.get(path`/v3/messages/${id}/activities`, {
      ...options,
      headers: buildHeaders([
        { ...(xProfileID != null ? { 'x-profile-id': xProfileID } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * Retrieves the current status and details of a message by ID. Includes delivery
   * status, timestamps, and error information if applicable. A message that is or
   * was held for a later time (a send you scheduled with scheduled_at, a quiet-hours
   * hold, or a message you cancelled while it was held) is returned as a
   * ScheduledMessageResponse: the same fields plus scheduled_at, the instant it is
   * held for in UTC — or, on a CANCELLED message, the instant that was called off. A
   * message sent immediately has no scheduled_at key.
   *
   * @example
   * ```ts
   * const apiResponseOfMessage =
   *   await client.messages.retrieveStatus(
   *     '8ba7b830-9dad-11d1-80b4-00c04fd430c8',
   *   );
   * ```
   */
  retrieveStatus(
    id: string,
    params: MessageRetrieveStatusParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<APIResponseOfMessage> {
    const { 'x-profile-id': xProfileID } = params ?? {};
    return this._client.get(path`/v3/messages/${id}`, {
      ...options,
      headers: buildHeaders([
        { ...(xProfileID != null ? { 'x-profile-id': xProfileID } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * Sends a template or plain text to one or more recipients. A `202` confirms
   * acceptance. A missing SMS route can cause a later delivery failure. Supports
   * multi-channel broadcast — when multiple channels are specified (e.g. ["sms",
   * "whatsapp"]), a separate message is created for each distinct (recipient,
   * channel) pair: a recipient or channel listed twice is sent once. To choose which
   * of your own numbers a send goes out from, use 'channels': {"sms": [{"from":
   * ["+12125550000", "+14155550000"]}]}. Each channel holds a list of entries, each
   * with 'from' and optionally 'country' and 'strategy'; 'country' and 'strategy'
   * are stored but not acted on yet, so every entry's numbers apply to every
   * recipient on that channel. Every number listed must be an active sender on your
   * account. Like the other account-level preconditions below, that is checked per
   * message rather than when the request is received: the request is still accepted
   * with 202, and each affected message is reported as BLOCKED with error code
   * BUSINESS_029 on GET /v3/messages/{id} and the message.blocked webhook. Each
   * channel's numbers restrict which numbers that channel may use; it does not
   * choose channels — 'channel' does, and the two can be combined. With 'channel'
   * left at auto-detect, a recipient best served by a channel you listed no numbers
   * for still goes out on it. Where several of the listed numbers could serve a
   * recipient, routing prefers the one whose area code matches theirs. Keys: sms,
   * whatsapp, rcs, mms. Returns immediately with per-recipient message IDs for async
   * tracking via webhooks or the GET /v3/messages/{id} endpoint. Use sandbox: true
   * to simulate without template lookup, message storage, queueing, callbacks or
   * charges. An omitted or false flag allows delivery. On a live send, an unknown
   * template returns 404 (RESOURCE_002), and an explicitly requested channel without
   * template approval can return 400 (BUSINESS_012). Later preconditions include
   * insufficient balance, a template not approved for sending, or free-form content
   * with no open conversation with the contact. These later gates can produce
   * BLOCKED after 202 on GET /v3/messages/{id} and the message.blocked webhook. To
   * send later, set scheduled_at (ISO-8601 with an explicit UTC offset; a value
   * without one is rejected) between 1 minute and 30 days ahead: the response is a
   * ScheduledSendMessageResponse (the same fields plus scheduled_at; status is still
   * QUEUED). A message held as SCHEDULED becomes eligible for asynchronous release
   * at that time, and a message.scheduled webhook fires once it is held. Balance and
   * template approval are evaluated at release, not at acceptance. Quiet hours are
   * not checked when the request is accepted: if the time falls inside a legally
   * protected quiet-hours window for a recipient, that message is moved to the next
   * allowed time at release and a second message.scheduled webhook reports the new
   * scheduled_at. An account may hold at most 1,000,000 scheduled messages at once:
   * a message scheduled past that is reported as BLOCKED (LIMIT_001) instead of
   * being held. Pass an optional agent_id (UUID of one of your non-retired Sent
   * Agents) to hand off each recipient to that agent once their message is accepted
   * by the provider (SENT). For scheduled messages, enrollment runs after release
   * when the message is sent; cancelled, blocked, or failed sends (including carrier
   * failures received before enrollment runs) are not enrolled, and a carrier
   * failure arriving after enrollment ends the newly created instance if no turn has
   * started yet. The agent's configured mode governs routing and wakes, and the
   * transactional send does not count against the agent's spend cap.
   *
   * @example
   * ```ts
   * const messageSendResponse = await client.messages.send({
   *   channel: ['sms', 'whatsapp'],
   *   sandbox: true,
   *   template: {
   *     id: '7ba7b820-9dad-11d1-80b4-00c04fd430c8',
   *     parameters: { name: 'John Doe', order_id: '12345' },
   *   },
   *   to: ['+14155551234', '+14155555678'],
   * });
   * ```
   */
  send(params: MessageSendParams, options?: RequestOptions): APIPromise<MessageSendResponse> {
    const { 'Idempotency-Key': idempotencyKey, 'x-profile-id': xProfileID, ...body } = params;
    return this._client.post('/v3/messages', {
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

export type MessagesConversationsPage = ConversationsPage<Message>;

/**
 * Standard API response envelope for all v3 endpoints
 */
export interface APIResponseOfCancelledMessage {
  /**
   * The response data (null if error)
   */
  data?: CancelledMessage | null;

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
export interface APIResponseOfMessage {
  /**
   * Message response for v3 API — same shape as v2 with snake_case JSON conventions.
   *
   * The shape of a message that was sent immediately: it never has a scheduled_at
   * key. A message that is or was held for a later instant is a
   * ScheduledMessageResponse, and the endpoint decides which of the two to answer
   * with. From always returns this type.
   */
  data?: Message | null;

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
export interface APIResponseOfMessageActivities {
  /**
   * Response for GET /messages/{id}/activities
   */
  data?: MessageActivities | null;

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
 * Message response for v3 API — same shape as v2 with snake_case JSON conventions.
 *
 * The shape of a message that was sent immediately: it never has a scheduled_at
 * key. A message that is or was held for a later instant is a
 * ScheduledMessageResponse, and the endpoint decides which of the two to answer
 * with. From always returns this type.
 */
export interface CancelledMessage extends Omit<Message, 'scheduled_at'> {
  /**
   * The send time that was called off, in UTC — the scheduled_at the message was
   * being held for, whether you set it or the recipient's quiet hours moved it
   * there. Omitted only for a held message that carried no recorded instant.
   */
  scheduled_at?: string | null;
}

/**
 * Message response for v3 API — same shape as v2 with snake_case JSON conventions.
 *
 * The shape of a message that was sent immediately: it never has a scheduled_at
 * key. A message that is or was held for a later instant is a
 * ScheduledMessageResponse, and the endpoint decides which of the two to answer
 * with. From always returns this type.
 */
export interface Message {
  id?: string;

  active_contact_price?: number | null;

  channel?: string;

  contact_id?: string;

  created_at?: string;

  customer_id?: string;

  direction?: string;

  events?: Array<MessageStatusEvent> | null;

  /**
   * Structured message body format for database storage. Preserves channel-specific
   * components (header, header media, body, footer, buttons, MMS subject and media).
   *
   * Persisted as the messageBody jsonb column on Messages. Every write path goes
   * through MessageUtils.MessageBodyJsonOptions, which writes nulls, so the envelope
   * shape is stable regardless of channel or status. Anything that rebuilds this
   * object field by field — the four IMessageBodyStrategy implementations and
   * MessageUtils.BuildSegmentBody — has to carry every member, or that member is
   * silently dropped on whichever path forgot it.
   */
  message_body?: MessageBody | null;

  /**
   * When this message is another send of a message you sent earlier, the id of that
   * original message; null for every other message. Always the first message,
   * however many sends lie between them.
   */
  parent_message_id?: string | null;

  phone?: string;

  phone_international?: string;

  price?: number | null;

  /**
   * A human-readable sentence for reason_code, for example "Insufficient balance".
   * Omitted whenever reason_code is.
   */
  reason?: string | null;

  /**
   * Why the message is at its current status, as a stable platform code such as
   * DELIVERY_007, BUSINESS_003 or DELIVERY_003. Present when the current status is
   * FAILED, FILTERED or BLOCKED and the lifecycle was loaded; omitted otherwise.
   * Switch on this rather than on reason: the code is stable, the wording may be
   * improved. It is the platform's classification of the outcome, never a carrier or
   * vendor code.
   */
  reason_code?: string | null;

  region_code?: string;

  /**
   * UTC release time when the message was scheduled. Omitted for immediate sends.
   */
  scheduled_at?: string;

  status?: string;

  template_category?: string | null;

  template_id?: string | null;

  template_name?: string | null;
}

/**
 * Response for GET /messages/{id}/activities
 */
export interface MessageActivities {
  /**
   * List of activity events ordered by most recent first
   */
  activities?: Array<MessageActivity>;

  /**
   * The message ID these activities belong to
   */
  message_id?: string;

  /**
   * Pagination metadata for list responses
   */
  pagination?: WebhooksAPI.PaginationMeta;
}

/**
 * A single message activity event for v3 API.
 *
 * SCHEDULED and CANCELLED can carry scheduled_at.
 */
export interface MessageActivity {
  /**
   * Total active contact markup for the message, repeated on each activity to four
   * decimal places.
   */
  active_contact_price?: string | null;

  /**
   * Human-readable description of the activity
   */
  description?: string;

  /**
   * Sender phone number for this activity (the customer's sending number for
   * outbound, the external sender for inbound). Null when not reported by the
   * provider.
   */
  from?: string | null;

  /**
   * Total channel cost for the message, repeated on each activity to four decimal
   * places.
   */
  price?: string | null;

  /**
   * A human-readable sentence for reason_code, for example "The recipient is not
   * registered on this channel" Omitted whenever reason_code is.
   */
  reason?: string | null;

  /**
   * Why the message reached this status, as a stable platform code such as
   * DELIVERY_007 or BUSINESS_003. Present on FAILED, FILTERED and BLOCKED
   * activities; omitted on every status that needs no explanation. Switch on this
   * rather than on reason: the code is stable, the wording may be improved. Same
   * wire name and vocabulary as on the message and the webhook.
   */
  reason_code?: string | null;

  /**
   * Due time in UTC on SCHEDULED or the time called off on CANCELLED. If quiet hours
   * move the hold, the timeline returns only the later SCHEDULED entry.
   */
  scheduled_at?: string | null;

  /**
   * Activity status. Outbound: QUEUED, PROCESSED, ROUTED, SCHEDULED, SENT,
   * DELIVERED, READ, FAILED, CANCELLED, FILTERED, BLOCKED. Inbound (from contact):
   * RECEIVED (terminal).
   */
  status?: string;

  /**
   * When this activity occurred
   */
  timestamp?: string;
}

/**
 * Structured message body format for database storage. Preserves channel-specific
 * components (header, header media, body, footer, buttons, MMS subject and media).
 *
 * Persisted as the messageBody jsonb column on Messages. Every write path goes
 * through MessageUtils.MessageBodyJsonOptions, which writes nulls, so the envelope
 * shape is stable regardless of channel or status. Anything that rebuilds this
 * object field by field — the four IMessageBodyStrategy implementations and
 * MessageUtils.BuildSegmentBody — has to carry every member, or that member is
 * silently dropped on whichever path forgot it.
 */
export interface MessageBody {
  buttons?: Array<MessageButton> | null;

  /**
   * How many RCS rich cards the message sent in its card message: one is a
   * standalone card, more is a carousel. Null on every other message, and on a card
   * message recorded before it was kept (RcsBillingUnits then counts CardMedia).
   * CardMedia cannot say it, as a card needs no image.
   */
  cardCount?: number | null;

  /**
   * The images and videos of the RCS rich cards a message sent, in card order; null
   * on every other message. The cards' titles and descriptions are lines of Content
   * and their suggestions are in Buttons, so history and the inbox show them as they
   * show any message.
   *
   * Not Media: a replay resends that as the request's attachments
   * (MessageReplayCommandBuilder), which would turn a card's picture into an MMS
   * attachment or a WhatsApp header on the next attempt.
   */
  cardMedia?: Array<MessageMedia> | null;

  content?: string;

  /**
   * The answers to a WhatsApp Flow, with the message the contact answered. The
   * answers are kept as WhatsApp returned them, keyed by the Flow's own field names,
   * which only the customer who built the Flow knows the meaning of.
   */
  flowResponse?: MessageBody.FlowResponse | null;

  footer?: string | null;

  header?: string | null;

  /**
   * The media asset that rode a message's header, recorded as sent.
   */
  headerMedia?: MessageHeaderMedia | null;

  /**
   * Media recorded with the message, including MMS attachments, RCS files and
   * template media, and captured inbound attachments.
   *
   * Persisted rather than derived because a resend and a curfew release rebuild the
   * send from the stored row — MessageReplayCommandBuilder reads templateId and
   * templateVariables and nothing else — so media that lives only on the original
   * request would silently turn a replayed MMS into a text message.
   */
  media?: Array<MessageMedia> | null;

  /**
   * MMS subject line. Null on every other channel.
   */
  subject?: string | null;
}

export namespace MessageBody {
  /**
   * The answers to a WhatsApp Flow, with the message the contact answered. The
   * answers are kept as WhatsApp returned them, keyed by the Flow's own field names,
   * which only the customer who built the Flow knows the meaning of.
   */
  export interface FlowResponse {
    answers?: unknown;

    /**
     * The Flow the message's button opened, as the message recorded it.
     */
    flowId?: string | null;

    /**
     * The message whose Flow was submitted; null when the reply names none this
     * customer sent.
     */
    inReplyTo?: string | null;

    /**
     * The template that message was sent from.
     */
    templateId?: string | null;
  }
}

export interface MessageButton {
  /**
   * The event a calendar button adds: title, start and end as ISO 8601 date-times,
   * and a description.
   */
  event?: MessageButton.Event | null;

  /**
   * The place a view_location button shows: its coordinates, and the label on the
   * pin.
   */
  location?: MessageButton.Location | null;

  postbackData?: string | null;

  text?: string | null;

  type?: string;

  value?: string;

  /**
   * A url button whose page RCS opens inside the chat: FULL, HALF or TALL, as Google
   * names the sizes. Null opens it in the browser.
   */
  webview?: string | null;
}

export namespace MessageButton {
  /**
   * The event a calendar button adds: title, start and end as ISO 8601 date-times,
   * and a description.
   */
  export interface Event {
    description?: string | null;

    end?: string;

    start?: string;

    title?: string;
  }

  /**
   * The place a view_location button shows: its coordinates, and the label on the
   * pin.
   */
  export interface Location {
    label?: string | null;

    latitude?: string;

    longitude?: string;
  }
}

/**
 * One entry of a channel's list in Channels, e.g. {"country": "US", "from":
 * ["+15559990002", "+15559990003"], "strategy": "sticky"}.
 */
export interface MessageChannelOptions {
  /**
   * Recipient country this entry is meant for (ISO 3166-1 alpha-2, e.g. US).
   * Optional. Accepted and stored, not acted on yet.
   */
  country?: string | null;

  /**
   * Sender numbers in E.164. Each must be an active sender on your account for this
   * channel. That is account state rather than request shape, so it is decided per
   * message: the request is accepted with 202 and a message naming an unusable
   * number is recorded BLOCKED with error code BUSINESS_029.
   */
  from?: Array<string> | null;

  /**
   * How to pick a number from From, e.g. sticky or geo. Optional. Accepted and
   * stored, not acted on yet.
   */
  strategy?: string | null;
}

/**
 * The media asset that rode a message's header, recorded as sent.
 */
export interface MessageHeaderMedia {
  /**
   * image, video, document, gif (legacy WhatsApp header) or animation (content
   * template).
   */
  type?: string;

  /**
   * The https URL the caller supplied for this send. Never the template's stored
   * props.sample, which is Meta's expiring header_handle rather than what was
   * delivered.
   */
  url?: string;
}

/**
 * One attachment on a message, in either direction — and in both, a URL somebody
 * else hosts.
 *
 * Outbound: the customer supplied a public URL and we handed it to the carrier.
 * Inbound: the carrier hosts the file and we record where. sent.dm never holds the
 * bytes, so there is no key, no expiry bookkeeping and nothing minted per read —
 * what is stored is what is served.
 *
 * An inbound link expires on the carrier's own schedule and is unauthenticated.
 * That is the customer's to manage, and it is documented where they will see it
 * rather than only here — a recipient who needs an attachment to outlive that
 * window copies it on receipt.
 *
 * Storing a presigned URL is the specific mistake this shape still avoids:
 * M260826130000 and M260826140000 exist because RCS assets were stored as signed
 * URLs and went stale. Nothing here is signed.
 */
export interface MessageMedia {
  /**
   * One of MmsMediaTypes when the content type is known. Advisory — a reader should
   * trust the fetched object's own Content-Type.
   */
  mediaType?: string | null;

  /**
   * Content type as the provider declared it. Null when it declared none.
   */
  mimeType?: string | null;

  /**
   * Size as the provider declared it. Never measured here — nothing downloads the
   * file.
   */
  sizeBytes?: number | null;

  /**
   * Inbound only: the SHA-256 the provider declared alongside the attachment, when
   * it declared one. Relayed to the customer so they can verify what they fetch
   * matches what the carrier said it sent. It is the only integrity signal available
   * on an attachment nobody here has read.
   */
  sourceHashSha256?: string | null;

  /**
   * Outbound RCS only: the picture the phone shows while the file loads. Null when
   * none was given.
   */
  thumbnailUrl?: string | null;

  /**
   * Where the file lives. Outbound: the URL the customer gave us and the carrier
   * fetched. Inbound: the URL the carrier hosts it at, relayed unchanged.
   */
  url?: string | null;
}

/**
 * What one recipient of a send got, as the API reports it.
 */
export interface MessageRecipient {
  /**
   * Body preview when available. Automatic routing can show an SMS preview before
   * the final channel is selected. A preview longer than 4,096 characters is cut
   * there. Simulated recipients can omit it.
   */
  body?: string | null;

  /**
   * Requested channel: sms, whatsapp, rcs or mms. Automatic routing returns sent on
   * live requests and can be null in sandbox.
   */
  channel?: string | null;

  /**
   * Identifier for tracking this recipient's message.
   */
  message_id?: string;

  /**
   * Recipient as supplied, which can omit the leading plus.
   */
  to?: string;
}

/**
 * Standard API response envelope for all v3 endpoints
 */
export interface MessageSendResponse {
  /**
   * The result of a multi-recipient send.
   *
   * Declared here rather than in the service layer. POST /v3/messages used to
   * publish MessageSendResult — a type in Common.Services.Messaging.Contracts — so
   * the public contract was whatever the send service happened to return, and
   * changing that service for an internal reason changed the API. The service keeps
   * its result; this is what a caller sees, and the mapping between them is a
   * decision the endpoint makes.
   *
   * The shape of an immediate send: it never has a scheduled_at key. A send that
   * carried scheduled_at is a ScheduledSendMessageResponse, and the endpoint decides
   * which of the two to answer with. From always returns this type.
   */
  data?: MessageSendResult | null;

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
 * The result of a multi-recipient send.
 *
 * Declared here rather than in the service layer. POST /v3/messages used to
 * publish MessageSendResult — a type in Common.Services.Messaging.Contracts — so
 * the public contract was whatever the send service happened to return, and
 * changing that service for an internal reason changed the API. The service keeps
 * its result; this is what a caller sees, and the mapping between them is a
 * decision the endpoint makes.
 *
 * The shape of an immediate send: it never has a scheduled_at key. A send that
 * carried scheduled_at is a ScheduledSendMessageResponse, and the endpoint decides
 * which of the two to answer with. From always returns this type.
 */
export interface MessageSendResult {
  recipients?: Array<MessageRecipient>;

  /**
   * UTC release time when the message was scheduled. Omitted for immediate sends.
   */
  scheduled_at?: string;

  /**
   * QUEUED: the batch is accepted. A request that carried scheduled_at is QUEUED
   * here too; each message moves to SCHEDULED once it is held, as GET
   * /v3/messages/{id} and the message.scheduled webhook report.
   */
  status?: string;

  template_id?: string;

  template_name?: string;
}

/**
 * Represents a status change event in a message's lifecycle (v3)
 */
export interface MessageStatusEvent {
  status: string;

  timestamp: string;

  description?: string | null;

  /**
   * A human-readable sentence for reason_code. Omitted whenever reason_code is.
   */
  reason?: string | null;

  /**
   * Why the message reached this status, as a stable platform code such as
   * DELIVERY_007. Present on FAILED, FILTERED and BLOCKED events; omitted on every
   * status that needs no explanation. Same wire name and vocabulary as on the
   * activities list and the webhook.
   */
  reason_code?: string | null;
}

export interface MessageCancelParams {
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

export interface MessageResendParams {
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

export interface MessageRetrieveActivitiesParams {
  /**
   * An organization can select one of its profiles. The caller's own UUID leaves
   * scope unchanged. A profile key cannot select another account.
   */
  'x-profile-id'?: string;
}

export interface MessageRetrieveStatusParams {
  /**
   * An organization can select one of its profiles. The caller's own UUID leaves
   * scope unchanged. A profile key cannot select another account.
   */
  'x-profile-id'?: string;
}

export interface MessageSendParams {
  /**
   * Body param: Optional Sent Agent ID to hand this conversation off to. The agent
   * must belong to your account and must not be stopped or archived. Each recipient
   * is enrolled with the agent asynchronously once their message is accepted by the
   * provider (SENT), including when a scheduled message is released, and the agent's
   * configured mode governs routing and wakes. Cancelled, blocked, or failed sends
   * (including carrier failures received before enrollment runs) are not enrolled,
   * and a carrier failure arriving after enrollment ends the newly created instance
   * if no turn has started yet. Transactional sends with agent_id do not count
   * against the agent's spend cap or billing.
   */
  agent_id?: string | null;

  /**
   * Body param: Channels to broadcast on, e.g. ["whatsapp", "sms"]. Each channel
   * produces a separate message per recipient. A channel listed more than once is
   * sent on once, so each recipient gets at most one message per distinct channel.
   * "sent" = auto-detect. Defaults to ["sent"] (auto-detect) if omitted.
   */
  channel?: Array<string> | null;

  /**
   * Body param: Which of your own numbers to send from, keyed by channel, each
   * channel holding a list of entries: {"sms": [{"country": "US", "from":
   * ["+12125550000", "+14155550000"]}, {"from": ["+447700800001"]}]}. Any real
   * channel may be a key; sent, which is auto-detect rather than a channel, is
   * rejected. country and strategy are accepted and stored but not acted on yet:
   * every entry's numbers apply to every recipient on that channel.
   *
   * This does not choose channels — Channel does, and the two combine: "channel":
   * ["sms"] with an sms list sends on SMS from those numbers. Each list only narrows
   * which of its own channel's routes may win, so with Channel left at auto-detect a
   * recipient best served by a channel with no list still goes out on it. Routing
   * itself is unchanged: the same rules are scored and ranked the same way, with
   * routes pinned to numbers you did not list removed from the running.
   *
   * Each channel's list is independent: an sms list does not restrict MMS. To choose
   * the numbers a message may go out from as MMS, name them under mms. MMS sends
   * from your SMS numbers, so an mms list may name any of your active SMS numbers
   * whose market carries MMS — the ones listed under mms in your channels.
   *
   * Every number must be an active sender on your account. The request itself is
   * still accepted (202) if one is not — like every other send-time rule, that is
   * decided per message, so each affected message is recorded BLOCKED with error
   * code BUSINESS_029 and reported on GET /v3/messages and the status webhook.
   */
  channels?: { [key: string]: Array<MessageChannelOptions> } | null;

  /**
   * Body param: Attachments for this send, as publicly fetchable https URLs. Used by
   * the MMS channel and ignored by every other one.
   *
   * Supplying these replaces the media on the template's mms body rather than adding
   * to it, so a template can hold a default creative while a caller still sends
   * something recipient-specific.
   *
   * Their presence is also what makes a message eligible for MMS on an auto-detect
   * send: a message with nothing attached is delivered as SMS, because an MMS with
   * no media is a more expensive text message. For the same reason a send that names
   * mms in channel with nothing attached, here or on the template, is refused with
   * a 400.
   *
   * The recipient's carrier fetches each URL after the send is accepted, so it must
   * stay publicly reachable — a link that expires, or one behind auth, arrives as a
   * failed message.
   */
  media_urls?: Array<string> | null;

  /**
   * Body param: Set to true to simulate this change. Validation can read live data.
   * Rate limits and replay handling still apply.
   */
  sandbox?: boolean;

  /**
   * Body param: Optional future send time as an ISO-8601 timestamp with an explicit
   * UTC offset, e.g. 2026-10-01T09:00:00+02:00 or 2026-10-01T07:00:00Z. A value
   * without an offset is rejected (400) rather than read in the server's zone. The
   * offset only fixes the instant: it is stored and echoed in UTC as scheduled_at.
   * Omit to send now. Must be at least one minute ahead and at most 30 days ahead.
   * The initial response is QUEUED. A held message becomes SCHEDULED and eligible
   * for asynchronous release at that time. Quiet hours, balance and template
   * approval are evaluated at release, not at acceptance: a message whose time falls
   * inside a recipient's protected quiet-hours window is moved to the next allowed
   * time and a second message.scheduled webhook reports the new scheduled_at.
   */
  scheduled_at?: string | null;

  /**
   * Body param: Subject line for this send, overriding the template's. MMS only;
   * ignored on every other channel. Most handsets render it above the body, some
   * ignore it entirely.
   */
  subject?: string | null;

  /**
   * Body param: SDK-style template reference: resolve by id, by slug or by name
   * (exactly one), with optional parameters.
   */
  template?: TemplatesAPI.TemplateRef | null;

  /**
   * Body param: Plain-text (free-form) message body, at most 4,096 characters.
   * Provide either Template or this.
   */
  text?: string | null;

  /**
   * Body param: Recipient numbers that can be normalized to E.164. Responses can
   * echo the input without a leading plus. A number listed more than once, in any
   * format, is sent to once. The deployment's recipient limit applies (default 1,000
   * per request).
   */
  to?: Array<string>;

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

export declare namespace Messages {
  export {
    type APIResponseOfCancelledMessage as APIResponseOfCancelledMessage,
    type APIResponseOfMessage as APIResponseOfMessage,
    type APIResponseOfMessageActivities as APIResponseOfMessageActivities,
    type CancelledMessage as CancelledMessage,
    type Message as Message,
    type MessageActivities as MessageActivities,
    type MessageActivity as MessageActivity,
    type MessageBody as MessageBody,
    type MessageButton as MessageButton,
    type MessageChannelOptions as MessageChannelOptions,
    type MessageHeaderMedia as MessageHeaderMedia,
    type MessageMedia as MessageMedia,
    type MessageRecipient as MessageRecipient,
    type MessageSendResponse as MessageSendResponse,
    type MessageSendResult as MessageSendResult,
    type MessageStatusEvent as MessageStatusEvent,
    type MessageCancelParams as MessageCancelParams,
    type MessageResendParams as MessageResendParams,
    type MessageRetrieveActivitiesParams as MessageRetrieveActivitiesParams,
    type MessageRetrieveStatusParams as MessageRetrieveStatusParams,
    type MessageSendParams as MessageSendParams,
  };
}
