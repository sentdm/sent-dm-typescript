// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as TemplatesAPI from './templates';
import * as WebhooksAPI from './webhooks';
import { APIPromise } from '../core/api-promise';
import { PagePromise, TemplatesPage, type TemplatesPageParams } from '../core/pagination';
import { buildHeaders } from '../internal/headers';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

/**
 * Reusable message bodies with named variables.
 *
 * A template is substituted at send time from the values you pass, so the copy lives here rather than in your application. WhatsApp templates additionally need Meta's approval before they can be sent, and a template's channel status reports where that stands — an approved SMS template and an unapproved WhatsApp one are the same template in two states.
 */
export class Templates extends APIResource {
  /**
   * Creates a new message template with header, body, footer, and buttons. The
   * template can be submitted for review immediately or saved as draft for later
   * submission. `name` is optional: when omitted or blank, a name is generated from
   * the template's content. It can be changed afterwards with
   * `PUT /v3/templates/{id}`. `definition` is either a legacy definition or an STL
   * document (an object with `stlVersion`, see stl.schema.json). An STL template
   * left without `name` or `language` (or with `language` set to `AUTO`) gets them
   * from its text, and one left without `category` gets one too; its optional
   * `channel_definitions` gives channels STL documents of their own (for example
   * `sms`), and `submit_for_review` submits it. It answers `content_format: content`
   * with the STL under `pending` until a version is approved. An STL template's
   * `language` can be changed with `PUT /v3/templates/{id}`; WhatsApp takes it with
   * the next version submitted. An STL document that is not valid answers 400
   * VALIDATION_001 with `details` keyed by the path inside it (for example
   * `definition.buttons.0.url`, or `channel_definitions.sms.body` for a channel's
   * own).
   *
   * Legacy definitions are deprecated and stop being accepted on 1 March 2027; write
   * templates as STL (an object with `stlVersion`). A request whose `definition` is
   * a legacy one is answered with the headers `Deprecation: true` and
   * `Link: <https://sent.dm/stl/1.0/stl.schema.json>; rel="successor-version"`.
   *
   * @example
   * ```ts
   * const apiResponseTemplate = await client.templates.create({
   *   category: 'MARKETING',
   *   definition: {
   *     body: { ... },
   *     definitionVersion: '1.0',
   *   },
   *   language: 'en_US',
   *   name: 'Welcome Message',
   *   sandbox: true,
   * });
   * ```
   */
  create(params: TemplateCreateParams, options?: RequestOptions): APIPromise<APIResponseTemplate> {
    const { 'Idempotency-Key': idempotencyKey, 'x-profile-id': xProfileID, ...body } = params;
    return this._client.post('/v3/templates', {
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
   * Retrieves a specific template by its ID. `status` and `definition` describe what
   * the template sends now; for a template written as content (STL,
   * `content_format: content`), `definition` is the STL document, null until a
   * version is approved. `versions` lists the latest version and each older one a
   * channel still needs, newest first, with its content and its review on each
   * channel: `live` says which version a channel sends. An edit not submitted yet is
   * listed as `DRAFT`. The `version` query parameter returns that version alone in
   * `versions` (404 when the template has no such version, 400 for a number below
   * 1). A legacy template keeps no earlier versions and lists the current one as
   * version 1. Example:
   * `"definition": { "stlVersion": "1.0", "body": "Your order shipped" }`.
   *
   * @example
   * ```ts
   * const apiResponseTemplate = await client.templates.retrieve(
   *   '7ba7b820-9dad-11d1-80b4-00c04fd430c8',
   * );
   * ```
   */
  retrieve(
    id: string,
    params: TemplateRetrieveParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<APIResponseTemplate> {
    const { 'x-profile-id': xProfileID, ...query } = params ?? {};
    return this._client.get(path`/v3/templates/${id}`, {
      query,
      ...options,
      headers: buildHeaders([
        { ...(xProfileID != null ? { 'x-profile-id': xProfileID } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * Updates an existing template's name, category, language, definition, or submits
   * it for review. While a legacy template is in review (status PENDING, or any
   * channel awaiting a verdict) its definition, category and language are frozen and
   * a resubmission is refused — those requests answer 409 CONFLICT_006. The display
   * name stays editable throughout.
   *
   * A legacy template's `definition`, `category` and `language` are editable only
   * from status DRAFT, REJECTED or APPROVED. An edit to any of them on a legacy
   * template in another state (PAUSED, DISABLED or REVOKED) is refused with 400
   * VALIDATION_001 and the detail "Template (except display name) cannot be updated
   * unless it is in draft or rejected status"; `name` stays editable in every state.
   * `submit_for_review` on a PAUSED, DISABLED or REVOKED template is accepted and
   * answers 200, but opens no review and does not move the status — only the
   * reviewer can reinstate it.
   *
   * For legacy templates, save edits first and request review separately.
   * `submit_for_review: true` submits the stored version and can return 200 without
   * applying other edits. Changes to approved content take effect immediately.
   * Channels in re-review stop sending until approved again. A requested
   * AUTHENTICATION category becomes UTILITY when the new or retained definition has
   * a header.
   *
   * Protected onboarding templates can return 400 BUSINESS*030. Legacy display names
   * reserve the `sent*` prefix.
   *
   * None of those status rules applies to an STL template: its draft is editable in
   * any state, also while a version is in review, and what it sends changes only
   * once a submitted version is approved.
   *
   * An STL template (`content_format: content`) takes `definition` as an STL
   * document (an object with `stlVersion`, see stl.schema.json), and
   * `channel_definitions` for channels with a document of their own (for example
   * `rcs`; a null value takes it away). Either replaces the draft;
   * `submit_for_review` then submits it as the next version, or answers the version
   * already submitted when nothing changed. An STL document that is not valid
   * answers 400 VALIDATION_001 with `details` keyed by the path inside it (for
   * example `definition.buttons.0.url`, or `channel_definitions.rcs.body`). A
   * document that fails that schema check writes nothing; a submit refused for
   * readiness keeps the draft just saved (and `name`, `category` and `language`). An
   * STL template's `language` can change at any time. WhatsApp takes it with the
   * next submit, also when the content is unchanged, and keeps sending the approved
   * version in its own language until WhatsApp approves the new one. An STL
   * `definition` or `channel_definitions` on a legacy template answers 400
   * VALIDATION_001, and a legacy `definition` on an STL template answers 409
   * CONFLICT_026.
   *
   * Legacy definitions are deprecated and stop being accepted on 1 March 2027; write
   * templates as STL (an object with `stlVersion`). A request whose `definition` is
   * a legacy one is answered with the headers `Deprecation: true` and
   * `Link: <https://sent.dm/stl/1.0/stl.schema.json>; rel="successor-version"`.
   *
   * @example
   * ```ts
   * const apiResponseTemplate = await client.templates.update(
   *   '7ba7b820-9dad-11d1-80b4-00c04fd430c8',
   * );
   * ```
   */
  update(
    id: string,
    params: TemplateUpdateParams,
    options?: RequestOptions,
  ): APIPromise<APIResponseTemplate> {
    const { 'Idempotency-Key': idempotencyKey, 'x-profile-id': xProfileID, ...body } = params;
    return this._client.put(path`/v3/templates/${id}`, {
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
   * Retrieves a paginated list of message templates for the authenticated customer.
   * Supports filtering by status, category, and search term. Each template's
   * `channel_statuses` says where it stands on each channel it was submitted for;
   * `definition` is what the template sends now, null for a template written as
   * content (STL) until a version is approved. `GET /v3/templates/{id}` has its
   * versions and their content.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const template of client.templates.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    params: TemplateListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<TemplatesListTemplatesTemplatesPage, TemplatesList.Template> {
    const { 'x-profile-id': xProfileID, ...query } = params ?? {};
    return this._client.getAPIList('/v3/templates', TemplatesPage<TemplatesList.Template>, {
      query,
      ...options,
      headers: buildHeaders([
        { ...(xProfileID != null ? { 'x-profile-id': xProfileID } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * Soft-deletes a template and can remove its automatic profile copies. Protected
   * onboarding and required auto-reply templates return 400 BUSINESS_030.
   * `delete_from_meta: true` requests best-effort Meta cleanup, skipped for
   * non-imported drafts and previously deleted templates. An STL template's Meta
   * templates (one for each version registered with Meta) are deleted only with
   * `delete_from_meta: true`; one another template still sends with (an account
   * sharing the WhatsApp Business Account), or one Meta fails to delete, is left at
   * Meta. A 204 confirms local deletion only.
   *
   * @example
   * ```ts
   * await client.templates.delete(
   *   '7ba7b820-9dad-11d1-80b4-00c04fd430c8',
   * );
   * ```
   */
  delete(
    id: string,
    params: TemplateDeleteParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<void> {
    const { 'x-profile-id': xProfileID, ...body } = params ?? {};
    return this._client.delete(path`/v3/templates/${id}`, {
      body,
      ...options,
      headers: buildHeaders([
        { Accept: '*/*', ...(xProfileID != null ? { 'x-profile-id': xProfileID } : undefined) },
        options?.headers,
      ]),
    });
  }
}

export type TemplatesListTemplatesTemplatesPage = TemplatesPage<TemplatesList.Template>;

/**
 * Standard API response envelope for all v3 endpoints
 */
export interface APIResponseOfTemplatesList {
  /**
   * A paginated list of templates.
   */
  data?: TemplatesList | null;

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
export interface APIResponseTemplate {
  /**
   * Template response for v3 API
   */
  data?: Template | null;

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
 * Configuration for AUTHENTICATION category templates
 */
export interface AuthenticationConfig {
  /**
   * Whether to add the security recommendation text: "For your security, do not
   * share this code."
   */
  addSecurityRecommendation?: boolean;

  /**
   * Code expiration time in minutes (1-90). If set, adds footer: "This code expires
   * in X minutes."
   */
  codeExpirationMinutes?: number | null;
}

/**
 * Template response for v3 API
 */
export interface Template {
  /**
   * Which customer owns this — the key's own, or the profile named in x-profile-id.
   * Says whose resource this is, which the resource's own id does not.
   */
  customer_id: string;

  /**
   * Unique template identifier
   */
  id?: string;

  /**
   * Which consent keyword this template answers, when it is one of Sent's
   * auto-replies: OPT_IN, OPT_OUT, HELP, or OTHER for a customer-defined keyword.
   * Null for an ordinary template, and omitted from the response, so its presence is
   * the answer to "is this an auto-reply".
   *
   * Deliberately not required, unlike CustomerId, even though the same "no single
   * mapper" argument applies: NJsonSchema publishes a C# required member in the
   * schema's required array, so the contract would have advertised a field this
   * response omits for every ordinary template, and a generated client could refuse
   * the common case. A compile-time guard is not worth a wrong published contract.
   * Every mapping site sets it explicitly, and TemplateResponseSchemaTests pins the
   * field as optional so it cannot be reintroduced.
   */
  auto_reply_action?: string | null;

  /**
   * Where the auto-reply applies, with auto_reply_number_type and auto_reply_sender:
   * the channel (sms, whatsapp, rcs), on sms narrowed to one number type or one of
   * the account's own numbers. All absent: the whole account. Read-only here; set in
   * the dashboard.
   */
  auto_reply_channel?: string | null;

  auto_reply_number_type?: string | null;

  auto_reply_sender?: string | null;

  /**
   * Template category: MARKETING, UTILITY, AUTHENTICATION
   */
  category?: string;

  /**
   * The channels this template's definition can render on, in canonical order: sms,
   * whatsapp, rcs, mms.
   *
   * Derived from the definition's body, mirroring each channel's send-time fallback
   * chain, so a channel is listed only when a real body would be produced for it:
   * SMS reads sms ?? multiChannel, WhatsApp reads whatsapp ?? multiChannel, and RCS
   * and MMS read rcs ?? multiChannel ?? sms and mms ?? multiChannel ?? sms. A
   * multiChannel body therefore reports all four, and the extra SMS fallback is why
   * an sms/whatsapp pair reports RCS and MMS too.
   *
   * This says what the content can render on, not what may be sent: sending also
   * needs the template approved for that channel, and MMS needs an attachment, from
   * media_urls or the template's mms body.
   */
  channels?: Array<string> | null;

  /**
   * legacy for a template with a definition, or content for one written as content
   * (STL)
   */
  content_format?: string;

  /**
   * When the template was created
   */
  created_at?: string;

  /**
   * What the template sends, in the shape a create or an update takes, so a caller
   * can read what the template says before it sends it. For a template written as
   * content (STL), the document of the newest version some channel sends, null while
   * none does. versions on GET /v3/templates/{id} has each version's, and says which
   * one a channel sends.
   */
  definition?: TemplateDefinition | Template.StlMessage | unknown | null;

  /**
   * Whether the template is published and active
   */
  is_published?: boolean;

  /**
   * Template language code (e.g., en_US)
   */
  language?: string;

  /**
   * Template display name
   */
  name?: string;

  /**
   * The template's slug: a stable, URL-safe name a send can use in place of the id
   * (template.slug on POST /v3/messages). Given at creation from the name and never
   * changed.
   */
  slug?: string | null;

  /**
   * Template status: DRAFT, PENDING, APPROVED, REJECTED, PAUSED, DISABLED or
   * REVOKED. A template created with submit_for_review: false starts as DRAFT and
   * stays there until it is submitted.
   *
   * Describes what the template sends, as do channels and variables: while an edit
   * of an approved template is in review, or after it was rejected, the template
   * stays APPROVED and keeps sending its approved content, and GET
   * /v3/templates/{id} lists the edit in versions.
   */
  status?: string;

  /**
   * When the template was last updated
   */
  updated_at?: string | null;

  /**
   * Template variables for personalization
   */
  variables?: Array<string> | null;

  /**
   * The template's versions, newest first, with the content of each and its review
   * on each channel: the latest version, each older one a channel still needs (it
   * sends it, or its newest review is there) with only those channels, and the draft
   * when it was not submitted or was edited since. GET /v3/templates/{id}?version=
   * lists that version alone. A legacy template keeps no earlier versions, so it
   * lists one, number 1: the template as it is now.
   */
  versions?: Array<Template.Version>;
}

export namespace Template {
  /**
   * One message written in STL. Shared properties work on every channel that has the
   * feature; x\_<channel> blocks hold features only one channel has. Channel limits
   * live in the descriptions, not in the shared properties, because they differ per
   * channel. Extension blocks do encode their channel's limits.
   */
  export interface StlMessage {
    /**
     * Aliases: Body, SMS body, Text, Caption, Content, Description, Prompt, Paragraph.
     * Group: Text and length limits. Usage: Map it to the channel's main text field
     * (body, text, caption, card description or list prompt). Show the main message
     * text; every channel supports it, so never remove it.
     */
    body: string;

    /**
     * Aliases: none. Group: none (document). Usage: Read it first to choose the
     * parsing rules for the rest of the message. Never remove it.
     */
    stlVersion: '1.0';

    /**
     * Aliases: Authentication template. Group: Payments and authentication. Usage: Map
     * it to the WhatsApp authentication template or an RCS one-time code read by the
     * SMS Retriever API. Give the recipient a one-time code; where a channel has no
     * code feature, a good candidate to fall back to a code in the body.
     */
    auth?: StlMessage.Auth;

    /**
     * Aliases: Buttons, Suggestions, Suggested actions, Keyboards, CTA. Group: Buttons
     * and suggested replies. Usage: Map each item to the channel's buttons,
     * suggestions, keyboard or quick replies. Let the recipient reply or act in one
     * tap; past a channel's limit, drop the last items first. Where a channel lacks a
     * type, put its link, number or code in the body, or drop it.
     */
    buttons?: Array<StlMessage.Button>;

    card?: StlMessage.Card;

    /**
     * Aliases: Carousel, Media card carousel, Rich media, Slideshow. Group: Carousel.
     * Usage: Map it to the WhatsApp media card carousel, the RCS carousel, the Viber
     * carousel or a Telegram media group or slideshow. Show several cards to swipe
     * through; where a channel has no carousel, a good candidate to cut to its first
     * card or to turn into a list.
     */
    carousel?: StlMessage.Carousel;

    contact?: StlMessage.Contact;

    /**
     * Aliases: Footer. Group: Footer. Usage: Map it to the WhatsApp footer. Show a
     * short static note under the body; a good candidate for removal, or for folding
     * into the body, elsewhere.
     */
    footer?: string;

    /**
     * Aliases: Formatting; Markdown (markdown). Group: Text formatting. Usage: Read it
     * to turn STL marks in the text into the channel's markup. Where a channel has no
     * formatting, strip the marks and keep the words; a good candidate to simplify to
     * plain.
     */
    format?: 'plain' | 'markdown';

    /**
     * Aliases: Header, Bubble title. Group: Header. Usage: Map it to the WhatsApp text
     * header, the RCS card title, or the Apple bubble title (on a text message, its
     * bold subject). Show a short title above the body; a good candidate to fold into
     * the first line of the body where a channel has no header.
     */
    header?: string;

    /**
     * Aliases: Link preview, Rich link, URL message. Group: Other message types.
     * Usage: Map it to an RCS link preview, an Apple rich link or a Viber URL message.
     * Show a web page as a tappable preview; elsewhere a good candidate to simplify
     * into the URL in the body.
     */
    link?: StlMessage.Link;

    /**
     * Aliases: List message, List picker. Group: Lists and pickers. Usage: Map it to
     * the Viber list message or the Apple list picker; the body is the list's prompt.
     * Let the recipient pick from a menu; elsewhere a good candidate to simplify into
     * reply buttons or numbered lines in the body.
     */
    list?: StlMessage.List;

    location?: StlMessage.Location;

    /**
     * Aliases: Media, Attachments, Header media, Media group. Group: Media
     * attachments. Usage: Map each item to the channel's media field (header media,
     * attachment, picture, file, or a Telegram media group). Show files with the
     * message; where a channel takes fewer items, send the rest as messages of their
     * own or drop them.
     */
    media?: Array<StlMessage.Media>;

    /**
     * Aliases: Limited-time offer. Group: Commerce and offers. Usage: Map it to the
     * WhatsApp limited-time offer's expiry date and countdown timer; elsewhere write
     * the expiry as a date in the body. Show how long an offer lasts; elsewhere a good
     * candidate to simplify into a date in the body.
     */
    offer?: StlMessage.Offer;

    /**
     * Aliases: Subject, MMS subject. Group: Header. Usage: Map it to the MMS subject
     * line. Show a short line above the message where the channel has a subject;
     * channels without one ignore it, so never fold it into the body.
     */
    subject?: string;

    /**
     * Aliases: Message template, Templates. Group: Approved templates and free-form
     * messages. Usage: Map it to the channel's template object where one exists
     * (WhatsApp; Viber in Russia, Ukraine and Belarus) to submit for approval;
     * free-form channels read only its variables. Leave it out for a free-form
     * message.
     */
    template?: StlMessage.Template;
  }

  export namespace StlMessage {
    /**
     * Aliases: Authentication template. Group: Payments and authentication. Usage: Map
     * it to the WhatsApp authentication template or an RCS one-time code read by the
     * SMS Retriever API. Give the recipient a one-time code; where a channel has no
     * code feature, a good candidate to fall back to a code in the body.
     */
    export interface Auth {
      /**
       * Aliases: OTP code. Group: Payments and authentication. Usage: Map it to the
       * one-time code (on WhatsApp, the only variable). Give the recipient the code;
       * never remove it.
       */
      code: string;

      /**
       * Aliases: OTP (otp). Group: Payments and authentication. Usage: Read it to choose
       * the kind of authentication; STL 1.0 has one-time codes only. Never remove it.
       */
      method: 'otp';

      /**
       * Aliases: Supported apps, Autofill apps. Group: Payments and authentication.
       * Usage: Map it to WhatsApp's supported apps for a one-tap button. Needed for
       * one-tap; other channels ignore it today.
       */
      apps?: Array<Auth.App>;

      /**
       * Aliases: OTP button; Copy code (copyCode); One-tap (oneTap). Group: Payments and
       * authentication. Usage: Map it to the WhatsApp authentication button type. Let
       * the recipient copy or autofill the code in one tap; drop it on channels without
       * code buttons.
       */
      delivery?: 'copyCode' | 'oneTap';

      /**
       * Aliases: Code expiration, Expiry note. Group: Payments and authentication.
       * Usage: Map it to the expiry footer WhatsApp adds ("This code expires in 10
       * minutes."). Say how long the code lasts; other channels ignore it, since their
       * text is the body.
       */
      expiryMinutes?: number;

      /**
       * Aliases: Button label. Group: Payments and authentication. Usage: Map it to the
       * label of the code button. Name the action; channels that set their own label
       * ignore it.
       */
      label?: string;

      /**
       * Aliases: Security recommendation. Group: Payments and authentication. Usage: Map
       * it to the security line WhatsApp adds after the code ("For your security, do not
       * share this code."). Warn the recipient not to share the code; other channels
       * ignore it, since their text is the body.
       */
      securityNote?: boolean;
    }

    export namespace Auth {
      export interface App {
        /**
         * Aliases: Package name. Group: Payments and authentication. Usage: Map it to the
         * Android package name of the app that fills in the code. Name the app; never
         * remove it.
         */
        packageName: string;

        /**
         * Aliases: App signature hash. Group: Payments and authentication. Usage: Map it
         * to the app's 11-character signing-key hash, the one Android's SMS Retriever
         * uses. Prove the app is the one named; never remove it.
         */
        signatureHash: string;
      }
    }

    export interface Button {
      /**
       * Aliases: Button label. Group: Buttons and suggested replies. Usage: Map it to
       * the button's text. Name the action; never remove it, and shorten it to the
       * channel's limit (25 on WhatsApp and RCS, 30 on Viber).
       */
      label: string;

      /**
       * Aliases: Quick reply, Suggested reply, Callback (reply); URL button, Open URL,
       * Mini App, Web app (url); Phone number, Dial (call); Copy code, Copy-text, Coupon
       * code (copyCode); Share location, Request location (shareLocation); View location
       * (viewLocation); Create calendar event (calendar); WhatsApp Flow (flow). Group:
       * Buttons and suggested replies. Usage: Read it to pick the channel's button kind.
       * Do the right thing on tap; drop the button where a channel lacks the kind.
       */
      type: 'reply' | 'url' | 'call' | 'copyCode' | 'shareLocation' | 'viewLocation' | 'calendar' | 'flow';

      /**
       * Aliases: Code. Group: Buttons and suggested replies. Usage: Map it to the code a
       * copyCode button copies (WhatsApp up to 20 characters). Put the code on the
       * clipboard; required for copyCode.
       */
      code?: string;

      /**
       * Aliases: Calendar event. Group: Buttons and suggested replies. Usage: Map it to
       * the event an RCS create-calendar-event action adds. Save the event to the
       * recipient's calendar; required for calendar.
       */
      event?: Button.Event;

      /**
       * Aliases: Flow ID. Group: Buttons and suggested replies. Usage: Map it to the
       * flow_id of a WhatsApp FLOW button: the id WhatsApp Manager shows for a Flow
       * published on the WhatsApp account that sends the template. Open the Flow;
       * required for flow. Only WhatsApp shows a flow button; drop it on every other
       * channel.
       */
      flowId?: string;

      location?: Button.Location;

      /**
       * Aliases: Webview (webview). Group: Buttons and suggested replies. Usage: Map it
       * to the RCS browser or webview choice, or a Telegram Mini App for webview. Open
       * the page in a browser or inside the chat; where a channel opens a browser only,
       * a good candidate to remove.
       */
      open?: 'browser' | 'webview';

      /**
       * Aliases: Postback data, Callback data. Group: Buttons and suggested replies.
       * Usage: Send it back when a reply button is tapped (RCS up to 2,048 characters;
       * Telegram 1–64 bytes). Tell the replies apart; where a channel sends back the
       * label only, a good candidate to remove.
       */
      payload?: string;

      /**
       * Aliases: Number. Group: Buttons and suggested replies. Usage: Map it to the
       * number a call button dials (WhatsApp 20 characters). Start a phone call;
       * required for call.
       */
      phone?: string;

      /**
       * Aliases: Webview mode. Group: Buttons and suggested replies. Usage: Map it to
       * the RCS webview mode. Size the in-chat page; drop it on every other channel.
       */
      size?: 'full' | 'half' | 'tall';

      /**
       * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
       * address a url button opens (WhatsApp up to 2,000 characters with 1 variable at
       * the end; Viber 1,000). Open the page; required for url.
       */
      url?: unknown;
    }

    export namespace Button {
      /**
       * Aliases: Calendar event. Group: Buttons and suggested replies. Usage: Map it to
       * the event an RCS create-calendar-event action adds. Save the event to the
       * recipient's calendar; required for calendar.
       */
      export interface Event {
        /**
         * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
         * event's end time. Place the event in the calendar; never remove it.
         */
        end: string;

        /**
         * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
         * event's start time. Place the event in the calendar; never remove it.
         */
        start: string;

        /**
         * Aliases: Event title. Group: Buttons and suggested replies. Usage: Map it to the
         * event title (RCS up to 100 characters). Name the event; never remove it.
         */
        title: string;

        /**
         * Aliases: Event description. Group: Buttons and suggested replies. Usage: Map it
         * to the event description (RCS up to 500 characters). Describe the event; a good
         * candidate to remove when space is short.
         */
        body?: string;
      }

      export interface Location {
        /**
         * Aliases: none. Group: Location and contact. Usage: Map it to the location's
         * latitude. Place the pin; never remove it. May be a variable ({{name}}) filled
         * with a number per send.
         */
        latitude: number | string;

        /**
         * Aliases: none. Group: Location and contact. Usage: Map it to the location's
         * longitude. Place the pin; never remove it. May be a variable ({{name}}) filled
         * with a number per send.
         */
        longitude: number | string;

        /**
         * Aliases: Venue address. Group: Location and contact. Usage: Map it to the
         * place's address (a Telegram venue's address). Describe where the place is; drop
         * it where a channel shows the pin only.
         */
        address?: string;

        /**
         * Aliases: Place name, Venue title. Group: Location and contact. Usage: Map it to
         * the place's name (a Telegram venue's title). Name the place; drop it where a
         * channel shows the pin only.
         */
        name?: string;
      }
    }

    export interface Card {
      /**
       * Aliases: Card body. Group: Rich card. Usage: Map it to the card text (RCS
       * description 2,000; WhatsApp card body 160; Viber content 1,000, 200
       * recommended). Describe the card; shorten it to the channel's limit.
       */
      body?: string;

      /**
       * Aliases: Card buttons, Card suggestions. Group: Rich card. Usage: Map each item
       * to a card button (RCS up to 4, WhatsApp carousel up to 2). Let the recipient act
       * on this card; past the limit, drop the last items.
       */
      buttons?: Array<Card.Button>;

      /**
       * Aliases: Card layout. Group: Rich card. Usage: Map it to the RCS standalone
       * card's orientation and media height. Arrange the card; drop it on every other
       * channel.
       */
      layout?: Card.Layout;

      media?: Card.Media;

      /**
       * Aliases: Title, Card title. Group: Rich card. Usage: Map it to the card title
       * (RCS 200 characters; Viber 38). Name the card; a good candidate to fold into the
       * card text where a channel has no card title (WhatsApp).
       */
      title?: string;
    }

    export namespace Card {
      export interface Button {
        /**
         * Aliases: Button label. Group: Buttons and suggested replies. Usage: Map it to
         * the button's text. Name the action; never remove it, and shorten it to the
         * channel's limit (25 on WhatsApp and RCS, 30 on Viber).
         */
        label: string;

        /**
         * Aliases: Quick reply, Suggested reply, Callback (reply); URL button, Open URL,
         * Mini App, Web app (url); Phone number, Dial (call); Copy code, Copy-text, Coupon
         * code (copyCode); Share location, Request location (shareLocation); View location
         * (viewLocation); Create calendar event (calendar); WhatsApp Flow (flow). Group:
         * Buttons and suggested replies. Usage: Read it to pick the channel's button kind.
         * Do the right thing on tap; drop the button where a channel lacks the kind.
         */
        type: 'reply' | 'url' | 'call' | 'copyCode' | 'shareLocation' | 'viewLocation' | 'calendar' | 'flow';

        /**
         * Aliases: Code. Group: Buttons and suggested replies. Usage: Map it to the code a
         * copyCode button copies (WhatsApp up to 20 characters). Put the code on the
         * clipboard; required for copyCode.
         */
        code?: string;

        /**
         * Aliases: Calendar event. Group: Buttons and suggested replies. Usage: Map it to
         * the event an RCS create-calendar-event action adds. Save the event to the
         * recipient's calendar; required for calendar.
         */
        event?: Button.Event;

        /**
         * Aliases: Flow ID. Group: Buttons and suggested replies. Usage: Map it to the
         * flow_id of a WhatsApp FLOW button: the id WhatsApp Manager shows for a Flow
         * published on the WhatsApp account that sends the template. Open the Flow;
         * required for flow. Only WhatsApp shows a flow button; drop it on every other
         * channel.
         */
        flowId?: string;

        location?: Button.Location;

        /**
         * Aliases: Webview (webview). Group: Buttons and suggested replies. Usage: Map it
         * to the RCS browser or webview choice, or a Telegram Mini App for webview. Open
         * the page in a browser or inside the chat; where a channel opens a browser only,
         * a good candidate to remove.
         */
        open?: 'browser' | 'webview';

        /**
         * Aliases: Postback data, Callback data. Group: Buttons and suggested replies.
         * Usage: Send it back when a reply button is tapped (RCS up to 2,048 characters;
         * Telegram 1–64 bytes). Tell the replies apart; where a channel sends back the
         * label only, a good candidate to remove.
         */
        payload?: string;

        /**
         * Aliases: Number. Group: Buttons and suggested replies. Usage: Map it to the
         * number a call button dials (WhatsApp 20 characters). Start a phone call;
         * required for call.
         */
        phone?: string;

        /**
         * Aliases: Webview mode. Group: Buttons and suggested replies. Usage: Map it to
         * the RCS webview mode. Size the in-chat page; drop it on every other channel.
         */
        size?: 'full' | 'half' | 'tall';

        /**
         * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
         * address a url button opens (WhatsApp up to 2,000 characters with 1 variable at
         * the end; Viber 1,000). Open the page; required for url.
         */
        url?: unknown;
      }

      export namespace Button {
        /**
         * Aliases: Calendar event. Group: Buttons and suggested replies. Usage: Map it to
         * the event an RCS create-calendar-event action adds. Save the event to the
         * recipient's calendar; required for calendar.
         */
        export interface Event {
          /**
           * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
           * event's end time. Place the event in the calendar; never remove it.
           */
          end: string;

          /**
           * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
           * event's start time. Place the event in the calendar; never remove it.
           */
          start: string;

          /**
           * Aliases: Event title. Group: Buttons and suggested replies. Usage: Map it to the
           * event title (RCS up to 100 characters). Name the event; never remove it.
           */
          title: string;

          /**
           * Aliases: Event description. Group: Buttons and suggested replies. Usage: Map it
           * to the event description (RCS up to 500 characters). Describe the event; a good
           * candidate to remove when space is short.
           */
          body?: string;
        }

        export interface Location {
          /**
           * Aliases: none. Group: Location and contact. Usage: Map it to the location's
           * latitude. Place the pin; never remove it. May be a variable ({{name}}) filled
           * with a number per send.
           */
          latitude: number | string;

          /**
           * Aliases: none. Group: Location and contact. Usage: Map it to the location's
           * longitude. Place the pin; never remove it. May be a variable ({{name}}) filled
           * with a number per send.
           */
          longitude: number | string;

          /**
           * Aliases: Venue address. Group: Location and contact. Usage: Map it to the
           * place's address (a Telegram venue's address). Describe where the place is; drop
           * it where a channel shows the pin only.
           */
          address?: string;

          /**
           * Aliases: Place name, Venue title. Group: Location and contact. Usage: Map it to
           * the place's name (a Telegram venue's title). Name the place; drop it where a
           * channel shows the pin only.
           */
          name?: string;
        }
      }

      /**
       * Aliases: Card layout. Group: Rich card. Usage: Map it to the RCS standalone
       * card's orientation and media height. Arrange the card; drop it on every other
       * channel.
       */
      export interface Layout {
        /**
         * Aliases: Media height. Group: Rich card. Usage: Map it to the RCS media height
         * (short 112, medium 168, tall 264 DP). Size the card's media; drop it elsewhere.
         */
        mediaHeight?: 'short' | 'medium' | 'tall';

        /**
         * Aliases: Card orientation. Group: Rich card. Usage: Map it to the RCS card
         * orientation. Put the media above or beside the text; drop it elsewhere.
         */
        orientation?: 'vertical' | 'horizontal';
      }

      export interface Media {
        /**
         * Aliases: Picture, Photos (image); File (document); GIF (animation); Voice note
         * (voice). Group: Media attachments. Usage: Read it to pick the channel's media
         * kind. Show the file the right way; where a channel lacks the kind, fall back
         * (voice and videoNote to audio and video, livePhoto to image, animation to video)
         * or drop the item.
         */
        type:
          | 'image'
          | 'video'
          | 'audio'
          | 'document'
          | 'animation'
          | 'sticker'
          | 'voice'
          | 'videoNote'
          | 'livePhoto';

        /**
         * Aliases: Media URL. Group: Media attachments. Usage: Read it to fetch or upload
         * the file for the channel. Point to the file; never remove it. May be a variable
         * alone ({{name}}) or contain variables, filled per send, so an approved template
         * can send a different file each time.
         */
        url: unknown | string;

        /**
         * Aliases: Thumbnail. Group: Media attachments. Usage: Map it to the RCS thumbnail
         * or the Viber video thumbnail. Show a preview while the file loads; drop it where
         * a channel makes its own.
         */
        thumbnail?: string;
      }
    }

    /**
     * Aliases: Carousel, Media card carousel, Rich media, Slideshow. Group: Carousel.
     * Usage: Map it to the WhatsApp media card carousel, the RCS carousel, the Viber
     * carousel or a Telegram media group or slideshow. Show several cards to swipe
     * through; where a channel has no carousel, a good candidate to cut to its first
     * card or to turn into a list.
     */
    export interface Carousel {
      /**
       * Aliases: Cards. Group: Carousel. Usage: Map each item to one carousel card, in
       * order. Show one swipeable card per item; past a channel's count (Viber 2–5),
       * drop the last cards.
       */
      cards: Array<Carousel.Card>;

      /**
       * Aliases: Card width. Group: Carousel. Usage: Map it to the RCS carousel card
       * width (small 180 DP, medium 296 DP). Size the cards; drop it on every other
       * channel.
       */
      width?: 'small' | 'medium';
    }

    export namespace Carousel {
      export interface Card {
        /**
         * Aliases: Card body. Group: Rich card. Usage: Map it to the card text (RCS
         * description 2,000; WhatsApp card body 160; Viber content 1,000, 200
         * recommended). Describe the card; shorten it to the channel's limit.
         */
        body?: string;

        /**
         * Aliases: Card buttons, Card suggestions. Group: Rich card. Usage: Map each item
         * to a card button (RCS up to 4, WhatsApp carousel up to 2). Let the recipient act
         * on this card; past the limit, drop the last items.
         */
        buttons?: Array<Card.Button>;

        media?: Card.Media;

        /**
         * Aliases: Title, Card title. Group: Rich card. Usage: Map it to the card title
         * (RCS 200 characters; Viber 38). Name the card; a good candidate to fold into the
         * card text where a channel has no card title (WhatsApp).
         */
        title?: string;
      }

      export namespace Card {
        export interface Button {
          /**
           * Aliases: Button label. Group: Buttons and suggested replies. Usage: Map it to
           * the button's text. Name the action; never remove it, and shorten it to the
           * channel's limit (25 on WhatsApp and RCS, 30 on Viber).
           */
          label: string;

          /**
           * Aliases: Quick reply, Suggested reply, Callback (reply); URL button, Open URL,
           * Mini App, Web app (url); Phone number, Dial (call); Copy code, Copy-text, Coupon
           * code (copyCode); Share location, Request location (shareLocation); View location
           * (viewLocation); Create calendar event (calendar); WhatsApp Flow (flow). Group:
           * Buttons and suggested replies. Usage: Read it to pick the channel's button kind.
           * Do the right thing on tap; drop the button where a channel lacks the kind.
           */
          type:
            | 'reply'
            | 'url'
            | 'call'
            | 'copyCode'
            | 'shareLocation'
            | 'viewLocation'
            | 'calendar'
            | 'flow';

          /**
           * Aliases: Code. Group: Buttons and suggested replies. Usage: Map it to the code a
           * copyCode button copies (WhatsApp up to 20 characters). Put the code on the
           * clipboard; required for copyCode.
           */
          code?: string;

          /**
           * Aliases: Calendar event. Group: Buttons and suggested replies. Usage: Map it to
           * the event an RCS create-calendar-event action adds. Save the event to the
           * recipient's calendar; required for calendar.
           */
          event?: Button.Event;

          /**
           * Aliases: Flow ID. Group: Buttons and suggested replies. Usage: Map it to the
           * flow_id of a WhatsApp FLOW button: the id WhatsApp Manager shows for a Flow
           * published on the WhatsApp account that sends the template. Open the Flow;
           * required for flow. Only WhatsApp shows a flow button; drop it on every other
           * channel.
           */
          flowId?: string;

          location?: Button.Location;

          /**
           * Aliases: Webview (webview). Group: Buttons and suggested replies. Usage: Map it
           * to the RCS browser or webview choice, or a Telegram Mini App for webview. Open
           * the page in a browser or inside the chat; where a channel opens a browser only,
           * a good candidate to remove.
           */
          open?: 'browser' | 'webview';

          /**
           * Aliases: Postback data, Callback data. Group: Buttons and suggested replies.
           * Usage: Send it back when a reply button is tapped (RCS up to 2,048 characters;
           * Telegram 1–64 bytes). Tell the replies apart; where a channel sends back the
           * label only, a good candidate to remove.
           */
          payload?: string;

          /**
           * Aliases: Number. Group: Buttons and suggested replies. Usage: Map it to the
           * number a call button dials (WhatsApp 20 characters). Start a phone call;
           * required for call.
           */
          phone?: string;

          /**
           * Aliases: Webview mode. Group: Buttons and suggested replies. Usage: Map it to
           * the RCS webview mode. Size the in-chat page; drop it on every other channel.
           */
          size?: 'full' | 'half' | 'tall';

          /**
           * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
           * address a url button opens (WhatsApp up to 2,000 characters with 1 variable at
           * the end; Viber 1,000). Open the page; required for url.
           */
          url?: unknown;
        }

        export namespace Button {
          /**
           * Aliases: Calendar event. Group: Buttons and suggested replies. Usage: Map it to
           * the event an RCS create-calendar-event action adds. Save the event to the
           * recipient's calendar; required for calendar.
           */
          export interface Event {
            /**
             * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
             * event's end time. Place the event in the calendar; never remove it.
             */
            end: string;

            /**
             * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
             * event's start time. Place the event in the calendar; never remove it.
             */
            start: string;

            /**
             * Aliases: Event title. Group: Buttons and suggested replies. Usage: Map it to the
             * event title (RCS up to 100 characters). Name the event; never remove it.
             */
            title: string;

            /**
             * Aliases: Event description. Group: Buttons and suggested replies. Usage: Map it
             * to the event description (RCS up to 500 characters). Describe the event; a good
             * candidate to remove when space is short.
             */
            body?: string;
          }

          export interface Location {
            /**
             * Aliases: none. Group: Location and contact. Usage: Map it to the location's
             * latitude. Place the pin; never remove it. May be a variable ({{name}}) filled
             * with a number per send.
             */
            latitude: number | string;

            /**
             * Aliases: none. Group: Location and contact. Usage: Map it to the location's
             * longitude. Place the pin; never remove it. May be a variable ({{name}}) filled
             * with a number per send.
             */
            longitude: number | string;

            /**
             * Aliases: Venue address. Group: Location and contact. Usage: Map it to the
             * place's address (a Telegram venue's address). Describe where the place is; drop
             * it where a channel shows the pin only.
             */
            address?: string;

            /**
             * Aliases: Place name, Venue title. Group: Location and contact. Usage: Map it to
             * the place's name (a Telegram venue's title). Name the place; drop it where a
             * channel shows the pin only.
             */
            name?: string;
          }
        }

        export interface Media {
          /**
           * Aliases: Picture, Photos (image); File (document); GIF (animation); Voice note
           * (voice). Group: Media attachments. Usage: Read it to pick the channel's media
           * kind. Show the file the right way; where a channel lacks the kind, fall back
           * (voice and videoNote to audio and video, livePhoto to image, animation to video)
           * or drop the item.
           */
          type:
            | 'image'
            | 'video'
            | 'audio'
            | 'document'
            | 'animation'
            | 'sticker'
            | 'voice'
            | 'videoNote'
            | 'livePhoto';

          /**
           * Aliases: Media URL. Group: Media attachments. Usage: Read it to fetch or upload
           * the file for the channel. Point to the file; never remove it. May be a variable
           * alone ({{name}}) or contain variables, filled per send, so an approved template
           * can send a different file each time.
           */
          url: unknown | string;

          /**
           * Aliases: Thumbnail. Group: Media attachments. Usage: Map it to the RCS thumbnail
           * or the Viber video thumbnail. Show a preview while the file loads; drop it where
           * a channel makes its own.
           */
          thumbnail?: string;
        }
      }
    }

    export interface Contact {
      /**
       * Aliases: none. Group: Location and contact. Usage: Map it to the contact card's
       * name. Name the contact; never remove it.
       */
      name: string;

      /**
       * Aliases: none. Group: Location and contact. Usage: Map it to the contact card's
       * phone number. Let the recipient save or call the number; keep it where the
       * channel's card takes one.
       */
      phone?: string;
    }

    /**
     * Aliases: Link preview, Rich link, URL message. Group: Other message types.
     * Usage: Map it to an RCS link preview, an Apple rich link or a Viber URL message.
     * Show a web page as a tappable preview; elsewhere a good candidate to simplify
     * into the URL in the body.
     */
    export interface Link {
      /**
       * Aliases: none. Group: Other message types. Usage: Map it to the previewed page's
       * address. Open the page; never remove it.
       */
      url: string;
    }

    /**
     * Aliases: List message, List picker. Group: Lists and pickers. Usage: Map it to
     * the Viber list message or the Apple list picker; the body is the list's prompt.
     * Let the recipient pick from a menu; elsewhere a good candidate to simplify into
     * reply buttons or numbered lines in the body.
     */
    export interface List {
      /**
       * Aliases: Sections. Group: Lists and pickers. Usage: Map each item to an Apple
       * list picker section; Viber takes one section. Group the options; merge them into
       * one section where a channel has no sections.
       */
      sections: Array<List.Section>;
    }

    export namespace List {
      export interface Section {
        /**
         * Aliases: Selectable replies, Items. Group: Lists and pickers. Usage: Map each
         * item to one list option. Show the options to pick from; past a channel's count
         * (Viber 2–5), drop the last items.
         */
        items: Array<Section.Item>;

        /**
         * Aliases: Multi-select. Group: Lists and pickers. Usage: Map it to the Apple
         * per-section multi-select flag. Let the recipient pick more than one option;
         * where a channel allows one pick only, a good candidate to remove.
         */
        multiple?: boolean;

        /**
         * Aliases: Section title. Group: Lists and pickers. Usage: Map it to the Apple
         * list picker section title. Name a group of options; drop it where a channel has
         * no sections.
         */
        title?: string;
      }

      export namespace Section {
        export interface Item {
          /**
           * Aliases: none. Group: Lists and pickers. Usage: Send it back as the answer when
           * the option is picked. Keep it on every channel that has lists.
           */
          id: string;

          /**
           * Aliases: Item title. Group: Lists and pickers. Usage: Map it to the option's
           * text. Name the option; never remove it.
           */
          title: string;

          /**
           * Aliases: Item image. Group: Lists and pickers. Usage: Map it to the Apple list
           * picker item image (60×60 pt, 180 px @3x). Show a picture beside the option; drop
           * it on Viber.
           */
          image?: string;

          /**
           * Aliases: Item subtitle. Group: Lists and pickers. Usage: Map it to the WhatsApp
           * list row description (72 characters) or the Apple list picker item subtitle. Add
           * a second line to the option; drop it on Viber.
           */
          subtitle?: string;
        }
      }
    }

    export interface Location {
      /**
       * Aliases: none. Group: Location and contact. Usage: Map it to the location's
       * latitude. Place the pin; never remove it. May be a variable ({{name}}) filled
       * with a number per send.
       */
      latitude: number | string;

      /**
       * Aliases: none. Group: Location and contact. Usage: Map it to the location's
       * longitude. Place the pin; never remove it. May be a variable ({{name}}) filled
       * with a number per send.
       */
      longitude: number | string;

      /**
       * Aliases: Venue address. Group: Location and contact. Usage: Map it to the
       * place's address (a Telegram venue's address). Describe where the place is; drop
       * it where a channel shows the pin only.
       */
      address?: string;

      /**
       * Aliases: Place name, Venue title. Group: Location and contact. Usage: Map it to
       * the place's name (a Telegram venue's title). Name the place; drop it where a
       * channel shows the pin only.
       */
      name?: string;
    }

    export interface Media {
      /**
       * Aliases: Picture, Photos (image); File (document); GIF (animation); Voice note
       * (voice). Group: Media attachments. Usage: Read it to pick the channel's media
       * kind. Show the file the right way; where a channel lacks the kind, fall back
       * (voice and videoNote to audio and video, livePhoto to image, animation to video)
       * or drop the item.
       */
      type:
        | 'image'
        | 'video'
        | 'audio'
        | 'document'
        | 'animation'
        | 'sticker'
        | 'voice'
        | 'videoNote'
        | 'livePhoto';

      /**
       * Aliases: Media URL. Group: Media attachments. Usage: Read it to fetch or upload
       * the file for the channel. Point to the file; never remove it. May be a variable
       * alone ({{name}}) or contain variables, filled per send, so an approved template
       * can send a different file each time.
       */
      url: unknown | string;

      /**
       * Aliases: Thumbnail. Group: Media attachments. Usage: Map it to the RCS thumbnail
       * or the Viber video thumbnail. Show a preview while the file loads; drop it where
       * a channel makes its own.
       */
      thumbnail?: string;
    }

    /**
     * Aliases: Limited-time offer. Group: Commerce and offers. Usage: Map it to the
     * WhatsApp limited-time offer's expiry date and countdown timer; elsewhere write
     * the expiry as a date in the body. Show how long an offer lasts; elsewhere a good
     * candidate to simplify into a date in the body.
     */
    export interface Offer {
      /**
       * Aliases: Countdown timer. Group: Commerce and offers. Usage: Map it to the
       * offer's countdown timer (WhatsApp's has_expiration). Show the time left; false
       * shows no expiry, and an offer without a countdown may leave out expiry.
       */
      countdown?: boolean;

      /**
       * Aliases: Expiry date. Group: Commerce and offers. Usage: Map it to the offer's
       * expiry date. Say when the offer ends. May be a variable ({{name}}) filled with
       * an ISO 8601 date-time per send. Required unless countdown is false.
       */
      expiry?: unknown | string;
    }

    /**
     * Aliases: Message template, Templates. Group: Approved templates and free-form
     * messages. Usage: Map it to the channel's template object where one exists
     * (WhatsApp; Viber in Russia, Ukraine and Belarus) to submit for approval;
     * free-form channels read only its variables. Leave it out for a free-form
     * message.
     */
    export interface Template {
      /**
       * Aliases: Template category. Group: Approved templates and free-form messages.
       * Usage: Map it to the template category for review, and check category-only
       * features against it (a carousel is marketing only; a location header is utility
       * and marketing only). Drop it on free-form channels.
       */
      category?: 'marketing' | 'utility' | 'authentication';

      /**
       * Aliases: Template name. Group: Approved templates and free-form messages. Usage:
       * Map it to the template name when submitting for approval. Not used on free-form
       * channels; drop it there.
       */
      name?: string;

      /**
       * Aliases: Variables. Group: Approved templates and free-form messages. Usage:
       * Read it to find each {{name}} in the text and its example value; send the
       * examples for template review and fill the real values at send time. Keep it on
       * every channel that sends personalized text.
       */
      variables?: { [key: string]: Template.Variables };
    }

    export namespace Template {
      export interface Variables {
        /**
         * Aliases: Sample value. Group: Approved templates and free-form messages. Usage:
         * Send it as the variable's sample for template review, and show it in previews.
         * Not needed on free-form channels.
         */
        example: string;

        /**
         * Aliases: Fallback value, Saved value. Group: Approved templates and free-form
         * messages. Usage: Fill the variable with it when a send gives no value, so the
         * variable is optional; a send that gives one overrides it. Leave it out to make
         * every send give a value.
         */
        default?: string;

        /**
         * Aliases: Format, Validation, Regex. Group: Approved templates and free-form
         * messages. Usage: Refuse a send whose value for the variable does not match this
         * regular expression, which is not anchored: write ^ and $ to match the whole
         * value. The example and the default must match it. Only for a variable standing
         * for text; a file's address, a coordinate or a date-time has its own format.
         */
        pattern?: string;
      }
    }
  }

  /**
   * One version of a template.
   */
  export interface Version {
    /**
     * For a template written as content (STL): the content of the channels that have
     * their own, by channel. A channel not listed uses definition. Omitted when there
     * is none.
     */
    channel_definitions?: { [key: string]: TemplatesAPI.TemplateDefinition | Version.StlMessage } | null;

    /**
     * The review on each channel, in canonical order: sms, whatsapp, rcs, mms. A
     * channel whose content did not change is not reviewed again and stays on its
     * older version, which is listed too.
     */
    channels?: Array<Version.Channel>;

    /**
     * The version's content
     */
    definition?: TemplatesAPI.TemplateDefinition | Version.StlMessage | unknown | null;

    /**
     * DRAFT for an edit not submitted yet, PENDING while it is in review, APPROVED
     * once at least one channel approved it, REJECTED when no channel approved it or
     * is reviewing it, or SUPERSEDED when a newer version replaced it before it was
     * decided. A legacy template's is the template's own status.
     */
    status?: string;

    /**
     * When it was submitted for review. Null for a draft, and for a legacy template,
     * which does not record it.
     */
    submitted_at?: string | null;

    /**
     * 1 for the first version, counting up
     */
    version?: number;
  }

  export namespace Version {
    /**
     * One message written in STL. Shared properties work on every channel that has the
     * feature; x\_<channel> blocks hold features only one channel has. Channel limits
     * live in the descriptions, not in the shared properties, because they differ per
     * channel. Extension blocks do encode their channel's limits.
     */
    export interface StlMessage {
      /**
       * Aliases: Body, SMS body, Text, Caption, Content, Description, Prompt, Paragraph.
       * Group: Text and length limits. Usage: Map it to the channel's main text field
       * (body, text, caption, card description or list prompt). Show the main message
       * text; every channel supports it, so never remove it.
       */
      body: string;

      /**
       * Aliases: none. Group: none (document). Usage: Read it first to choose the
       * parsing rules for the rest of the message. Never remove it.
       */
      stlVersion: '1.0';

      /**
       * Aliases: Authentication template. Group: Payments and authentication. Usage: Map
       * it to the WhatsApp authentication template or an RCS one-time code read by the
       * SMS Retriever API. Give the recipient a one-time code; where a channel has no
       * code feature, a good candidate to fall back to a code in the body.
       */
      auth?: StlMessage.Auth;

      /**
       * Aliases: Buttons, Suggestions, Suggested actions, Keyboards, CTA. Group: Buttons
       * and suggested replies. Usage: Map each item to the channel's buttons,
       * suggestions, keyboard or quick replies. Let the recipient reply or act in one
       * tap; past a channel's limit, drop the last items first. Where a channel lacks a
       * type, put its link, number or code in the body, or drop it.
       */
      buttons?: Array<StlMessage.Button>;

      card?: StlMessage.Card;

      /**
       * Aliases: Carousel, Media card carousel, Rich media, Slideshow. Group: Carousel.
       * Usage: Map it to the WhatsApp media card carousel, the RCS carousel, the Viber
       * carousel or a Telegram media group or slideshow. Show several cards to swipe
       * through; where a channel has no carousel, a good candidate to cut to its first
       * card or to turn into a list.
       */
      carousel?: StlMessage.Carousel;

      contact?: StlMessage.Contact;

      /**
       * Aliases: Footer. Group: Footer. Usage: Map it to the WhatsApp footer. Show a
       * short static note under the body; a good candidate for removal, or for folding
       * into the body, elsewhere.
       */
      footer?: string;

      /**
       * Aliases: Formatting; Markdown (markdown). Group: Text formatting. Usage: Read it
       * to turn STL marks in the text into the channel's markup. Where a channel has no
       * formatting, strip the marks and keep the words; a good candidate to simplify to
       * plain.
       */
      format?: 'plain' | 'markdown';

      /**
       * Aliases: Header, Bubble title. Group: Header. Usage: Map it to the WhatsApp text
       * header, the RCS card title, or the Apple bubble title (on a text message, its
       * bold subject). Show a short title above the body; a good candidate to fold into
       * the first line of the body where a channel has no header.
       */
      header?: string;

      /**
       * Aliases: Link preview, Rich link, URL message. Group: Other message types.
       * Usage: Map it to an RCS link preview, an Apple rich link or a Viber URL message.
       * Show a web page as a tappable preview; elsewhere a good candidate to simplify
       * into the URL in the body.
       */
      link?: StlMessage.Link;

      /**
       * Aliases: List message, List picker. Group: Lists and pickers. Usage: Map it to
       * the Viber list message or the Apple list picker; the body is the list's prompt.
       * Let the recipient pick from a menu; elsewhere a good candidate to simplify into
       * reply buttons or numbered lines in the body.
       */
      list?: StlMessage.List;

      location?: StlMessage.Location;

      /**
       * Aliases: Media, Attachments, Header media, Media group. Group: Media
       * attachments. Usage: Map each item to the channel's media field (header media,
       * attachment, picture, file, or a Telegram media group). Show files with the
       * message; where a channel takes fewer items, send the rest as messages of their
       * own or drop them.
       */
      media?: Array<StlMessage.Media>;

      /**
       * Aliases: Limited-time offer. Group: Commerce and offers. Usage: Map it to the
       * WhatsApp limited-time offer's expiry date and countdown timer; elsewhere write
       * the expiry as a date in the body. Show how long an offer lasts; elsewhere a good
       * candidate to simplify into a date in the body.
       */
      offer?: StlMessage.Offer;

      /**
       * Aliases: Subject, MMS subject. Group: Header. Usage: Map it to the MMS subject
       * line. Show a short line above the message where the channel has a subject;
       * channels without one ignore it, so never fold it into the body.
       */
      subject?: string;

      /**
       * Aliases: Message template, Templates. Group: Approved templates and free-form
       * messages. Usage: Map it to the channel's template object where one exists
       * (WhatsApp; Viber in Russia, Ukraine and Belarus) to submit for approval;
       * free-form channels read only its variables. Leave it out for a free-form
       * message.
       */
      template?: StlMessage.Template;
    }

    export namespace StlMessage {
      /**
       * Aliases: Authentication template. Group: Payments and authentication. Usage: Map
       * it to the WhatsApp authentication template or an RCS one-time code read by the
       * SMS Retriever API. Give the recipient a one-time code; where a channel has no
       * code feature, a good candidate to fall back to a code in the body.
       */
      export interface Auth {
        /**
         * Aliases: OTP code. Group: Payments and authentication. Usage: Map it to the
         * one-time code (on WhatsApp, the only variable). Give the recipient the code;
         * never remove it.
         */
        code: string;

        /**
         * Aliases: OTP (otp). Group: Payments and authentication. Usage: Read it to choose
         * the kind of authentication; STL 1.0 has one-time codes only. Never remove it.
         */
        method: 'otp';

        /**
         * Aliases: Supported apps, Autofill apps. Group: Payments and authentication.
         * Usage: Map it to WhatsApp's supported apps for a one-tap button. Needed for
         * one-tap; other channels ignore it today.
         */
        apps?: Array<Auth.App>;

        /**
         * Aliases: OTP button; Copy code (copyCode); One-tap (oneTap). Group: Payments and
         * authentication. Usage: Map it to the WhatsApp authentication button type. Let
         * the recipient copy or autofill the code in one tap; drop it on channels without
         * code buttons.
         */
        delivery?: 'copyCode' | 'oneTap';

        /**
         * Aliases: Code expiration, Expiry note. Group: Payments and authentication.
         * Usage: Map it to the expiry footer WhatsApp adds ("This code expires in 10
         * minutes."). Say how long the code lasts; other channels ignore it, since their
         * text is the body.
         */
        expiryMinutes?: number;

        /**
         * Aliases: Button label. Group: Payments and authentication. Usage: Map it to the
         * label of the code button. Name the action; channels that set their own label
         * ignore it.
         */
        label?: string;

        /**
         * Aliases: Security recommendation. Group: Payments and authentication. Usage: Map
         * it to the security line WhatsApp adds after the code ("For your security, do not
         * share this code."). Warn the recipient not to share the code; other channels
         * ignore it, since their text is the body.
         */
        securityNote?: boolean;
      }

      export namespace Auth {
        export interface App {
          /**
           * Aliases: Package name. Group: Payments and authentication. Usage: Map it to the
           * Android package name of the app that fills in the code. Name the app; never
           * remove it.
           */
          packageName: string;

          /**
           * Aliases: App signature hash. Group: Payments and authentication. Usage: Map it
           * to the app's 11-character signing-key hash, the one Android's SMS Retriever
           * uses. Prove the app is the one named; never remove it.
           */
          signatureHash: string;
        }
      }

      export interface Button {
        /**
         * Aliases: Button label. Group: Buttons and suggested replies. Usage: Map it to
         * the button's text. Name the action; never remove it, and shorten it to the
         * channel's limit (25 on WhatsApp and RCS, 30 on Viber).
         */
        label: string;

        /**
         * Aliases: Quick reply, Suggested reply, Callback (reply); URL button, Open URL,
         * Mini App, Web app (url); Phone number, Dial (call); Copy code, Copy-text, Coupon
         * code (copyCode); Share location, Request location (shareLocation); View location
         * (viewLocation); Create calendar event (calendar); WhatsApp Flow (flow). Group:
         * Buttons and suggested replies. Usage: Read it to pick the channel's button kind.
         * Do the right thing on tap; drop the button where a channel lacks the kind.
         */
        type: 'reply' | 'url' | 'call' | 'copyCode' | 'shareLocation' | 'viewLocation' | 'calendar' | 'flow';

        /**
         * Aliases: Code. Group: Buttons and suggested replies. Usage: Map it to the code a
         * copyCode button copies (WhatsApp up to 20 characters). Put the code on the
         * clipboard; required for copyCode.
         */
        code?: string;

        /**
         * Aliases: Calendar event. Group: Buttons and suggested replies. Usage: Map it to
         * the event an RCS create-calendar-event action adds. Save the event to the
         * recipient's calendar; required for calendar.
         */
        event?: Button.Event;

        /**
         * Aliases: Flow ID. Group: Buttons and suggested replies. Usage: Map it to the
         * flow_id of a WhatsApp FLOW button: the id WhatsApp Manager shows for a Flow
         * published on the WhatsApp account that sends the template. Open the Flow;
         * required for flow. Only WhatsApp shows a flow button; drop it on every other
         * channel.
         */
        flowId?: string;

        location?: Button.Location;

        /**
         * Aliases: Webview (webview). Group: Buttons and suggested replies. Usage: Map it
         * to the RCS browser or webview choice, or a Telegram Mini App for webview. Open
         * the page in a browser or inside the chat; where a channel opens a browser only,
         * a good candidate to remove.
         */
        open?: 'browser' | 'webview';

        /**
         * Aliases: Postback data, Callback data. Group: Buttons and suggested replies.
         * Usage: Send it back when a reply button is tapped (RCS up to 2,048 characters;
         * Telegram 1–64 bytes). Tell the replies apart; where a channel sends back the
         * label only, a good candidate to remove.
         */
        payload?: string;

        /**
         * Aliases: Number. Group: Buttons and suggested replies. Usage: Map it to the
         * number a call button dials (WhatsApp 20 characters). Start a phone call;
         * required for call.
         */
        phone?: string;

        /**
         * Aliases: Webview mode. Group: Buttons and suggested replies. Usage: Map it to
         * the RCS webview mode. Size the in-chat page; drop it on every other channel.
         */
        size?: 'full' | 'half' | 'tall';

        /**
         * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
         * address a url button opens (WhatsApp up to 2,000 characters with 1 variable at
         * the end; Viber 1,000). Open the page; required for url.
         */
        url?: unknown;
      }

      export namespace Button {
        /**
         * Aliases: Calendar event. Group: Buttons and suggested replies. Usage: Map it to
         * the event an RCS create-calendar-event action adds. Save the event to the
         * recipient's calendar; required for calendar.
         */
        export interface Event {
          /**
           * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
           * event's end time. Place the event in the calendar; never remove it.
           */
          end: string;

          /**
           * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
           * event's start time. Place the event in the calendar; never remove it.
           */
          start: string;

          /**
           * Aliases: Event title. Group: Buttons and suggested replies. Usage: Map it to the
           * event title (RCS up to 100 characters). Name the event; never remove it.
           */
          title: string;

          /**
           * Aliases: Event description. Group: Buttons and suggested replies. Usage: Map it
           * to the event description (RCS up to 500 characters). Describe the event; a good
           * candidate to remove when space is short.
           */
          body?: string;
        }

        export interface Location {
          /**
           * Aliases: none. Group: Location and contact. Usage: Map it to the location's
           * latitude. Place the pin; never remove it. May be a variable ({{name}}) filled
           * with a number per send.
           */
          latitude: number | string;

          /**
           * Aliases: none. Group: Location and contact. Usage: Map it to the location's
           * longitude. Place the pin; never remove it. May be a variable ({{name}}) filled
           * with a number per send.
           */
          longitude: number | string;

          /**
           * Aliases: Venue address. Group: Location and contact. Usage: Map it to the
           * place's address (a Telegram venue's address). Describe where the place is; drop
           * it where a channel shows the pin only.
           */
          address?: string;

          /**
           * Aliases: Place name, Venue title. Group: Location and contact. Usage: Map it to
           * the place's name (a Telegram venue's title). Name the place; drop it where a
           * channel shows the pin only.
           */
          name?: string;
        }
      }

      export interface Card {
        /**
         * Aliases: Card body. Group: Rich card. Usage: Map it to the card text (RCS
         * description 2,000; WhatsApp card body 160; Viber content 1,000, 200
         * recommended). Describe the card; shorten it to the channel's limit.
         */
        body?: string;

        /**
         * Aliases: Card buttons, Card suggestions. Group: Rich card. Usage: Map each item
         * to a card button (RCS up to 4, WhatsApp carousel up to 2). Let the recipient act
         * on this card; past the limit, drop the last items.
         */
        buttons?: Array<Card.Button>;

        /**
         * Aliases: Card layout. Group: Rich card. Usage: Map it to the RCS standalone
         * card's orientation and media height. Arrange the card; drop it on every other
         * channel.
         */
        layout?: Card.Layout;

        media?: Card.Media;

        /**
         * Aliases: Title, Card title. Group: Rich card. Usage: Map it to the card title
         * (RCS 200 characters; Viber 38). Name the card; a good candidate to fold into the
         * card text where a channel has no card title (WhatsApp).
         */
        title?: string;
      }

      export namespace Card {
        export interface Button {
          /**
           * Aliases: Button label. Group: Buttons and suggested replies. Usage: Map it to
           * the button's text. Name the action; never remove it, and shorten it to the
           * channel's limit (25 on WhatsApp and RCS, 30 on Viber).
           */
          label: string;

          /**
           * Aliases: Quick reply, Suggested reply, Callback (reply); URL button, Open URL,
           * Mini App, Web app (url); Phone number, Dial (call); Copy code, Copy-text, Coupon
           * code (copyCode); Share location, Request location (shareLocation); View location
           * (viewLocation); Create calendar event (calendar); WhatsApp Flow (flow). Group:
           * Buttons and suggested replies. Usage: Read it to pick the channel's button kind.
           * Do the right thing on tap; drop the button where a channel lacks the kind.
           */
          type:
            | 'reply'
            | 'url'
            | 'call'
            | 'copyCode'
            | 'shareLocation'
            | 'viewLocation'
            | 'calendar'
            | 'flow';

          /**
           * Aliases: Code. Group: Buttons and suggested replies. Usage: Map it to the code a
           * copyCode button copies (WhatsApp up to 20 characters). Put the code on the
           * clipboard; required for copyCode.
           */
          code?: string;

          /**
           * Aliases: Calendar event. Group: Buttons and suggested replies. Usage: Map it to
           * the event an RCS create-calendar-event action adds. Save the event to the
           * recipient's calendar; required for calendar.
           */
          event?: Button.Event;

          /**
           * Aliases: Flow ID. Group: Buttons and suggested replies. Usage: Map it to the
           * flow_id of a WhatsApp FLOW button: the id WhatsApp Manager shows for a Flow
           * published on the WhatsApp account that sends the template. Open the Flow;
           * required for flow. Only WhatsApp shows a flow button; drop it on every other
           * channel.
           */
          flowId?: string;

          location?: Button.Location;

          /**
           * Aliases: Webview (webview). Group: Buttons and suggested replies. Usage: Map it
           * to the RCS browser or webview choice, or a Telegram Mini App for webview. Open
           * the page in a browser or inside the chat; where a channel opens a browser only,
           * a good candidate to remove.
           */
          open?: 'browser' | 'webview';

          /**
           * Aliases: Postback data, Callback data. Group: Buttons and suggested replies.
           * Usage: Send it back when a reply button is tapped (RCS up to 2,048 characters;
           * Telegram 1–64 bytes). Tell the replies apart; where a channel sends back the
           * label only, a good candidate to remove.
           */
          payload?: string;

          /**
           * Aliases: Number. Group: Buttons and suggested replies. Usage: Map it to the
           * number a call button dials (WhatsApp 20 characters). Start a phone call;
           * required for call.
           */
          phone?: string;

          /**
           * Aliases: Webview mode. Group: Buttons and suggested replies. Usage: Map it to
           * the RCS webview mode. Size the in-chat page; drop it on every other channel.
           */
          size?: 'full' | 'half' | 'tall';

          /**
           * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
           * address a url button opens (WhatsApp up to 2,000 characters with 1 variable at
           * the end; Viber 1,000). Open the page; required for url.
           */
          url?: unknown;
        }

        export namespace Button {
          /**
           * Aliases: Calendar event. Group: Buttons and suggested replies. Usage: Map it to
           * the event an RCS create-calendar-event action adds. Save the event to the
           * recipient's calendar; required for calendar.
           */
          export interface Event {
            /**
             * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
             * event's end time. Place the event in the calendar; never remove it.
             */
            end: string;

            /**
             * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
             * event's start time. Place the event in the calendar; never remove it.
             */
            start: string;

            /**
             * Aliases: Event title. Group: Buttons and suggested replies. Usage: Map it to the
             * event title (RCS up to 100 characters). Name the event; never remove it.
             */
            title: string;

            /**
             * Aliases: Event description. Group: Buttons and suggested replies. Usage: Map it
             * to the event description (RCS up to 500 characters). Describe the event; a good
             * candidate to remove when space is short.
             */
            body?: string;
          }

          export interface Location {
            /**
             * Aliases: none. Group: Location and contact. Usage: Map it to the location's
             * latitude. Place the pin; never remove it. May be a variable ({{name}}) filled
             * with a number per send.
             */
            latitude: number | string;

            /**
             * Aliases: none. Group: Location and contact. Usage: Map it to the location's
             * longitude. Place the pin; never remove it. May be a variable ({{name}}) filled
             * with a number per send.
             */
            longitude: number | string;

            /**
             * Aliases: Venue address. Group: Location and contact. Usage: Map it to the
             * place's address (a Telegram venue's address). Describe where the place is; drop
             * it where a channel shows the pin only.
             */
            address?: string;

            /**
             * Aliases: Place name, Venue title. Group: Location and contact. Usage: Map it to
             * the place's name (a Telegram venue's title). Name the place; drop it where a
             * channel shows the pin only.
             */
            name?: string;
          }
        }

        /**
         * Aliases: Card layout. Group: Rich card. Usage: Map it to the RCS standalone
         * card's orientation and media height. Arrange the card; drop it on every other
         * channel.
         */
        export interface Layout {
          /**
           * Aliases: Media height. Group: Rich card. Usage: Map it to the RCS media height
           * (short 112, medium 168, tall 264 DP). Size the card's media; drop it elsewhere.
           */
          mediaHeight?: 'short' | 'medium' | 'tall';

          /**
           * Aliases: Card orientation. Group: Rich card. Usage: Map it to the RCS card
           * orientation. Put the media above or beside the text; drop it elsewhere.
           */
          orientation?: 'vertical' | 'horizontal';
        }

        export interface Media {
          /**
           * Aliases: Picture, Photos (image); File (document); GIF (animation); Voice note
           * (voice). Group: Media attachments. Usage: Read it to pick the channel's media
           * kind. Show the file the right way; where a channel lacks the kind, fall back
           * (voice and videoNote to audio and video, livePhoto to image, animation to video)
           * or drop the item.
           */
          type:
            | 'image'
            | 'video'
            | 'audio'
            | 'document'
            | 'animation'
            | 'sticker'
            | 'voice'
            | 'videoNote'
            | 'livePhoto';

          /**
           * Aliases: Media URL. Group: Media attachments. Usage: Read it to fetch or upload
           * the file for the channel. Point to the file; never remove it. May be a variable
           * alone ({{name}}) or contain variables, filled per send, so an approved template
           * can send a different file each time.
           */
          url: unknown | string;

          /**
           * Aliases: Thumbnail. Group: Media attachments. Usage: Map it to the RCS thumbnail
           * or the Viber video thumbnail. Show a preview while the file loads; drop it where
           * a channel makes its own.
           */
          thumbnail?: string;
        }
      }

      /**
       * Aliases: Carousel, Media card carousel, Rich media, Slideshow. Group: Carousel.
       * Usage: Map it to the WhatsApp media card carousel, the RCS carousel, the Viber
       * carousel or a Telegram media group or slideshow. Show several cards to swipe
       * through; where a channel has no carousel, a good candidate to cut to its first
       * card or to turn into a list.
       */
      export interface Carousel {
        /**
         * Aliases: Cards. Group: Carousel. Usage: Map each item to one carousel card, in
         * order. Show one swipeable card per item; past a channel's count (Viber 2–5),
         * drop the last cards.
         */
        cards: Array<Carousel.Card>;

        /**
         * Aliases: Card width. Group: Carousel. Usage: Map it to the RCS carousel card
         * width (small 180 DP, medium 296 DP). Size the cards; drop it on every other
         * channel.
         */
        width?: 'small' | 'medium';
      }

      export namespace Carousel {
        export interface Card {
          /**
           * Aliases: Card body. Group: Rich card. Usage: Map it to the card text (RCS
           * description 2,000; WhatsApp card body 160; Viber content 1,000, 200
           * recommended). Describe the card; shorten it to the channel's limit.
           */
          body?: string;

          /**
           * Aliases: Card buttons, Card suggestions. Group: Rich card. Usage: Map each item
           * to a card button (RCS up to 4, WhatsApp carousel up to 2). Let the recipient act
           * on this card; past the limit, drop the last items.
           */
          buttons?: Array<Card.Button>;

          media?: Card.Media;

          /**
           * Aliases: Title, Card title. Group: Rich card. Usage: Map it to the card title
           * (RCS 200 characters; Viber 38). Name the card; a good candidate to fold into the
           * card text where a channel has no card title (WhatsApp).
           */
          title?: string;
        }

        export namespace Card {
          export interface Button {
            /**
             * Aliases: Button label. Group: Buttons and suggested replies. Usage: Map it to
             * the button's text. Name the action; never remove it, and shorten it to the
             * channel's limit (25 on WhatsApp and RCS, 30 on Viber).
             */
            label: string;

            /**
             * Aliases: Quick reply, Suggested reply, Callback (reply); URL button, Open URL,
             * Mini App, Web app (url); Phone number, Dial (call); Copy code, Copy-text, Coupon
             * code (copyCode); Share location, Request location (shareLocation); View location
             * (viewLocation); Create calendar event (calendar); WhatsApp Flow (flow). Group:
             * Buttons and suggested replies. Usage: Read it to pick the channel's button kind.
             * Do the right thing on tap; drop the button where a channel lacks the kind.
             */
            type:
              | 'reply'
              | 'url'
              | 'call'
              | 'copyCode'
              | 'shareLocation'
              | 'viewLocation'
              | 'calendar'
              | 'flow';

            /**
             * Aliases: Code. Group: Buttons and suggested replies. Usage: Map it to the code a
             * copyCode button copies (WhatsApp up to 20 characters). Put the code on the
             * clipboard; required for copyCode.
             */
            code?: string;

            /**
             * Aliases: Calendar event. Group: Buttons and suggested replies. Usage: Map it to
             * the event an RCS create-calendar-event action adds. Save the event to the
             * recipient's calendar; required for calendar.
             */
            event?: Button.Event;

            /**
             * Aliases: Flow ID. Group: Buttons and suggested replies. Usage: Map it to the
             * flow_id of a WhatsApp FLOW button: the id WhatsApp Manager shows for a Flow
             * published on the WhatsApp account that sends the template. Open the Flow;
             * required for flow. Only WhatsApp shows a flow button; drop it on every other
             * channel.
             */
            flowId?: string;

            location?: Button.Location;

            /**
             * Aliases: Webview (webview). Group: Buttons and suggested replies. Usage: Map it
             * to the RCS browser or webview choice, or a Telegram Mini App for webview. Open
             * the page in a browser or inside the chat; where a channel opens a browser only,
             * a good candidate to remove.
             */
            open?: 'browser' | 'webview';

            /**
             * Aliases: Postback data, Callback data. Group: Buttons and suggested replies.
             * Usage: Send it back when a reply button is tapped (RCS up to 2,048 characters;
             * Telegram 1–64 bytes). Tell the replies apart; where a channel sends back the
             * label only, a good candidate to remove.
             */
            payload?: string;

            /**
             * Aliases: Number. Group: Buttons and suggested replies. Usage: Map it to the
             * number a call button dials (WhatsApp 20 characters). Start a phone call;
             * required for call.
             */
            phone?: string;

            /**
             * Aliases: Webview mode. Group: Buttons and suggested replies. Usage: Map it to
             * the RCS webview mode. Size the in-chat page; drop it on every other channel.
             */
            size?: 'full' | 'half' | 'tall';

            /**
             * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
             * address a url button opens (WhatsApp up to 2,000 characters with 1 variable at
             * the end; Viber 1,000). Open the page; required for url.
             */
            url?: unknown;
          }

          export namespace Button {
            /**
             * Aliases: Calendar event. Group: Buttons and suggested replies. Usage: Map it to
             * the event an RCS create-calendar-event action adds. Save the event to the
             * recipient's calendar; required for calendar.
             */
            export interface Event {
              /**
               * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
               * event's end time. Place the event in the calendar; never remove it.
               */
              end: string;

              /**
               * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
               * event's start time. Place the event in the calendar; never remove it.
               */
              start: string;

              /**
               * Aliases: Event title. Group: Buttons and suggested replies. Usage: Map it to the
               * event title (RCS up to 100 characters). Name the event; never remove it.
               */
              title: string;

              /**
               * Aliases: Event description. Group: Buttons and suggested replies. Usage: Map it
               * to the event description (RCS up to 500 characters). Describe the event; a good
               * candidate to remove when space is short.
               */
              body?: string;
            }

            export interface Location {
              /**
               * Aliases: none. Group: Location and contact. Usage: Map it to the location's
               * latitude. Place the pin; never remove it. May be a variable ({{name}}) filled
               * with a number per send.
               */
              latitude: number | string;

              /**
               * Aliases: none. Group: Location and contact. Usage: Map it to the location's
               * longitude. Place the pin; never remove it. May be a variable ({{name}}) filled
               * with a number per send.
               */
              longitude: number | string;

              /**
               * Aliases: Venue address. Group: Location and contact. Usage: Map it to the
               * place's address (a Telegram venue's address). Describe where the place is; drop
               * it where a channel shows the pin only.
               */
              address?: string;

              /**
               * Aliases: Place name, Venue title. Group: Location and contact. Usage: Map it to
               * the place's name (a Telegram venue's title). Name the place; drop it where a
               * channel shows the pin only.
               */
              name?: string;
            }
          }

          export interface Media {
            /**
             * Aliases: Picture, Photos (image); File (document); GIF (animation); Voice note
             * (voice). Group: Media attachments. Usage: Read it to pick the channel's media
             * kind. Show the file the right way; where a channel lacks the kind, fall back
             * (voice and videoNote to audio and video, livePhoto to image, animation to video)
             * or drop the item.
             */
            type:
              | 'image'
              | 'video'
              | 'audio'
              | 'document'
              | 'animation'
              | 'sticker'
              | 'voice'
              | 'videoNote'
              | 'livePhoto';

            /**
             * Aliases: Media URL. Group: Media attachments. Usage: Read it to fetch or upload
             * the file for the channel. Point to the file; never remove it. May be a variable
             * alone ({{name}}) or contain variables, filled per send, so an approved template
             * can send a different file each time.
             */
            url: unknown | string;

            /**
             * Aliases: Thumbnail. Group: Media attachments. Usage: Map it to the RCS thumbnail
             * or the Viber video thumbnail. Show a preview while the file loads; drop it where
             * a channel makes its own.
             */
            thumbnail?: string;
          }
        }
      }

      export interface Contact {
        /**
         * Aliases: none. Group: Location and contact. Usage: Map it to the contact card's
         * name. Name the contact; never remove it.
         */
        name: string;

        /**
         * Aliases: none. Group: Location and contact. Usage: Map it to the contact card's
         * phone number. Let the recipient save or call the number; keep it where the
         * channel's card takes one.
         */
        phone?: string;
      }

      /**
       * Aliases: Link preview, Rich link, URL message. Group: Other message types.
       * Usage: Map it to an RCS link preview, an Apple rich link or a Viber URL message.
       * Show a web page as a tappable preview; elsewhere a good candidate to simplify
       * into the URL in the body.
       */
      export interface Link {
        /**
         * Aliases: none. Group: Other message types. Usage: Map it to the previewed page's
         * address. Open the page; never remove it.
         */
        url: string;
      }

      /**
       * Aliases: List message, List picker. Group: Lists and pickers. Usage: Map it to
       * the Viber list message or the Apple list picker; the body is the list's prompt.
       * Let the recipient pick from a menu; elsewhere a good candidate to simplify into
       * reply buttons or numbered lines in the body.
       */
      export interface List {
        /**
         * Aliases: Sections. Group: Lists and pickers. Usage: Map each item to an Apple
         * list picker section; Viber takes one section. Group the options; merge them into
         * one section where a channel has no sections.
         */
        sections: Array<List.Section>;
      }

      export namespace List {
        export interface Section {
          /**
           * Aliases: Selectable replies, Items. Group: Lists and pickers. Usage: Map each
           * item to one list option. Show the options to pick from; past a channel's count
           * (Viber 2–5), drop the last items.
           */
          items: Array<Section.Item>;

          /**
           * Aliases: Multi-select. Group: Lists and pickers. Usage: Map it to the Apple
           * per-section multi-select flag. Let the recipient pick more than one option;
           * where a channel allows one pick only, a good candidate to remove.
           */
          multiple?: boolean;

          /**
           * Aliases: Section title. Group: Lists and pickers. Usage: Map it to the Apple
           * list picker section title. Name a group of options; drop it where a channel has
           * no sections.
           */
          title?: string;
        }

        export namespace Section {
          export interface Item {
            /**
             * Aliases: none. Group: Lists and pickers. Usage: Send it back as the answer when
             * the option is picked. Keep it on every channel that has lists.
             */
            id: string;

            /**
             * Aliases: Item title. Group: Lists and pickers. Usage: Map it to the option's
             * text. Name the option; never remove it.
             */
            title: string;

            /**
             * Aliases: Item image. Group: Lists and pickers. Usage: Map it to the Apple list
             * picker item image (60×60 pt, 180 px @3x). Show a picture beside the option; drop
             * it on Viber.
             */
            image?: string;

            /**
             * Aliases: Item subtitle. Group: Lists and pickers. Usage: Map it to the WhatsApp
             * list row description (72 characters) or the Apple list picker item subtitle. Add
             * a second line to the option; drop it on Viber.
             */
            subtitle?: string;
          }
        }
      }

      export interface Location {
        /**
         * Aliases: none. Group: Location and contact. Usage: Map it to the location's
         * latitude. Place the pin; never remove it. May be a variable ({{name}}) filled
         * with a number per send.
         */
        latitude: number | string;

        /**
         * Aliases: none. Group: Location and contact. Usage: Map it to the location's
         * longitude. Place the pin; never remove it. May be a variable ({{name}}) filled
         * with a number per send.
         */
        longitude: number | string;

        /**
         * Aliases: Venue address. Group: Location and contact. Usage: Map it to the
         * place's address (a Telegram venue's address). Describe where the place is; drop
         * it where a channel shows the pin only.
         */
        address?: string;

        /**
         * Aliases: Place name, Venue title. Group: Location and contact. Usage: Map it to
         * the place's name (a Telegram venue's title). Name the place; drop it where a
         * channel shows the pin only.
         */
        name?: string;
      }

      export interface Media {
        /**
         * Aliases: Picture, Photos (image); File (document); GIF (animation); Voice note
         * (voice). Group: Media attachments. Usage: Read it to pick the channel's media
         * kind. Show the file the right way; where a channel lacks the kind, fall back
         * (voice and videoNote to audio and video, livePhoto to image, animation to video)
         * or drop the item.
         */
        type:
          | 'image'
          | 'video'
          | 'audio'
          | 'document'
          | 'animation'
          | 'sticker'
          | 'voice'
          | 'videoNote'
          | 'livePhoto';

        /**
         * Aliases: Media URL. Group: Media attachments. Usage: Read it to fetch or upload
         * the file for the channel. Point to the file; never remove it. May be a variable
         * alone ({{name}}) or contain variables, filled per send, so an approved template
         * can send a different file each time.
         */
        url: unknown | string;

        /**
         * Aliases: Thumbnail. Group: Media attachments. Usage: Map it to the RCS thumbnail
         * or the Viber video thumbnail. Show a preview while the file loads; drop it where
         * a channel makes its own.
         */
        thumbnail?: string;
      }

      /**
       * Aliases: Limited-time offer. Group: Commerce and offers. Usage: Map it to the
       * WhatsApp limited-time offer's expiry date and countdown timer; elsewhere write
       * the expiry as a date in the body. Show how long an offer lasts; elsewhere a good
       * candidate to simplify into a date in the body.
       */
      export interface Offer {
        /**
         * Aliases: Countdown timer. Group: Commerce and offers. Usage: Map it to the
         * offer's countdown timer (WhatsApp's has_expiration). Show the time left; false
         * shows no expiry, and an offer without a countdown may leave out expiry.
         */
        countdown?: boolean;

        /**
         * Aliases: Expiry date. Group: Commerce and offers. Usage: Map it to the offer's
         * expiry date. Say when the offer ends. May be a variable ({{name}}) filled with
         * an ISO 8601 date-time per send. Required unless countdown is false.
         */
        expiry?: unknown | string;
      }

      /**
       * Aliases: Message template, Templates. Group: Approved templates and free-form
       * messages. Usage: Map it to the channel's template object where one exists
       * (WhatsApp; Viber in Russia, Ukraine and Belarus) to submit for approval;
       * free-form channels read only its variables. Leave it out for a free-form
       * message.
       */
      export interface Template {
        /**
         * Aliases: Template category. Group: Approved templates and free-form messages.
         * Usage: Map it to the template category for review, and check category-only
         * features against it (a carousel is marketing only; a location header is utility
         * and marketing only). Drop it on free-form channels.
         */
        category?: 'marketing' | 'utility' | 'authentication';

        /**
         * Aliases: Template name. Group: Approved templates and free-form messages. Usage:
         * Map it to the template name when submitting for approval. Not used on free-form
         * channels; drop it there.
         */
        name?: string;

        /**
         * Aliases: Variables. Group: Approved templates and free-form messages. Usage:
         * Read it to find each {{name}} in the text and its example value; send the
         * examples for template review and fill the real values at send time. Keep it on
         * every channel that sends personalized text.
         */
        variables?: { [key: string]: Template.Variables };
      }

      export namespace Template {
        export interface Variables {
          /**
           * Aliases: Sample value. Group: Approved templates and free-form messages. Usage:
           * Send it as the variable's sample for template review, and show it in previews.
           * Not needed on free-form channels.
           */
          example: string;

          /**
           * Aliases: Fallback value, Saved value. Group: Approved templates and free-form
           * messages. Usage: Fill the variable with it when a send gives no value, so the
           * variable is optional; a send that gives one overrides it. Leave it out to make
           * every send give a value.
           */
          default?: string;

          /**
           * Aliases: Format, Validation, Regex. Group: Approved templates and free-form
           * messages. Usage: Refuse a send whose value for the variable does not match this
           * regular expression, which is not anchored: write ^ and $ to match the whole
           * value. The example and the default must match it. Only for a variable standing
           * for text; a file's address, a coordinate or a date-time has its own format.
           */
          pattern?: string;
        }
      }
    }

    /**
     * The review of one version of a template on one channel.
     */
    export interface Channel {
      /**
       * The channel: sms, whatsapp, rcs or mms
       */
      channel?: string;

      /**
       * Whether this is the version the channel sends, when it sends: approved there and
       * not stopped by Meta. Whether the account can send on the channel (an active
       * sender) is not part of it
       */
      live?: boolean;

      /**
       * Why the channel is not approved, when a reason was given
       */
      reason?: string | null;

      /**
       * PENDING, APPROVED, REJECTED, REVOKED when an approval was withdrawn, SUPERSEDED
       * when a newer version replaced it before a decision, or the state WhatsApp
       * reports for the template (PAUSED, DISABLED, DELETED and the like)
       */
      status?: string;

      /**
       * When the channel was decided, or submitted while it is in review
       */
      updated_at?: string;
    }

    /**
     * One message written in STL. Shared properties work on every channel that has the
     * feature; x\_<channel> blocks hold features only one channel has. Channel limits
     * live in the descriptions, not in the shared properties, because they differ per
     * channel. Extension blocks do encode their channel's limits.
     */
    export interface StlMessage {
      /**
       * Aliases: Body, SMS body, Text, Caption, Content, Description, Prompt, Paragraph.
       * Group: Text and length limits. Usage: Map it to the channel's main text field
       * (body, text, caption, card description or list prompt). Show the main message
       * text; every channel supports it, so never remove it.
       */
      body: string;

      /**
       * Aliases: none. Group: none (document). Usage: Read it first to choose the
       * parsing rules for the rest of the message. Never remove it.
       */
      stlVersion: '1.0';

      /**
       * Aliases: Authentication template. Group: Payments and authentication. Usage: Map
       * it to the WhatsApp authentication template or an RCS one-time code read by the
       * SMS Retriever API. Give the recipient a one-time code; where a channel has no
       * code feature, a good candidate to fall back to a code in the body.
       */
      auth?: StlMessage.Auth;

      /**
       * Aliases: Buttons, Suggestions, Suggested actions, Keyboards, CTA. Group: Buttons
       * and suggested replies. Usage: Map each item to the channel's buttons,
       * suggestions, keyboard or quick replies. Let the recipient reply or act in one
       * tap; past a channel's limit, drop the last items first. Where a channel lacks a
       * type, put its link, number or code in the body, or drop it.
       */
      buttons?: Array<StlMessage.Button>;

      card?: StlMessage.Card;

      /**
       * Aliases: Carousel, Media card carousel, Rich media, Slideshow. Group: Carousel.
       * Usage: Map it to the WhatsApp media card carousel, the RCS carousel, the Viber
       * carousel or a Telegram media group or slideshow. Show several cards to swipe
       * through; where a channel has no carousel, a good candidate to cut to its first
       * card or to turn into a list.
       */
      carousel?: StlMessage.Carousel;

      contact?: StlMessage.Contact;

      /**
       * Aliases: Footer. Group: Footer. Usage: Map it to the WhatsApp footer. Show a
       * short static note under the body; a good candidate for removal, or for folding
       * into the body, elsewhere.
       */
      footer?: string;

      /**
       * Aliases: Formatting; Markdown (markdown). Group: Text formatting. Usage: Read it
       * to turn STL marks in the text into the channel's markup. Where a channel has no
       * formatting, strip the marks and keep the words; a good candidate to simplify to
       * plain.
       */
      format?: 'plain' | 'markdown';

      /**
       * Aliases: Header, Bubble title. Group: Header. Usage: Map it to the WhatsApp text
       * header, the RCS card title, or the Apple bubble title (on a text message, its
       * bold subject). Show a short title above the body; a good candidate to fold into
       * the first line of the body where a channel has no header.
       */
      header?: string;

      /**
       * Aliases: Link preview, Rich link, URL message. Group: Other message types.
       * Usage: Map it to an RCS link preview, an Apple rich link or a Viber URL message.
       * Show a web page as a tappable preview; elsewhere a good candidate to simplify
       * into the URL in the body.
       */
      link?: StlMessage.Link;

      /**
       * Aliases: List message, List picker. Group: Lists and pickers. Usage: Map it to
       * the Viber list message or the Apple list picker; the body is the list's prompt.
       * Let the recipient pick from a menu; elsewhere a good candidate to simplify into
       * reply buttons or numbered lines in the body.
       */
      list?: StlMessage.List;

      location?: StlMessage.Location;

      /**
       * Aliases: Media, Attachments, Header media, Media group. Group: Media
       * attachments. Usage: Map each item to the channel's media field (header media,
       * attachment, picture, file, or a Telegram media group). Show files with the
       * message; where a channel takes fewer items, send the rest as messages of their
       * own or drop them.
       */
      media?: Array<StlMessage.Media>;

      /**
       * Aliases: Limited-time offer. Group: Commerce and offers. Usage: Map it to the
       * WhatsApp limited-time offer's expiry date and countdown timer; elsewhere write
       * the expiry as a date in the body. Show how long an offer lasts; elsewhere a good
       * candidate to simplify into a date in the body.
       */
      offer?: StlMessage.Offer;

      /**
       * Aliases: Subject, MMS subject. Group: Header. Usage: Map it to the MMS subject
       * line. Show a short line above the message where the channel has a subject;
       * channels without one ignore it, so never fold it into the body.
       */
      subject?: string;

      /**
       * Aliases: Message template, Templates. Group: Approved templates and free-form
       * messages. Usage: Map it to the channel's template object where one exists
       * (WhatsApp; Viber in Russia, Ukraine and Belarus) to submit for approval;
       * free-form channels read only its variables. Leave it out for a free-form
       * message.
       */
      template?: StlMessage.Template;
    }

    export namespace StlMessage {
      /**
       * Aliases: Authentication template. Group: Payments and authentication. Usage: Map
       * it to the WhatsApp authentication template or an RCS one-time code read by the
       * SMS Retriever API. Give the recipient a one-time code; where a channel has no
       * code feature, a good candidate to fall back to a code in the body.
       */
      export interface Auth {
        /**
         * Aliases: OTP code. Group: Payments and authentication. Usage: Map it to the
         * one-time code (on WhatsApp, the only variable). Give the recipient the code;
         * never remove it.
         */
        code: string;

        /**
         * Aliases: OTP (otp). Group: Payments and authentication. Usage: Read it to choose
         * the kind of authentication; STL 1.0 has one-time codes only. Never remove it.
         */
        method: 'otp';

        /**
         * Aliases: Supported apps, Autofill apps. Group: Payments and authentication.
         * Usage: Map it to WhatsApp's supported apps for a one-tap button. Needed for
         * one-tap; other channels ignore it today.
         */
        apps?: Array<Auth.App>;

        /**
         * Aliases: OTP button; Copy code (copyCode); One-tap (oneTap). Group: Payments and
         * authentication. Usage: Map it to the WhatsApp authentication button type. Let
         * the recipient copy or autofill the code in one tap; drop it on channels without
         * code buttons.
         */
        delivery?: 'copyCode' | 'oneTap';

        /**
         * Aliases: Code expiration, Expiry note. Group: Payments and authentication.
         * Usage: Map it to the expiry footer WhatsApp adds ("This code expires in 10
         * minutes."). Say how long the code lasts; other channels ignore it, since their
         * text is the body.
         */
        expiryMinutes?: number;

        /**
         * Aliases: Button label. Group: Payments and authentication. Usage: Map it to the
         * label of the code button. Name the action; channels that set their own label
         * ignore it.
         */
        label?: string;

        /**
         * Aliases: Security recommendation. Group: Payments and authentication. Usage: Map
         * it to the security line WhatsApp adds after the code ("For your security, do not
         * share this code."). Warn the recipient not to share the code; other channels
         * ignore it, since their text is the body.
         */
        securityNote?: boolean;
      }

      export namespace Auth {
        export interface App {
          /**
           * Aliases: Package name. Group: Payments and authentication. Usage: Map it to the
           * Android package name of the app that fills in the code. Name the app; never
           * remove it.
           */
          packageName: string;

          /**
           * Aliases: App signature hash. Group: Payments and authentication. Usage: Map it
           * to the app's 11-character signing-key hash, the one Android's SMS Retriever
           * uses. Prove the app is the one named; never remove it.
           */
          signatureHash: string;
        }
      }

      export interface Button {
        /**
         * Aliases: Button label. Group: Buttons and suggested replies. Usage: Map it to
         * the button's text. Name the action; never remove it, and shorten it to the
         * channel's limit (25 on WhatsApp and RCS, 30 on Viber).
         */
        label: string;

        /**
         * Aliases: Quick reply, Suggested reply, Callback (reply); URL button, Open URL,
         * Mini App, Web app (url); Phone number, Dial (call); Copy code, Copy-text, Coupon
         * code (copyCode); Share location, Request location (shareLocation); View location
         * (viewLocation); Create calendar event (calendar); WhatsApp Flow (flow). Group:
         * Buttons and suggested replies. Usage: Read it to pick the channel's button kind.
         * Do the right thing on tap; drop the button where a channel lacks the kind.
         */
        type: 'reply' | 'url' | 'call' | 'copyCode' | 'shareLocation' | 'viewLocation' | 'calendar' | 'flow';

        /**
         * Aliases: Code. Group: Buttons and suggested replies. Usage: Map it to the code a
         * copyCode button copies (WhatsApp up to 20 characters). Put the code on the
         * clipboard; required for copyCode.
         */
        code?: string;

        /**
         * Aliases: Calendar event. Group: Buttons and suggested replies. Usage: Map it to
         * the event an RCS create-calendar-event action adds. Save the event to the
         * recipient's calendar; required for calendar.
         */
        event?: Button.Event;

        /**
         * Aliases: Flow ID. Group: Buttons and suggested replies. Usage: Map it to the
         * flow_id of a WhatsApp FLOW button: the id WhatsApp Manager shows for a Flow
         * published on the WhatsApp account that sends the template. Open the Flow;
         * required for flow. Only WhatsApp shows a flow button; drop it on every other
         * channel.
         */
        flowId?: string;

        location?: Button.Location;

        /**
         * Aliases: Webview (webview). Group: Buttons and suggested replies. Usage: Map it
         * to the RCS browser or webview choice, or a Telegram Mini App for webview. Open
         * the page in a browser or inside the chat; where a channel opens a browser only,
         * a good candidate to remove.
         */
        open?: 'browser' | 'webview';

        /**
         * Aliases: Postback data, Callback data. Group: Buttons and suggested replies.
         * Usage: Send it back when a reply button is tapped (RCS up to 2,048 characters;
         * Telegram 1–64 bytes). Tell the replies apart; where a channel sends back the
         * label only, a good candidate to remove.
         */
        payload?: string;

        /**
         * Aliases: Number. Group: Buttons and suggested replies. Usage: Map it to the
         * number a call button dials (WhatsApp 20 characters). Start a phone call;
         * required for call.
         */
        phone?: string;

        /**
         * Aliases: Webview mode. Group: Buttons and suggested replies. Usage: Map it to
         * the RCS webview mode. Size the in-chat page; drop it on every other channel.
         */
        size?: 'full' | 'half' | 'tall';

        /**
         * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
         * address a url button opens (WhatsApp up to 2,000 characters with 1 variable at
         * the end; Viber 1,000). Open the page; required for url.
         */
        url?: unknown;
      }

      export namespace Button {
        /**
         * Aliases: Calendar event. Group: Buttons and suggested replies. Usage: Map it to
         * the event an RCS create-calendar-event action adds. Save the event to the
         * recipient's calendar; required for calendar.
         */
        export interface Event {
          /**
           * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
           * event's end time. Place the event in the calendar; never remove it.
           */
          end: string;

          /**
           * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
           * event's start time. Place the event in the calendar; never remove it.
           */
          start: string;

          /**
           * Aliases: Event title. Group: Buttons and suggested replies. Usage: Map it to the
           * event title (RCS up to 100 characters). Name the event; never remove it.
           */
          title: string;

          /**
           * Aliases: Event description. Group: Buttons and suggested replies. Usage: Map it
           * to the event description (RCS up to 500 characters). Describe the event; a good
           * candidate to remove when space is short.
           */
          body?: string;
        }

        export interface Location {
          /**
           * Aliases: none. Group: Location and contact. Usage: Map it to the location's
           * latitude. Place the pin; never remove it. May be a variable ({{name}}) filled
           * with a number per send.
           */
          latitude: number | string;

          /**
           * Aliases: none. Group: Location and contact. Usage: Map it to the location's
           * longitude. Place the pin; never remove it. May be a variable ({{name}}) filled
           * with a number per send.
           */
          longitude: number | string;

          /**
           * Aliases: Venue address. Group: Location and contact. Usage: Map it to the
           * place's address (a Telegram venue's address). Describe where the place is; drop
           * it where a channel shows the pin only.
           */
          address?: string;

          /**
           * Aliases: Place name, Venue title. Group: Location and contact. Usage: Map it to
           * the place's name (a Telegram venue's title). Name the place; drop it where a
           * channel shows the pin only.
           */
          name?: string;
        }
      }

      export interface Card {
        /**
         * Aliases: Card body. Group: Rich card. Usage: Map it to the card text (RCS
         * description 2,000; WhatsApp card body 160; Viber content 1,000, 200
         * recommended). Describe the card; shorten it to the channel's limit.
         */
        body?: string;

        /**
         * Aliases: Card buttons, Card suggestions. Group: Rich card. Usage: Map each item
         * to a card button (RCS up to 4, WhatsApp carousel up to 2). Let the recipient act
         * on this card; past the limit, drop the last items.
         */
        buttons?: Array<Card.Button>;

        /**
         * Aliases: Card layout. Group: Rich card. Usage: Map it to the RCS standalone
         * card's orientation and media height. Arrange the card; drop it on every other
         * channel.
         */
        layout?: Card.Layout;

        media?: Card.Media;

        /**
         * Aliases: Title, Card title. Group: Rich card. Usage: Map it to the card title
         * (RCS 200 characters; Viber 38). Name the card; a good candidate to fold into the
         * card text where a channel has no card title (WhatsApp).
         */
        title?: string;
      }

      export namespace Card {
        export interface Button {
          /**
           * Aliases: Button label. Group: Buttons and suggested replies. Usage: Map it to
           * the button's text. Name the action; never remove it, and shorten it to the
           * channel's limit (25 on WhatsApp and RCS, 30 on Viber).
           */
          label: string;

          /**
           * Aliases: Quick reply, Suggested reply, Callback (reply); URL button, Open URL,
           * Mini App, Web app (url); Phone number, Dial (call); Copy code, Copy-text, Coupon
           * code (copyCode); Share location, Request location (shareLocation); View location
           * (viewLocation); Create calendar event (calendar); WhatsApp Flow (flow). Group:
           * Buttons and suggested replies. Usage: Read it to pick the channel's button kind.
           * Do the right thing on tap; drop the button where a channel lacks the kind.
           */
          type:
            | 'reply'
            | 'url'
            | 'call'
            | 'copyCode'
            | 'shareLocation'
            | 'viewLocation'
            | 'calendar'
            | 'flow';

          /**
           * Aliases: Code. Group: Buttons and suggested replies. Usage: Map it to the code a
           * copyCode button copies (WhatsApp up to 20 characters). Put the code on the
           * clipboard; required for copyCode.
           */
          code?: string;

          /**
           * Aliases: Calendar event. Group: Buttons and suggested replies. Usage: Map it to
           * the event an RCS create-calendar-event action adds. Save the event to the
           * recipient's calendar; required for calendar.
           */
          event?: Button.Event;

          /**
           * Aliases: Flow ID. Group: Buttons and suggested replies. Usage: Map it to the
           * flow_id of a WhatsApp FLOW button: the id WhatsApp Manager shows for a Flow
           * published on the WhatsApp account that sends the template. Open the Flow;
           * required for flow. Only WhatsApp shows a flow button; drop it on every other
           * channel.
           */
          flowId?: string;

          location?: Button.Location;

          /**
           * Aliases: Webview (webview). Group: Buttons and suggested replies. Usage: Map it
           * to the RCS browser or webview choice, or a Telegram Mini App for webview. Open
           * the page in a browser or inside the chat; where a channel opens a browser only,
           * a good candidate to remove.
           */
          open?: 'browser' | 'webview';

          /**
           * Aliases: Postback data, Callback data. Group: Buttons and suggested replies.
           * Usage: Send it back when a reply button is tapped (RCS up to 2,048 characters;
           * Telegram 1–64 bytes). Tell the replies apart; where a channel sends back the
           * label only, a good candidate to remove.
           */
          payload?: string;

          /**
           * Aliases: Number. Group: Buttons and suggested replies. Usage: Map it to the
           * number a call button dials (WhatsApp 20 characters). Start a phone call;
           * required for call.
           */
          phone?: string;

          /**
           * Aliases: Webview mode. Group: Buttons and suggested replies. Usage: Map it to
           * the RCS webview mode. Size the in-chat page; drop it on every other channel.
           */
          size?: 'full' | 'half' | 'tall';

          /**
           * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
           * address a url button opens (WhatsApp up to 2,000 characters with 1 variable at
           * the end; Viber 1,000). Open the page; required for url.
           */
          url?: unknown;
        }

        export namespace Button {
          /**
           * Aliases: Calendar event. Group: Buttons and suggested replies. Usage: Map it to
           * the event an RCS create-calendar-event action adds. Save the event to the
           * recipient's calendar; required for calendar.
           */
          export interface Event {
            /**
             * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
             * event's end time. Place the event in the calendar; never remove it.
             */
            end: string;

            /**
             * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
             * event's start time. Place the event in the calendar; never remove it.
             */
            start: string;

            /**
             * Aliases: Event title. Group: Buttons and suggested replies. Usage: Map it to the
             * event title (RCS up to 100 characters). Name the event; never remove it.
             */
            title: string;

            /**
             * Aliases: Event description. Group: Buttons and suggested replies. Usage: Map it
             * to the event description (RCS up to 500 characters). Describe the event; a good
             * candidate to remove when space is short.
             */
            body?: string;
          }

          export interface Location {
            /**
             * Aliases: none. Group: Location and contact. Usage: Map it to the location's
             * latitude. Place the pin; never remove it. May be a variable ({{name}}) filled
             * with a number per send.
             */
            latitude: number | string;

            /**
             * Aliases: none. Group: Location and contact. Usage: Map it to the location's
             * longitude. Place the pin; never remove it. May be a variable ({{name}}) filled
             * with a number per send.
             */
            longitude: number | string;

            /**
             * Aliases: Venue address. Group: Location and contact. Usage: Map it to the
             * place's address (a Telegram venue's address). Describe where the place is; drop
             * it where a channel shows the pin only.
             */
            address?: string;

            /**
             * Aliases: Place name, Venue title. Group: Location and contact. Usage: Map it to
             * the place's name (a Telegram venue's title). Name the place; drop it where a
             * channel shows the pin only.
             */
            name?: string;
          }
        }

        /**
         * Aliases: Card layout. Group: Rich card. Usage: Map it to the RCS standalone
         * card's orientation and media height. Arrange the card; drop it on every other
         * channel.
         */
        export interface Layout {
          /**
           * Aliases: Media height. Group: Rich card. Usage: Map it to the RCS media height
           * (short 112, medium 168, tall 264 DP). Size the card's media; drop it elsewhere.
           */
          mediaHeight?: 'short' | 'medium' | 'tall';

          /**
           * Aliases: Card orientation. Group: Rich card. Usage: Map it to the RCS card
           * orientation. Put the media above or beside the text; drop it elsewhere.
           */
          orientation?: 'vertical' | 'horizontal';
        }

        export interface Media {
          /**
           * Aliases: Picture, Photos (image); File (document); GIF (animation); Voice note
           * (voice). Group: Media attachments. Usage: Read it to pick the channel's media
           * kind. Show the file the right way; where a channel lacks the kind, fall back
           * (voice and videoNote to audio and video, livePhoto to image, animation to video)
           * or drop the item.
           */
          type:
            | 'image'
            | 'video'
            | 'audio'
            | 'document'
            | 'animation'
            | 'sticker'
            | 'voice'
            | 'videoNote'
            | 'livePhoto';

          /**
           * Aliases: Media URL. Group: Media attachments. Usage: Read it to fetch or upload
           * the file for the channel. Point to the file; never remove it. May be a variable
           * alone ({{name}}) or contain variables, filled per send, so an approved template
           * can send a different file each time.
           */
          url: unknown | string;

          /**
           * Aliases: Thumbnail. Group: Media attachments. Usage: Map it to the RCS thumbnail
           * or the Viber video thumbnail. Show a preview while the file loads; drop it where
           * a channel makes its own.
           */
          thumbnail?: string;
        }
      }

      /**
       * Aliases: Carousel, Media card carousel, Rich media, Slideshow. Group: Carousel.
       * Usage: Map it to the WhatsApp media card carousel, the RCS carousel, the Viber
       * carousel or a Telegram media group or slideshow. Show several cards to swipe
       * through; where a channel has no carousel, a good candidate to cut to its first
       * card or to turn into a list.
       */
      export interface Carousel {
        /**
         * Aliases: Cards. Group: Carousel. Usage: Map each item to one carousel card, in
         * order. Show one swipeable card per item; past a channel's count (Viber 2–5),
         * drop the last cards.
         */
        cards: Array<Carousel.Card>;

        /**
         * Aliases: Card width. Group: Carousel. Usage: Map it to the RCS carousel card
         * width (small 180 DP, medium 296 DP). Size the cards; drop it on every other
         * channel.
         */
        width?: 'small' | 'medium';
      }

      export namespace Carousel {
        export interface Card {
          /**
           * Aliases: Card body. Group: Rich card. Usage: Map it to the card text (RCS
           * description 2,000; WhatsApp card body 160; Viber content 1,000, 200
           * recommended). Describe the card; shorten it to the channel's limit.
           */
          body?: string;

          /**
           * Aliases: Card buttons, Card suggestions. Group: Rich card. Usage: Map each item
           * to a card button (RCS up to 4, WhatsApp carousel up to 2). Let the recipient act
           * on this card; past the limit, drop the last items.
           */
          buttons?: Array<Card.Button>;

          media?: Card.Media;

          /**
           * Aliases: Title, Card title. Group: Rich card. Usage: Map it to the card title
           * (RCS 200 characters; Viber 38). Name the card; a good candidate to fold into the
           * card text where a channel has no card title (WhatsApp).
           */
          title?: string;
        }

        export namespace Card {
          export interface Button {
            /**
             * Aliases: Button label. Group: Buttons and suggested replies. Usage: Map it to
             * the button's text. Name the action; never remove it, and shorten it to the
             * channel's limit (25 on WhatsApp and RCS, 30 on Viber).
             */
            label: string;

            /**
             * Aliases: Quick reply, Suggested reply, Callback (reply); URL button, Open URL,
             * Mini App, Web app (url); Phone number, Dial (call); Copy code, Copy-text, Coupon
             * code (copyCode); Share location, Request location (shareLocation); View location
             * (viewLocation); Create calendar event (calendar); WhatsApp Flow (flow). Group:
             * Buttons and suggested replies. Usage: Read it to pick the channel's button kind.
             * Do the right thing on tap; drop the button where a channel lacks the kind.
             */
            type:
              | 'reply'
              | 'url'
              | 'call'
              | 'copyCode'
              | 'shareLocation'
              | 'viewLocation'
              | 'calendar'
              | 'flow';

            /**
             * Aliases: Code. Group: Buttons and suggested replies. Usage: Map it to the code a
             * copyCode button copies (WhatsApp up to 20 characters). Put the code on the
             * clipboard; required for copyCode.
             */
            code?: string;

            /**
             * Aliases: Calendar event. Group: Buttons and suggested replies. Usage: Map it to
             * the event an RCS create-calendar-event action adds. Save the event to the
             * recipient's calendar; required for calendar.
             */
            event?: Button.Event;

            /**
             * Aliases: Flow ID. Group: Buttons and suggested replies. Usage: Map it to the
             * flow_id of a WhatsApp FLOW button: the id WhatsApp Manager shows for a Flow
             * published on the WhatsApp account that sends the template. Open the Flow;
             * required for flow. Only WhatsApp shows a flow button; drop it on every other
             * channel.
             */
            flowId?: string;

            location?: Button.Location;

            /**
             * Aliases: Webview (webview). Group: Buttons and suggested replies. Usage: Map it
             * to the RCS browser or webview choice, or a Telegram Mini App for webview. Open
             * the page in a browser or inside the chat; where a channel opens a browser only,
             * a good candidate to remove.
             */
            open?: 'browser' | 'webview';

            /**
             * Aliases: Postback data, Callback data. Group: Buttons and suggested replies.
             * Usage: Send it back when a reply button is tapped (RCS up to 2,048 characters;
             * Telegram 1–64 bytes). Tell the replies apart; where a channel sends back the
             * label only, a good candidate to remove.
             */
            payload?: string;

            /**
             * Aliases: Number. Group: Buttons and suggested replies. Usage: Map it to the
             * number a call button dials (WhatsApp 20 characters). Start a phone call;
             * required for call.
             */
            phone?: string;

            /**
             * Aliases: Webview mode. Group: Buttons and suggested replies. Usage: Map it to
             * the RCS webview mode. Size the in-chat page; drop it on every other channel.
             */
            size?: 'full' | 'half' | 'tall';

            /**
             * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
             * address a url button opens (WhatsApp up to 2,000 characters with 1 variable at
             * the end; Viber 1,000). Open the page; required for url.
             */
            url?: unknown;
          }

          export namespace Button {
            /**
             * Aliases: Calendar event. Group: Buttons and suggested replies. Usage: Map it to
             * the event an RCS create-calendar-event action adds. Save the event to the
             * recipient's calendar; required for calendar.
             */
            export interface Event {
              /**
               * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
               * event's end time. Place the event in the calendar; never remove it.
               */
              end: string;

              /**
               * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
               * event's start time. Place the event in the calendar; never remove it.
               */
              start: string;

              /**
               * Aliases: Event title. Group: Buttons and suggested replies. Usage: Map it to the
               * event title (RCS up to 100 characters). Name the event; never remove it.
               */
              title: string;

              /**
               * Aliases: Event description. Group: Buttons and suggested replies. Usage: Map it
               * to the event description (RCS up to 500 characters). Describe the event; a good
               * candidate to remove when space is short.
               */
              body?: string;
            }

            export interface Location {
              /**
               * Aliases: none. Group: Location and contact. Usage: Map it to the location's
               * latitude. Place the pin; never remove it. May be a variable ({{name}}) filled
               * with a number per send.
               */
              latitude: number | string;

              /**
               * Aliases: none. Group: Location and contact. Usage: Map it to the location's
               * longitude. Place the pin; never remove it. May be a variable ({{name}}) filled
               * with a number per send.
               */
              longitude: number | string;

              /**
               * Aliases: Venue address. Group: Location and contact. Usage: Map it to the
               * place's address (a Telegram venue's address). Describe where the place is; drop
               * it where a channel shows the pin only.
               */
              address?: string;

              /**
               * Aliases: Place name, Venue title. Group: Location and contact. Usage: Map it to
               * the place's name (a Telegram venue's title). Name the place; drop it where a
               * channel shows the pin only.
               */
              name?: string;
            }
          }

          export interface Media {
            /**
             * Aliases: Picture, Photos (image); File (document); GIF (animation); Voice note
             * (voice). Group: Media attachments. Usage: Read it to pick the channel's media
             * kind. Show the file the right way; where a channel lacks the kind, fall back
             * (voice and videoNote to audio and video, livePhoto to image, animation to video)
             * or drop the item.
             */
            type:
              | 'image'
              | 'video'
              | 'audio'
              | 'document'
              | 'animation'
              | 'sticker'
              | 'voice'
              | 'videoNote'
              | 'livePhoto';

            /**
             * Aliases: Media URL. Group: Media attachments. Usage: Read it to fetch or upload
             * the file for the channel. Point to the file; never remove it. May be a variable
             * alone ({{name}}) or contain variables, filled per send, so an approved template
             * can send a different file each time.
             */
            url: unknown | string;

            /**
             * Aliases: Thumbnail. Group: Media attachments. Usage: Map it to the RCS thumbnail
             * or the Viber video thumbnail. Show a preview while the file loads; drop it where
             * a channel makes its own.
             */
            thumbnail?: string;
          }
        }
      }

      export interface Contact {
        /**
         * Aliases: none. Group: Location and contact. Usage: Map it to the contact card's
         * name. Name the contact; never remove it.
         */
        name: string;

        /**
         * Aliases: none. Group: Location and contact. Usage: Map it to the contact card's
         * phone number. Let the recipient save or call the number; keep it where the
         * channel's card takes one.
         */
        phone?: string;
      }

      /**
       * Aliases: Link preview, Rich link, URL message. Group: Other message types.
       * Usage: Map it to an RCS link preview, an Apple rich link or a Viber URL message.
       * Show a web page as a tappable preview; elsewhere a good candidate to simplify
       * into the URL in the body.
       */
      export interface Link {
        /**
         * Aliases: none. Group: Other message types. Usage: Map it to the previewed page's
         * address. Open the page; never remove it.
         */
        url: string;
      }

      /**
       * Aliases: List message, List picker. Group: Lists and pickers. Usage: Map it to
       * the Viber list message or the Apple list picker; the body is the list's prompt.
       * Let the recipient pick from a menu; elsewhere a good candidate to simplify into
       * reply buttons or numbered lines in the body.
       */
      export interface List {
        /**
         * Aliases: Sections. Group: Lists and pickers. Usage: Map each item to an Apple
         * list picker section; Viber takes one section. Group the options; merge them into
         * one section where a channel has no sections.
         */
        sections: Array<List.Section>;
      }

      export namespace List {
        export interface Section {
          /**
           * Aliases: Selectable replies, Items. Group: Lists and pickers. Usage: Map each
           * item to one list option. Show the options to pick from; past a channel's count
           * (Viber 2–5), drop the last items.
           */
          items: Array<Section.Item>;

          /**
           * Aliases: Multi-select. Group: Lists and pickers. Usage: Map it to the Apple
           * per-section multi-select flag. Let the recipient pick more than one option;
           * where a channel allows one pick only, a good candidate to remove.
           */
          multiple?: boolean;

          /**
           * Aliases: Section title. Group: Lists and pickers. Usage: Map it to the Apple
           * list picker section title. Name a group of options; drop it where a channel has
           * no sections.
           */
          title?: string;
        }

        export namespace Section {
          export interface Item {
            /**
             * Aliases: none. Group: Lists and pickers. Usage: Send it back as the answer when
             * the option is picked. Keep it on every channel that has lists.
             */
            id: string;

            /**
             * Aliases: Item title. Group: Lists and pickers. Usage: Map it to the option's
             * text. Name the option; never remove it.
             */
            title: string;

            /**
             * Aliases: Item image. Group: Lists and pickers. Usage: Map it to the Apple list
             * picker item image (60×60 pt, 180 px @3x). Show a picture beside the option; drop
             * it on Viber.
             */
            image?: string;

            /**
             * Aliases: Item subtitle. Group: Lists and pickers. Usage: Map it to the WhatsApp
             * list row description (72 characters) or the Apple list picker item subtitle. Add
             * a second line to the option; drop it on Viber.
             */
            subtitle?: string;
          }
        }
      }

      export interface Location {
        /**
         * Aliases: none. Group: Location and contact. Usage: Map it to the location's
         * latitude. Place the pin; never remove it. May be a variable ({{name}}) filled
         * with a number per send.
         */
        latitude: number | string;

        /**
         * Aliases: none. Group: Location and contact. Usage: Map it to the location's
         * longitude. Place the pin; never remove it. May be a variable ({{name}}) filled
         * with a number per send.
         */
        longitude: number | string;

        /**
         * Aliases: Venue address. Group: Location and contact. Usage: Map it to the
         * place's address (a Telegram venue's address). Describe where the place is; drop
         * it where a channel shows the pin only.
         */
        address?: string;

        /**
         * Aliases: Place name, Venue title. Group: Location and contact. Usage: Map it to
         * the place's name (a Telegram venue's title). Name the place; drop it where a
         * channel shows the pin only.
         */
        name?: string;
      }

      export interface Media {
        /**
         * Aliases: Picture, Photos (image); File (document); GIF (animation); Voice note
         * (voice). Group: Media attachments. Usage: Read it to pick the channel's media
         * kind. Show the file the right way; where a channel lacks the kind, fall back
         * (voice and videoNote to audio and video, livePhoto to image, animation to video)
         * or drop the item.
         */
        type:
          | 'image'
          | 'video'
          | 'audio'
          | 'document'
          | 'animation'
          | 'sticker'
          | 'voice'
          | 'videoNote'
          | 'livePhoto';

        /**
         * Aliases: Media URL. Group: Media attachments. Usage: Read it to fetch or upload
         * the file for the channel. Point to the file; never remove it. May be a variable
         * alone ({{name}}) or contain variables, filled per send, so an approved template
         * can send a different file each time.
         */
        url: unknown | string;

        /**
         * Aliases: Thumbnail. Group: Media attachments. Usage: Map it to the RCS thumbnail
         * or the Viber video thumbnail. Show a preview while the file loads; drop it where
         * a channel makes its own.
         */
        thumbnail?: string;
      }

      /**
       * Aliases: Limited-time offer. Group: Commerce and offers. Usage: Map it to the
       * WhatsApp limited-time offer's expiry date and countdown timer; elsewhere write
       * the expiry as a date in the body. Show how long an offer lasts; elsewhere a good
       * candidate to simplify into a date in the body.
       */
      export interface Offer {
        /**
         * Aliases: Countdown timer. Group: Commerce and offers. Usage: Map it to the
         * offer's countdown timer (WhatsApp's has_expiration). Show the time left; false
         * shows no expiry, and an offer without a countdown may leave out expiry.
         */
        countdown?: boolean;

        /**
         * Aliases: Expiry date. Group: Commerce and offers. Usage: Map it to the offer's
         * expiry date. Say when the offer ends. May be a variable ({{name}}) filled with
         * an ISO 8601 date-time per send. Required unless countdown is false.
         */
        expiry?: unknown | string;
      }

      /**
       * Aliases: Message template, Templates. Group: Approved templates and free-form
       * messages. Usage: Map it to the channel's template object where one exists
       * (WhatsApp; Viber in Russia, Ukraine and Belarus) to submit for approval;
       * free-form channels read only its variables. Leave it out for a free-form
       * message.
       */
      export interface Template {
        /**
         * Aliases: Template category. Group: Approved templates and free-form messages.
         * Usage: Map it to the template category for review, and check category-only
         * features against it (a carousel is marketing only; a location header is utility
         * and marketing only). Drop it on free-form channels.
         */
        category?: 'marketing' | 'utility' | 'authentication';

        /**
         * Aliases: Template name. Group: Approved templates and free-form messages. Usage:
         * Map it to the template name when submitting for approval. Not used on free-form
         * channels; drop it there.
         */
        name?: string;

        /**
         * Aliases: Variables. Group: Approved templates and free-form messages. Usage:
         * Read it to find each {{name}} in the text and its example value; send the
         * examples for template review and fill the real values at send time. Keep it on
         * every channel that sends personalized text.
         */
        variables?: { [key: string]: Template.Variables };
      }

      export namespace Template {
        export interface Variables {
          /**
           * Aliases: Sample value. Group: Approved templates and free-form messages. Usage:
           * Send it as the variable's sample for template review, and show it in previews.
           * Not needed on free-form channels.
           */
          example: string;

          /**
           * Aliases: Fallback value, Saved value. Group: Approved templates and free-form
           * messages. Usage: Fill the variable with it when a send gives no value, so the
           * variable is optional; a send that gives one overrides it. Leave it out to make
           * every send give a value.
           */
          default?: string;

          /**
           * Aliases: Format, Validation, Regex. Group: Approved templates and free-form
           * messages. Usage: Refuse a send whose value for the variable does not match this
           * regular expression, which is not anchored: write ^ and $ to match the whole
           * value. The example and the default must match it. Only for a variable standing
           * for text; a file's address, a coordinate or a date-time has its own format.
           */
          pattern?: string;
        }
      }
    }
  }
}

/**
 * Body section of a message template.
 *
 * A body picks one of two authoring strategies, and mixing them is refused
 * (TemplateDefinitionValidator.HaveValidChannelConfiguration): a shared
 * multiChannel body on its own, or an explicit sms + whatsapp pair, both present.
 *
 * multiChannel together with sms or whatsapp is rejected, and so is sms or
 * whatsapp on its own — every template is expected to be deliverable on every
 * channel. rcs is the one true override: it may accompany either strategy to vary
 * the copy, but cannot stand alone.
 */
export interface TemplateBody {
  /**
   * Supply nonblank template text, one media item, or both.
   */
  mms?: TemplateMmsBodyContent | null;

  /**
   * The shared body, used for every channel. One half of the choice described above.
   */
  multiChannel?: TemplateBodyContent | null;

  /**
   * RCS-specific copy that overrides the chosen strategy for RCS only. The one true
   * override: optional on top of either strategy, but it cannot be the only body
   * present. Its length cap is the higher one described on Template.
   */
  rcs?: TemplateBodyContent | null;

  /**
   * The SMS body. It does not override multiChannel, it replaces it.
   */
  sms?: TemplateBodyContent | null;

  /**
   * The WhatsApp body. It does not override multiChannel, it replaces it.
   */
  whatsapp?: TemplateBodyContent | null;
}

export interface TemplateBodyContent {
  /**
   * The body copy, with variables written as {{index:variable}}.
   *
   * Up to 1,024 characters for multiChannel, sms and whatsapp, 1,600 for mms and
   * 3,072 for rcs. MMS may omit text when it supplies an attachment.
   *
   * Meta requires every variable to carry surrounding context, so a body is refused
   * unless it also satisfies all of the following (enforced by
   * TemplateDefinitionValidator): At least one letter before the first variable and
   * after the last — trailing punctuation such as "... {{1:variable}}." does not
   * count. At least (2 × variable count) + 1 words once the placeholders are
   * removed. No two variables adjacent with only whitespace between them. No leading
   * or trailing newline, no more than two consecutive line breaks, and no more than
   * four consecutive spaces.
   *
   * Example: "Hello {{0:variable}}! Welcome to {{1:variable}}. We are glad to have
   * you on board." — two variables, so at least five words are required, and the
   * copy after the final variable contains letters.
   */
  template: string;

  /**
   * The type of body content. Defaults to "text" when omitted, which also fills it
   * in when reading stored bodies saved without it; the template editor refuses to
   * load a body with no type.
   */
  type?: string | null;

  /**
   * The variables referenced by the body copy, one entry per {{index:variable}}
   * placeholder.
   */
  variables?: Array<TemplateVariable> | null;
}

/**
 * Interactive button in a message template
 */
export interface TemplateButton {
  /**
   * Except for OTP, include text. QUICK_REPLY needs quickReplyType, PHONE_NUMBER
   * needs countryCode and phoneNumber, COPY_CODE needs offerCode, VOICE_CALL needs
   * activeFor, and URL needs urlType and url. A dynamic URL needs one trailing
   * variable.
   */
  props: TemplateButtonProps;

  /**
   * Use QUICK_REPLY, URL, VOICE_CALL, PHONE_NUMBER, COPY_CODE or OTP. Button types
   * are case-sensitive.
   */
  type: string;

  /**
   * The button's identifier (1-based index), unique within the template.
   *
   * Omitting it is only safe for a template holding a single button. The field is a
   * non-nullable int, so every button that leaves it out defaults to 0, and two such
   * buttons are refused by the unique-id rule ("Button IDs must be unique"). Number
   * them from 1 in the order they should appear — order matters on RCS, where only
   * the first four buttons render.
   */
  id?: number;
}

/**
 * Except for OTP, include text. QUICK_REPLY needs quickReplyType, PHONE_NUMBER
 * needs countryCode and phoneNumber, COPY_CODE needs offerCode, VOICE_CALL needs
 * activeFor, and URL needs urlType and url. A dynamic URL needs one trailing
 * variable.
 */
export interface TemplateButtonProps {
  activeFor: number;

  countryCode: string;

  offerCode: string;

  phoneNumber: string;

  /**
   * For QUICK_REPLY, use custom or pre-configured.
   */
  quickReplyType: string;

  /**
   * The button's label. Required for every button type, and capped at
   * TemplateContentLimits.MaxButtonTextLength (25) characters.
   *
   * Meta accepts only static text here, so a label is refused when it contains a
   * {{...}} variable placeholder, a newline, an emoji, or WhatsApp formatting markup
   * (\*, \_, ~) — enforced by ApplyButtonLabelContentRules in
   * TemplateButtonValidator. Meta reports all four as one error: "Buttons can't have
   * any variables, newlines, emojis, or formatting characters."
   *
   * AUTHENTICATION OTP buttons are the exception: Meta auto-localizes their label
   * from the template language, and the converter drops whatever text was sent.
   */
  text: string;

  /**
   * An HTTP or HTTPS address. Static URLs have no variables. A dynamic URL ends in
   * its single variable placeholder.
   */
  url: string;

  /**
   * For URL, use static or dynamic.
   */
  urlType: string;

  /**
   * Variables embedded in a dynamic URL button (only when UrlType = dynamic). Count
   * is capped by TemplateContentLimits.MaxUrlButtonVariables; the placeholder must
   * appear at the end of Url (validated in TemplateDefinitionValidator).
   */
  variables: Array<TemplateVariable>;

  autofillText?: string | null;

  otpType?: string | null;

  packageName?: string | null;

  signatureHash?: string | null;
}

/**
 * Complete definition of a message template including header, body, footer, and
 * buttons (the legacy definition). Legacy definitions are deprecated and stop
 * being accepted on 1 March 2027; write templates as STL (an object with
 * `stlVersion`).
 */
export interface TemplateDefinition {
  /**
   * Body section of a message template.
   *
   * A body picks one of two authoring strategies, and mixing them is refused
   * (TemplateDefinitionValidator.HaveValidChannelConfiguration): a shared
   * multiChannel body on its own, or an explicit sms + whatsapp pair, both present.
   *
   * multiChannel together with sms or whatsapp is rejected, and so is sms or
   * whatsapp on its own — every template is expected to be deliverable on every
   * channel. rcs is the one true override: it may accompany either strategy to vary
   * the copy, but cannot stand alone.
   */
  body: TemplateBody;

  /**
   * Configuration for AUTHENTICATION category templates
   */
  authenticationConfig?: AuthenticationConfig | null;

  /**
   * Optional list of interactive buttons (e.g., quick replies, URLs, phone numbers)
   */
  buttons?: Array<TemplateButton> | null;

  /**
   * The version of the template definition format
   */
  definitionVersion?: string | null;

  /**
   * Footer section of a message template
   */
  footer?: TemplateFooter | null;

  /**
   * Header section of a message template
   */
  header?: TemplateHeader | null;
}

/**
 * Footer section of a message template
 */
export interface TemplateFooter {
  /**
   * Nonblank literal footer text. Placeholders are rejected.
   */
  template: string;

  /**
   * The type of footer (typically "text")
   */
  type?: string | null;

  /**
   * Footer text cannot contain variables. Omit this list or leave it empty.
   */
  variables?: Array<TemplateVariable> | null;
}

/**
 * Header section of a message template
 */
export interface TemplateHeader {
  /**
   * The header template text with optional variable placeholders (e.g., "Welcome to
   * {{0:variable}}")
   */
  template: string;

  /**
   * Request-only. The s.dm URL of the asset Meta's reviewers see —
   * https://s.dm/s/{ID}, eight uppercase characters, uploaded to s.dm out of band.
   * NormalizeRichHeader folds it into the synthesized media variable's Props.Sample
   * and clears it, so it never persists and a stored definition is indistinguishable
   * from an imported one.
   *
   * Stricter than the send path on purpose:
   * TemplateUtils.ValidateMediaVariableValues accepts any absolute https URL for the
   * per-send asset, because that one is the customer's and may live behind a signed
   * CDN link. This one is the review sample, has to outlive every resubmission, and
   * so must be ours. Do not "fix" one to match the other.
   */
  example_url?: string | null;

  /**
   * The map pin a location header drops. Meta wants none of this at creation — the
   * component is just {"type":"header","format":"location"} — so these values exist
   * for Sent: a preview, and the default a StaticResource header falls back to at
   * send.
   */
  location?: TemplateHeaderLocation | null;

  /**
   * Whether the asset registered at creation is reused when a caller omits the
   * header's variable at send time. Default false — the caller must supply it per
   * message, which is the behaviour every existing template has. Written only when
   * true, so a default-valued header serializes byte-identically to one imported
   * from Meta.
   *
   * Stored and validated but not yet honoured at send: that lands with the Resumable
   * Upload work, alongside the code that lets such a template be approved in the
   * first place.
   */
  static_resource?: boolean;

  /**
   * Header kinds supported for Meta submission. Saving a draft can apply text rules
   * to an unknown kind; submission rejects unsupported kinds. On creation, media
   * headers require an s.dm sample in example_url or the media variable's sample. On
   * update it is optional.
   *
   * text — up to 60 characters, at most one variable. image — png, jpg or jpeg.
   * video — mp4. gif — mp4, max 3.5MB. WhatsApp renders larger files as an ordinary
   * video. document — pdf or docx; only the first page is shown as a thumbnail, so
   * pdf is the practical choice. location — a map pin, supplied through Location.
   *
   * Kept lowercase because MetaToTemplateConverter writes Meta's format through
   * ToLowerInvariant() into this field on import, and the two are compared directly.
   */
  type?: string | null;

  /**
   * A text header accepts one variable. A location header can contain four.
   */
  variables?: Array<TemplateVariable> | null;
}

/**
 * The map pin a location header drops. Meta wants none of this at creation — the
 * component is just {"type":"header","format":"location"} — so these values exist
 * for Sent: a preview, and the default a StaticResource header falls back to at
 * send.
 */
export interface TemplateHeaderLocation {
  address: string;

  latitude: string;

  longitude: string;

  name: string;
}

/**
 * One attachment on an MMS template body.
 */
export interface TemplateMediaItem {
  /**
   * Optional, case-insensitive: image, video, document or contact.
   */
  mediaType?: string | null;

  /**
   * When supplied, use a public HTTPS URL with a DNS hostname. IP literals are
   * refused.
   */
  url?: string;
}

/**
 * Supply nonblank template text, one media item, or both.
 */
export interface TemplateMmsBodyContent extends TemplateBodyContent {
  /**
   * Attachments carried by every send on this template, in order. A per-send
   * media_urls on the request replaces this list rather than adding to it, so a
   * template can hold a default creative and a caller can still send something
   * recipient-specific.
   */
  media?: Array<TemplateMediaItem> | null;

  /**
   * MMS subject line. Optional — most handsets render it above the body, some ignore
   * it entirely. Deliberately its own field rather than riding TemplateHeader: the
   * header is authored once and shared across every channel, and carries Meta's
   * 60-character cap plus its no-newline, no-emoji text rules, none of which
   * describe an MMS subject.
   */
  subject?: string | null;
}

/**
 * SDK-style template reference: resolve by id, by slug or by name (exactly one),
 * with optional parameters.
 */
export interface TemplateRef {
  /**
   * Template ID (mutually exclusive with slug and name)
   */
  id?: string | null;

  /**
   * Template name (mutually exclusive with id and slug)
   */
  name?: string | null;

  /**
   * Values by variable name. Omit or leave blank to use a configured default.
   * Missing media slots are required only when all resolved channels are WhatsApp.
   */
  parameters?: { [key: string]: string } | null;

  /**
   * Trimmed and lowercased. If nonblank, use up to 100 letters, digits and
   * underscores, starting with a letter or digit. A UUID must be supplied as id.
   */
  slug?: string | null;
}

export interface TemplateVariable {
  /**
   * The variable's name, and the key callers use for it in a send request's
   * parameters object. Must start with a letter and hold only letters, digits and
   * underscores.
   */
  name: string;

  /**
   * For variable, supply variableType and a sample (optional for authentication
   * templates). For link, supply url. For media, supply mediaType.
   */
  props: TemplateVariableProps;

  /**
   * Use variable, link or media. Each type requires different props.
   */
  type: string;

  /**
   * The variable's index, and the number its {{index:variable}} placeholder refers
   * to.
   *
   * Omitting it is only safe for a section holding a single variable. The field is a
   * non-nullable int, so every variable that leaves it out defaults to 0, and a
   * section with two such variables is refused by the unique-id rule ("variables
   * must have unique IDs"). Number them from 0 in the order they appear.
   */
  id?: number;
}

/**
 * For variable, supply variableType and a sample (optional for authentication
 * templates). For link, supply url. For media, supply mediaType.
 */
export interface TemplateVariableProps {
  /**
   * Media format. A header media slot can supply a sample without a static URL.
   */
  mediaType: string;

  /**
   * Example value substituted into the template when previewing it and when
   * submitting it to Meta for review. Free text by nature, so the converter accepts
   * a JSON number or boolean here and normalizes it — see
   * JsonScalarToStringConverter for why — and guarantees it is always serialized
   * back out as a JSON string.
   */
  sample: string;

  url: string;

  /**
   * Variable type: text, link, image or file.
   */
  variableType: string;

  alt?: string | null;

  regex?: string | null;

  shortUrl?: string | null;
}

/**
 * A paginated list of templates.
 */
export interface TemplatesList {
  /**
   * Pagination metadata for list responses
   */
  pagination?: WebhooksAPI.PaginationMeta;

  /**
   * The templates on this page.
   */
  templates?: Array<TemplatesList.Template>;
}

export namespace TemplatesList {
  /**
   * A template as GET /v3/templates lists it: where it stands on each channel,
   * without its versions.
   */
  export interface Template {
    /**
     * Which customer owns this — the key's own, or the profile named in x-profile-id.
     * Says whose resource this is, which the resource's own id does not.
     */
    customer_id: string;

    /**
     * Unique template identifier
     */
    id?: string;

    /**
     * Which consent keyword this template answers, when it is one of Sent's
     * auto-replies: OPT_IN, OPT_OUT, HELP, or OTHER for a customer-defined keyword.
     * Null for an ordinary template, and omitted from the response, so its presence is
     * the answer to "is this an auto-reply".
     *
     * Deliberately not required, unlike CustomerId, even though the same "no single
     * mapper" argument applies: NJsonSchema publishes a C# required member in the
     * schema's required array, so the contract would have advertised a field this
     * response omits for every ordinary template, and a generated client could refuse
     * the common case. A compile-time guard is not worth a wrong published contract.
     * Every mapping site sets it explicitly, and TemplateResponseSchemaTests pins the
     * field as optional so it cannot be reintroduced.
     */
    auto_reply_action?: string | null;

    /**
     * Where the auto-reply applies, with auto_reply_number_type and auto_reply_sender:
     * the channel (sms, whatsapp, rcs), on sms narrowed to one number type or one of
     * the account's own numbers. All absent: the whole account. Read-only here; set in
     * the dashboard.
     */
    auto_reply_channel?: string | null;

    auto_reply_number_type?: string | null;

    auto_reply_sender?: string | null;

    /**
     * Template category: MARKETING, UTILITY, AUTHENTICATION
     */
    category?: string;

    /**
     * Where the template stands on each channel it was submitted for, in canonical
     * order (sms, whatsapp, rcs, mms). A channel sends the template only while its
     * entry is APPROVED, whatever status says of the template as a whole. Empty for a
     * template that was never submitted. GET /v3/templates/{id} has it per version, in
     * versions.
     */
    channel_statuses?: Array<Template.ChannelStatus>;

    /**
     * The channels this template's definition can render on, in canonical order: sms,
     * whatsapp, rcs, mms.
     *
     * Derived from the definition's body, mirroring each channel's send-time fallback
     * chain, so a channel is listed only when a real body would be produced for it:
     * SMS reads sms ?? multiChannel, WhatsApp reads whatsapp ?? multiChannel, and RCS
     * and MMS read rcs ?? multiChannel ?? sms and mms ?? multiChannel ?? sms. A
     * multiChannel body therefore reports all four, and the extra SMS fallback is why
     * an sms/whatsapp pair reports RCS and MMS too.
     *
     * This says what the content can render on, not what may be sent: sending also
     * needs the template approved for that channel, and MMS needs an attachment, from
     * media_urls or the template's mms body.
     */
    channels?: Array<string> | null;

    /**
     * legacy for a template with a definition, or content for one written as content
     * (STL)
     */
    content_format?: string;

    /**
     * When the template was created
     */
    created_at?: string;

    /**
     * What the template sends, in the shape a create or an update takes, so a caller
     * can read what the template says before it sends it. For a template written as
     * content (STL), the document of the newest version some channel sends, null while
     * none does. versions on GET /v3/templates/{id} has each version's, and says which
     * one a channel sends.
     */
    definition?: TemplatesAPI.TemplateDefinition | Template.StlMessage | unknown | null;

    /**
     * Whether the template is published and active
     */
    is_published?: boolean;

    /**
     * Template language code (e.g., en_US)
     */
    language?: string;

    /**
     * Template display name
     */
    name?: string;

    /**
     * The template's slug: a stable, URL-safe name a send can use in place of the id
     * (template.slug on POST /v3/messages). Given at creation from the name and never
     * changed.
     */
    slug?: string | null;

    /**
     * Template status: DRAFT, PENDING, APPROVED, REJECTED, PAUSED, DISABLED or
     * REVOKED. A template created with submit_for_review: false starts as DRAFT and
     * stays there until it is submitted.
     *
     * Describes what the template sends, as do channels and variables: while an edit
     * of an approved template is in review, or after it was rejected, the template
     * stays APPROVED and keeps sending its approved content, and GET
     * /v3/templates/{id} lists the edit in versions.
     */
    status?: string;

    /**
     * When the template was last updated
     */
    updated_at?: string | null;

    /**
     * Template variables for personalization
     */
    variables?: Array<string> | null;
  }

  export namespace Template {
    /**
     * Where a template stands on one channel.
     */
    export interface ChannelStatus {
      /**
       * The channel: sms, whatsapp, rcs or mms
       */
      channel?: string;

      /**
       * Why the channel is not approved, when a reason was given
       */
      reason?: string | null;

      /**
       * APPROVED while the channel sends the template. Otherwise where its review
       * stands: PENDING while it is in review, REJECTED once it was rejected, REVOKED
       * when an approval was withdrawn, or the state WhatsApp reports for the template
       * (PAUSED, DISABLED, DELETED and the like).
       */
      status?: string;

      /**
       * When the channel's status was last decided
       */
      updated_at?: string;
    }

    /**
     * One message written in STL. Shared properties work on every channel that has the
     * feature; x\_<channel> blocks hold features only one channel has. Channel limits
     * live in the descriptions, not in the shared properties, because they differ per
     * channel. Extension blocks do encode their channel's limits.
     */
    export interface StlMessage {
      /**
       * Aliases: Body, SMS body, Text, Caption, Content, Description, Prompt, Paragraph.
       * Group: Text and length limits. Usage: Map it to the channel's main text field
       * (body, text, caption, card description or list prompt). Show the main message
       * text; every channel supports it, so never remove it.
       */
      body: string;

      /**
       * Aliases: none. Group: none (document). Usage: Read it first to choose the
       * parsing rules for the rest of the message. Never remove it.
       */
      stlVersion: '1.0';

      /**
       * Aliases: Authentication template. Group: Payments and authentication. Usage: Map
       * it to the WhatsApp authentication template or an RCS one-time code read by the
       * SMS Retriever API. Give the recipient a one-time code; where a channel has no
       * code feature, a good candidate to fall back to a code in the body.
       */
      auth?: StlMessage.Auth;

      /**
       * Aliases: Buttons, Suggestions, Suggested actions, Keyboards, CTA. Group: Buttons
       * and suggested replies. Usage: Map each item to the channel's buttons,
       * suggestions, keyboard or quick replies. Let the recipient reply or act in one
       * tap; past a channel's limit, drop the last items first. Where a channel lacks a
       * type, put its link, number or code in the body, or drop it.
       */
      buttons?: Array<StlMessage.Button>;

      card?: StlMessage.Card;

      /**
       * Aliases: Carousel, Media card carousel, Rich media, Slideshow. Group: Carousel.
       * Usage: Map it to the WhatsApp media card carousel, the RCS carousel, the Viber
       * carousel or a Telegram media group or slideshow. Show several cards to swipe
       * through; where a channel has no carousel, a good candidate to cut to its first
       * card or to turn into a list.
       */
      carousel?: StlMessage.Carousel;

      contact?: StlMessage.Contact;

      /**
       * Aliases: Footer. Group: Footer. Usage: Map it to the WhatsApp footer. Show a
       * short static note under the body; a good candidate for removal, or for folding
       * into the body, elsewhere.
       */
      footer?: string;

      /**
       * Aliases: Formatting; Markdown (markdown). Group: Text formatting. Usage: Read it
       * to turn STL marks in the text into the channel's markup. Where a channel has no
       * formatting, strip the marks and keep the words; a good candidate to simplify to
       * plain.
       */
      format?: 'plain' | 'markdown';

      /**
       * Aliases: Header, Bubble title. Group: Header. Usage: Map it to the WhatsApp text
       * header, the RCS card title, or the Apple bubble title (on a text message, its
       * bold subject). Show a short title above the body; a good candidate to fold into
       * the first line of the body where a channel has no header.
       */
      header?: string;

      /**
       * Aliases: Link preview, Rich link, URL message. Group: Other message types.
       * Usage: Map it to an RCS link preview, an Apple rich link or a Viber URL message.
       * Show a web page as a tappable preview; elsewhere a good candidate to simplify
       * into the URL in the body.
       */
      link?: StlMessage.Link;

      /**
       * Aliases: List message, List picker. Group: Lists and pickers. Usage: Map it to
       * the Viber list message or the Apple list picker; the body is the list's prompt.
       * Let the recipient pick from a menu; elsewhere a good candidate to simplify into
       * reply buttons or numbered lines in the body.
       */
      list?: StlMessage.List;

      location?: StlMessage.Location;

      /**
       * Aliases: Media, Attachments, Header media, Media group. Group: Media
       * attachments. Usage: Map each item to the channel's media field (header media,
       * attachment, picture, file, or a Telegram media group). Show files with the
       * message; where a channel takes fewer items, send the rest as messages of their
       * own or drop them.
       */
      media?: Array<StlMessage.Media>;

      /**
       * Aliases: Limited-time offer. Group: Commerce and offers. Usage: Map it to the
       * WhatsApp limited-time offer's expiry date and countdown timer; elsewhere write
       * the expiry as a date in the body. Show how long an offer lasts; elsewhere a good
       * candidate to simplify into a date in the body.
       */
      offer?: StlMessage.Offer;

      /**
       * Aliases: Subject, MMS subject. Group: Header. Usage: Map it to the MMS subject
       * line. Show a short line above the message where the channel has a subject;
       * channels without one ignore it, so never fold it into the body.
       */
      subject?: string;

      /**
       * Aliases: Message template, Templates. Group: Approved templates and free-form
       * messages. Usage: Map it to the channel's template object where one exists
       * (WhatsApp; Viber in Russia, Ukraine and Belarus) to submit for approval;
       * free-form channels read only its variables. Leave it out for a free-form
       * message.
       */
      template?: StlMessage.Template;
    }

    export namespace StlMessage {
      /**
       * Aliases: Authentication template. Group: Payments and authentication. Usage: Map
       * it to the WhatsApp authentication template or an RCS one-time code read by the
       * SMS Retriever API. Give the recipient a one-time code; where a channel has no
       * code feature, a good candidate to fall back to a code in the body.
       */
      export interface Auth {
        /**
         * Aliases: OTP code. Group: Payments and authentication. Usage: Map it to the
         * one-time code (on WhatsApp, the only variable). Give the recipient the code;
         * never remove it.
         */
        code: string;

        /**
         * Aliases: OTP (otp). Group: Payments and authentication. Usage: Read it to choose
         * the kind of authentication; STL 1.0 has one-time codes only. Never remove it.
         */
        method: 'otp';

        /**
         * Aliases: Supported apps, Autofill apps. Group: Payments and authentication.
         * Usage: Map it to WhatsApp's supported apps for a one-tap button. Needed for
         * one-tap; other channels ignore it today.
         */
        apps?: Array<Auth.App>;

        /**
         * Aliases: OTP button; Copy code (copyCode); One-tap (oneTap). Group: Payments and
         * authentication. Usage: Map it to the WhatsApp authentication button type. Let
         * the recipient copy or autofill the code in one tap; drop it on channels without
         * code buttons.
         */
        delivery?: 'copyCode' | 'oneTap';

        /**
         * Aliases: Code expiration, Expiry note. Group: Payments and authentication.
         * Usage: Map it to the expiry footer WhatsApp adds ("This code expires in 10
         * minutes."). Say how long the code lasts; other channels ignore it, since their
         * text is the body.
         */
        expiryMinutes?: number;

        /**
         * Aliases: Button label. Group: Payments and authentication. Usage: Map it to the
         * label of the code button. Name the action; channels that set their own label
         * ignore it.
         */
        label?: string;

        /**
         * Aliases: Security recommendation. Group: Payments and authentication. Usage: Map
         * it to the security line WhatsApp adds after the code ("For your security, do not
         * share this code."). Warn the recipient not to share the code; other channels
         * ignore it, since their text is the body.
         */
        securityNote?: boolean;
      }

      export namespace Auth {
        export interface App {
          /**
           * Aliases: Package name. Group: Payments and authentication. Usage: Map it to the
           * Android package name of the app that fills in the code. Name the app; never
           * remove it.
           */
          packageName: string;

          /**
           * Aliases: App signature hash. Group: Payments and authentication. Usage: Map it
           * to the app's 11-character signing-key hash, the one Android's SMS Retriever
           * uses. Prove the app is the one named; never remove it.
           */
          signatureHash: string;
        }
      }

      export interface Button {
        /**
         * Aliases: Button label. Group: Buttons and suggested replies. Usage: Map it to
         * the button's text. Name the action; never remove it, and shorten it to the
         * channel's limit (25 on WhatsApp and RCS, 30 on Viber).
         */
        label: string;

        /**
         * Aliases: Quick reply, Suggested reply, Callback (reply); URL button, Open URL,
         * Mini App, Web app (url); Phone number, Dial (call); Copy code, Copy-text, Coupon
         * code (copyCode); Share location, Request location (shareLocation); View location
         * (viewLocation); Create calendar event (calendar); WhatsApp Flow (flow). Group:
         * Buttons and suggested replies. Usage: Read it to pick the channel's button kind.
         * Do the right thing on tap; drop the button where a channel lacks the kind.
         */
        type: 'reply' | 'url' | 'call' | 'copyCode' | 'shareLocation' | 'viewLocation' | 'calendar' | 'flow';

        /**
         * Aliases: Code. Group: Buttons and suggested replies. Usage: Map it to the code a
         * copyCode button copies (WhatsApp up to 20 characters). Put the code on the
         * clipboard; required for copyCode.
         */
        code?: string;

        /**
         * Aliases: Calendar event. Group: Buttons and suggested replies. Usage: Map it to
         * the event an RCS create-calendar-event action adds. Save the event to the
         * recipient's calendar; required for calendar.
         */
        event?: Button.Event;

        /**
         * Aliases: Flow ID. Group: Buttons and suggested replies. Usage: Map it to the
         * flow_id of a WhatsApp FLOW button: the id WhatsApp Manager shows for a Flow
         * published on the WhatsApp account that sends the template. Open the Flow;
         * required for flow. Only WhatsApp shows a flow button; drop it on every other
         * channel.
         */
        flowId?: string;

        location?: Button.Location;

        /**
         * Aliases: Webview (webview). Group: Buttons and suggested replies. Usage: Map it
         * to the RCS browser or webview choice, or a Telegram Mini App for webview. Open
         * the page in a browser or inside the chat; where a channel opens a browser only,
         * a good candidate to remove.
         */
        open?: 'browser' | 'webview';

        /**
         * Aliases: Postback data, Callback data. Group: Buttons and suggested replies.
         * Usage: Send it back when a reply button is tapped (RCS up to 2,048 characters;
         * Telegram 1–64 bytes). Tell the replies apart; where a channel sends back the
         * label only, a good candidate to remove.
         */
        payload?: string;

        /**
         * Aliases: Number. Group: Buttons and suggested replies. Usage: Map it to the
         * number a call button dials (WhatsApp 20 characters). Start a phone call;
         * required for call.
         */
        phone?: string;

        /**
         * Aliases: Webview mode. Group: Buttons and suggested replies. Usage: Map it to
         * the RCS webview mode. Size the in-chat page; drop it on every other channel.
         */
        size?: 'full' | 'half' | 'tall';

        /**
         * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
         * address a url button opens (WhatsApp up to 2,000 characters with 1 variable at
         * the end; Viber 1,000). Open the page; required for url.
         */
        url?: unknown;
      }

      export namespace Button {
        /**
         * Aliases: Calendar event. Group: Buttons and suggested replies. Usage: Map it to
         * the event an RCS create-calendar-event action adds. Save the event to the
         * recipient's calendar; required for calendar.
         */
        export interface Event {
          /**
           * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
           * event's end time. Place the event in the calendar; never remove it.
           */
          end: string;

          /**
           * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
           * event's start time. Place the event in the calendar; never remove it.
           */
          start: string;

          /**
           * Aliases: Event title. Group: Buttons and suggested replies. Usage: Map it to the
           * event title (RCS up to 100 characters). Name the event; never remove it.
           */
          title: string;

          /**
           * Aliases: Event description. Group: Buttons and suggested replies. Usage: Map it
           * to the event description (RCS up to 500 characters). Describe the event; a good
           * candidate to remove when space is short.
           */
          body?: string;
        }

        export interface Location {
          /**
           * Aliases: none. Group: Location and contact. Usage: Map it to the location's
           * latitude. Place the pin; never remove it. May be a variable ({{name}}) filled
           * with a number per send.
           */
          latitude: number | string;

          /**
           * Aliases: none. Group: Location and contact. Usage: Map it to the location's
           * longitude. Place the pin; never remove it. May be a variable ({{name}}) filled
           * with a number per send.
           */
          longitude: number | string;

          /**
           * Aliases: Venue address. Group: Location and contact. Usage: Map it to the
           * place's address (a Telegram venue's address). Describe where the place is; drop
           * it where a channel shows the pin only.
           */
          address?: string;

          /**
           * Aliases: Place name, Venue title. Group: Location and contact. Usage: Map it to
           * the place's name (a Telegram venue's title). Name the place; drop it where a
           * channel shows the pin only.
           */
          name?: string;
        }
      }

      export interface Card {
        /**
         * Aliases: Card body. Group: Rich card. Usage: Map it to the card text (RCS
         * description 2,000; WhatsApp card body 160; Viber content 1,000, 200
         * recommended). Describe the card; shorten it to the channel's limit.
         */
        body?: string;

        /**
         * Aliases: Card buttons, Card suggestions. Group: Rich card. Usage: Map each item
         * to a card button (RCS up to 4, WhatsApp carousel up to 2). Let the recipient act
         * on this card; past the limit, drop the last items.
         */
        buttons?: Array<Card.Button>;

        /**
         * Aliases: Card layout. Group: Rich card. Usage: Map it to the RCS standalone
         * card's orientation and media height. Arrange the card; drop it on every other
         * channel.
         */
        layout?: Card.Layout;

        media?: Card.Media;

        /**
         * Aliases: Title, Card title. Group: Rich card. Usage: Map it to the card title
         * (RCS 200 characters; Viber 38). Name the card; a good candidate to fold into the
         * card text where a channel has no card title (WhatsApp).
         */
        title?: string;
      }

      export namespace Card {
        export interface Button {
          /**
           * Aliases: Button label. Group: Buttons and suggested replies. Usage: Map it to
           * the button's text. Name the action; never remove it, and shorten it to the
           * channel's limit (25 on WhatsApp and RCS, 30 on Viber).
           */
          label: string;

          /**
           * Aliases: Quick reply, Suggested reply, Callback (reply); URL button, Open URL,
           * Mini App, Web app (url); Phone number, Dial (call); Copy code, Copy-text, Coupon
           * code (copyCode); Share location, Request location (shareLocation); View location
           * (viewLocation); Create calendar event (calendar); WhatsApp Flow (flow). Group:
           * Buttons and suggested replies. Usage: Read it to pick the channel's button kind.
           * Do the right thing on tap; drop the button where a channel lacks the kind.
           */
          type:
            | 'reply'
            | 'url'
            | 'call'
            | 'copyCode'
            | 'shareLocation'
            | 'viewLocation'
            | 'calendar'
            | 'flow';

          /**
           * Aliases: Code. Group: Buttons and suggested replies. Usage: Map it to the code a
           * copyCode button copies (WhatsApp up to 20 characters). Put the code on the
           * clipboard; required for copyCode.
           */
          code?: string;

          /**
           * Aliases: Calendar event. Group: Buttons and suggested replies. Usage: Map it to
           * the event an RCS create-calendar-event action adds. Save the event to the
           * recipient's calendar; required for calendar.
           */
          event?: Button.Event;

          /**
           * Aliases: Flow ID. Group: Buttons and suggested replies. Usage: Map it to the
           * flow_id of a WhatsApp FLOW button: the id WhatsApp Manager shows for a Flow
           * published on the WhatsApp account that sends the template. Open the Flow;
           * required for flow. Only WhatsApp shows a flow button; drop it on every other
           * channel.
           */
          flowId?: string;

          location?: Button.Location;

          /**
           * Aliases: Webview (webview). Group: Buttons and suggested replies. Usage: Map it
           * to the RCS browser or webview choice, or a Telegram Mini App for webview. Open
           * the page in a browser or inside the chat; where a channel opens a browser only,
           * a good candidate to remove.
           */
          open?: 'browser' | 'webview';

          /**
           * Aliases: Postback data, Callback data. Group: Buttons and suggested replies.
           * Usage: Send it back when a reply button is tapped (RCS up to 2,048 characters;
           * Telegram 1–64 bytes). Tell the replies apart; where a channel sends back the
           * label only, a good candidate to remove.
           */
          payload?: string;

          /**
           * Aliases: Number. Group: Buttons and suggested replies. Usage: Map it to the
           * number a call button dials (WhatsApp 20 characters). Start a phone call;
           * required for call.
           */
          phone?: string;

          /**
           * Aliases: Webview mode. Group: Buttons and suggested replies. Usage: Map it to
           * the RCS webview mode. Size the in-chat page; drop it on every other channel.
           */
          size?: 'full' | 'half' | 'tall';

          /**
           * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
           * address a url button opens (WhatsApp up to 2,000 characters with 1 variable at
           * the end; Viber 1,000). Open the page; required for url.
           */
          url?: unknown;
        }

        export namespace Button {
          /**
           * Aliases: Calendar event. Group: Buttons and suggested replies. Usage: Map it to
           * the event an RCS create-calendar-event action adds. Save the event to the
           * recipient's calendar; required for calendar.
           */
          export interface Event {
            /**
             * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
             * event's end time. Place the event in the calendar; never remove it.
             */
            end: string;

            /**
             * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
             * event's start time. Place the event in the calendar; never remove it.
             */
            start: string;

            /**
             * Aliases: Event title. Group: Buttons and suggested replies. Usage: Map it to the
             * event title (RCS up to 100 characters). Name the event; never remove it.
             */
            title: string;

            /**
             * Aliases: Event description. Group: Buttons and suggested replies. Usage: Map it
             * to the event description (RCS up to 500 characters). Describe the event; a good
             * candidate to remove when space is short.
             */
            body?: string;
          }

          export interface Location {
            /**
             * Aliases: none. Group: Location and contact. Usage: Map it to the location's
             * latitude. Place the pin; never remove it. May be a variable ({{name}}) filled
             * with a number per send.
             */
            latitude: number | string;

            /**
             * Aliases: none. Group: Location and contact. Usage: Map it to the location's
             * longitude. Place the pin; never remove it. May be a variable ({{name}}) filled
             * with a number per send.
             */
            longitude: number | string;

            /**
             * Aliases: Venue address. Group: Location and contact. Usage: Map it to the
             * place's address (a Telegram venue's address). Describe where the place is; drop
             * it where a channel shows the pin only.
             */
            address?: string;

            /**
             * Aliases: Place name, Venue title. Group: Location and contact. Usage: Map it to
             * the place's name (a Telegram venue's title). Name the place; drop it where a
             * channel shows the pin only.
             */
            name?: string;
          }
        }

        /**
         * Aliases: Card layout. Group: Rich card. Usage: Map it to the RCS standalone
         * card's orientation and media height. Arrange the card; drop it on every other
         * channel.
         */
        export interface Layout {
          /**
           * Aliases: Media height. Group: Rich card. Usage: Map it to the RCS media height
           * (short 112, medium 168, tall 264 DP). Size the card's media; drop it elsewhere.
           */
          mediaHeight?: 'short' | 'medium' | 'tall';

          /**
           * Aliases: Card orientation. Group: Rich card. Usage: Map it to the RCS card
           * orientation. Put the media above or beside the text; drop it elsewhere.
           */
          orientation?: 'vertical' | 'horizontal';
        }

        export interface Media {
          /**
           * Aliases: Picture, Photos (image); File (document); GIF (animation); Voice note
           * (voice). Group: Media attachments. Usage: Read it to pick the channel's media
           * kind. Show the file the right way; where a channel lacks the kind, fall back
           * (voice and videoNote to audio and video, livePhoto to image, animation to video)
           * or drop the item.
           */
          type:
            | 'image'
            | 'video'
            | 'audio'
            | 'document'
            | 'animation'
            | 'sticker'
            | 'voice'
            | 'videoNote'
            | 'livePhoto';

          /**
           * Aliases: Media URL. Group: Media attachments. Usage: Read it to fetch or upload
           * the file for the channel. Point to the file; never remove it. May be a variable
           * alone ({{name}}) or contain variables, filled per send, so an approved template
           * can send a different file each time.
           */
          url: unknown | string;

          /**
           * Aliases: Thumbnail. Group: Media attachments. Usage: Map it to the RCS thumbnail
           * or the Viber video thumbnail. Show a preview while the file loads; drop it where
           * a channel makes its own.
           */
          thumbnail?: string;
        }
      }

      /**
       * Aliases: Carousel, Media card carousel, Rich media, Slideshow. Group: Carousel.
       * Usage: Map it to the WhatsApp media card carousel, the RCS carousel, the Viber
       * carousel or a Telegram media group or slideshow. Show several cards to swipe
       * through; where a channel has no carousel, a good candidate to cut to its first
       * card or to turn into a list.
       */
      export interface Carousel {
        /**
         * Aliases: Cards. Group: Carousel. Usage: Map each item to one carousel card, in
         * order. Show one swipeable card per item; past a channel's count (Viber 2–5),
         * drop the last cards.
         */
        cards: Array<Carousel.Card>;

        /**
         * Aliases: Card width. Group: Carousel. Usage: Map it to the RCS carousel card
         * width (small 180 DP, medium 296 DP). Size the cards; drop it on every other
         * channel.
         */
        width?: 'small' | 'medium';
      }

      export namespace Carousel {
        export interface Card {
          /**
           * Aliases: Card body. Group: Rich card. Usage: Map it to the card text (RCS
           * description 2,000; WhatsApp card body 160; Viber content 1,000, 200
           * recommended). Describe the card; shorten it to the channel's limit.
           */
          body?: string;

          /**
           * Aliases: Card buttons, Card suggestions. Group: Rich card. Usage: Map each item
           * to a card button (RCS up to 4, WhatsApp carousel up to 2). Let the recipient act
           * on this card; past the limit, drop the last items.
           */
          buttons?: Array<Card.Button>;

          media?: Card.Media;

          /**
           * Aliases: Title, Card title. Group: Rich card. Usage: Map it to the card title
           * (RCS 200 characters; Viber 38). Name the card; a good candidate to fold into the
           * card text where a channel has no card title (WhatsApp).
           */
          title?: string;
        }

        export namespace Card {
          export interface Button {
            /**
             * Aliases: Button label. Group: Buttons and suggested replies. Usage: Map it to
             * the button's text. Name the action; never remove it, and shorten it to the
             * channel's limit (25 on WhatsApp and RCS, 30 on Viber).
             */
            label: string;

            /**
             * Aliases: Quick reply, Suggested reply, Callback (reply); URL button, Open URL,
             * Mini App, Web app (url); Phone number, Dial (call); Copy code, Copy-text, Coupon
             * code (copyCode); Share location, Request location (shareLocation); View location
             * (viewLocation); Create calendar event (calendar); WhatsApp Flow (flow). Group:
             * Buttons and suggested replies. Usage: Read it to pick the channel's button kind.
             * Do the right thing on tap; drop the button where a channel lacks the kind.
             */
            type:
              | 'reply'
              | 'url'
              | 'call'
              | 'copyCode'
              | 'shareLocation'
              | 'viewLocation'
              | 'calendar'
              | 'flow';

            /**
             * Aliases: Code. Group: Buttons and suggested replies. Usage: Map it to the code a
             * copyCode button copies (WhatsApp up to 20 characters). Put the code on the
             * clipboard; required for copyCode.
             */
            code?: string;

            /**
             * Aliases: Calendar event. Group: Buttons and suggested replies. Usage: Map it to
             * the event an RCS create-calendar-event action adds. Save the event to the
             * recipient's calendar; required for calendar.
             */
            event?: Button.Event;

            /**
             * Aliases: Flow ID. Group: Buttons and suggested replies. Usage: Map it to the
             * flow_id of a WhatsApp FLOW button: the id WhatsApp Manager shows for a Flow
             * published on the WhatsApp account that sends the template. Open the Flow;
             * required for flow. Only WhatsApp shows a flow button; drop it on every other
             * channel.
             */
            flowId?: string;

            location?: Button.Location;

            /**
             * Aliases: Webview (webview). Group: Buttons and suggested replies. Usage: Map it
             * to the RCS browser or webview choice, or a Telegram Mini App for webview. Open
             * the page in a browser or inside the chat; where a channel opens a browser only,
             * a good candidate to remove.
             */
            open?: 'browser' | 'webview';

            /**
             * Aliases: Postback data, Callback data. Group: Buttons and suggested replies.
             * Usage: Send it back when a reply button is tapped (RCS up to 2,048 characters;
             * Telegram 1–64 bytes). Tell the replies apart; where a channel sends back the
             * label only, a good candidate to remove.
             */
            payload?: string;

            /**
             * Aliases: Number. Group: Buttons and suggested replies. Usage: Map it to the
             * number a call button dials (WhatsApp 20 characters). Start a phone call;
             * required for call.
             */
            phone?: string;

            /**
             * Aliases: Webview mode. Group: Buttons and suggested replies. Usage: Map it to
             * the RCS webview mode. Size the in-chat page; drop it on every other channel.
             */
            size?: 'full' | 'half' | 'tall';

            /**
             * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
             * address a url button opens (WhatsApp up to 2,000 characters with 1 variable at
             * the end; Viber 1,000). Open the page; required for url.
             */
            url?: unknown;
          }

          export namespace Button {
            /**
             * Aliases: Calendar event. Group: Buttons and suggested replies. Usage: Map it to
             * the event an RCS create-calendar-event action adds. Save the event to the
             * recipient's calendar; required for calendar.
             */
            export interface Event {
              /**
               * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
               * event's end time. Place the event in the calendar; never remove it.
               */
              end: string;

              /**
               * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
               * event's start time. Place the event in the calendar; never remove it.
               */
              start: string;

              /**
               * Aliases: Event title. Group: Buttons and suggested replies. Usage: Map it to the
               * event title (RCS up to 100 characters). Name the event; never remove it.
               */
              title: string;

              /**
               * Aliases: Event description. Group: Buttons and suggested replies. Usage: Map it
               * to the event description (RCS up to 500 characters). Describe the event; a good
               * candidate to remove when space is short.
               */
              body?: string;
            }

            export interface Location {
              /**
               * Aliases: none. Group: Location and contact. Usage: Map it to the location's
               * latitude. Place the pin; never remove it. May be a variable ({{name}}) filled
               * with a number per send.
               */
              latitude: number | string;

              /**
               * Aliases: none. Group: Location and contact. Usage: Map it to the location's
               * longitude. Place the pin; never remove it. May be a variable ({{name}}) filled
               * with a number per send.
               */
              longitude: number | string;

              /**
               * Aliases: Venue address. Group: Location and contact. Usage: Map it to the
               * place's address (a Telegram venue's address). Describe where the place is; drop
               * it where a channel shows the pin only.
               */
              address?: string;

              /**
               * Aliases: Place name, Venue title. Group: Location and contact. Usage: Map it to
               * the place's name (a Telegram venue's title). Name the place; drop it where a
               * channel shows the pin only.
               */
              name?: string;
            }
          }

          export interface Media {
            /**
             * Aliases: Picture, Photos (image); File (document); GIF (animation); Voice note
             * (voice). Group: Media attachments. Usage: Read it to pick the channel's media
             * kind. Show the file the right way; where a channel lacks the kind, fall back
             * (voice and videoNote to audio and video, livePhoto to image, animation to video)
             * or drop the item.
             */
            type:
              | 'image'
              | 'video'
              | 'audio'
              | 'document'
              | 'animation'
              | 'sticker'
              | 'voice'
              | 'videoNote'
              | 'livePhoto';

            /**
             * Aliases: Media URL. Group: Media attachments. Usage: Read it to fetch or upload
             * the file for the channel. Point to the file; never remove it. May be a variable
             * alone ({{name}}) or contain variables, filled per send, so an approved template
             * can send a different file each time.
             */
            url: unknown | string;

            /**
             * Aliases: Thumbnail. Group: Media attachments. Usage: Map it to the RCS thumbnail
             * or the Viber video thumbnail. Show a preview while the file loads; drop it where
             * a channel makes its own.
             */
            thumbnail?: string;
          }
        }
      }

      export interface Contact {
        /**
         * Aliases: none. Group: Location and contact. Usage: Map it to the contact card's
         * name. Name the contact; never remove it.
         */
        name: string;

        /**
         * Aliases: none. Group: Location and contact. Usage: Map it to the contact card's
         * phone number. Let the recipient save or call the number; keep it where the
         * channel's card takes one.
         */
        phone?: string;
      }

      /**
       * Aliases: Link preview, Rich link, URL message. Group: Other message types.
       * Usage: Map it to an RCS link preview, an Apple rich link or a Viber URL message.
       * Show a web page as a tappable preview; elsewhere a good candidate to simplify
       * into the URL in the body.
       */
      export interface Link {
        /**
         * Aliases: none. Group: Other message types. Usage: Map it to the previewed page's
         * address. Open the page; never remove it.
         */
        url: string;
      }

      /**
       * Aliases: List message, List picker. Group: Lists and pickers. Usage: Map it to
       * the Viber list message or the Apple list picker; the body is the list's prompt.
       * Let the recipient pick from a menu; elsewhere a good candidate to simplify into
       * reply buttons or numbered lines in the body.
       */
      export interface List {
        /**
         * Aliases: Sections. Group: Lists and pickers. Usage: Map each item to an Apple
         * list picker section; Viber takes one section. Group the options; merge them into
         * one section where a channel has no sections.
         */
        sections: Array<List.Section>;
      }

      export namespace List {
        export interface Section {
          /**
           * Aliases: Selectable replies, Items. Group: Lists and pickers. Usage: Map each
           * item to one list option. Show the options to pick from; past a channel's count
           * (Viber 2–5), drop the last items.
           */
          items: Array<Section.Item>;

          /**
           * Aliases: Multi-select. Group: Lists and pickers. Usage: Map it to the Apple
           * per-section multi-select flag. Let the recipient pick more than one option;
           * where a channel allows one pick only, a good candidate to remove.
           */
          multiple?: boolean;

          /**
           * Aliases: Section title. Group: Lists and pickers. Usage: Map it to the Apple
           * list picker section title. Name a group of options; drop it where a channel has
           * no sections.
           */
          title?: string;
        }

        export namespace Section {
          export interface Item {
            /**
             * Aliases: none. Group: Lists and pickers. Usage: Send it back as the answer when
             * the option is picked. Keep it on every channel that has lists.
             */
            id: string;

            /**
             * Aliases: Item title. Group: Lists and pickers. Usage: Map it to the option's
             * text. Name the option; never remove it.
             */
            title: string;

            /**
             * Aliases: Item image. Group: Lists and pickers. Usage: Map it to the Apple list
             * picker item image (60×60 pt, 180 px @3x). Show a picture beside the option; drop
             * it on Viber.
             */
            image?: string;

            /**
             * Aliases: Item subtitle. Group: Lists and pickers. Usage: Map it to the WhatsApp
             * list row description (72 characters) or the Apple list picker item subtitle. Add
             * a second line to the option; drop it on Viber.
             */
            subtitle?: string;
          }
        }
      }

      export interface Location {
        /**
         * Aliases: none. Group: Location and contact. Usage: Map it to the location's
         * latitude. Place the pin; never remove it. May be a variable ({{name}}) filled
         * with a number per send.
         */
        latitude: number | string;

        /**
         * Aliases: none. Group: Location and contact. Usage: Map it to the location's
         * longitude. Place the pin; never remove it. May be a variable ({{name}}) filled
         * with a number per send.
         */
        longitude: number | string;

        /**
         * Aliases: Venue address. Group: Location and contact. Usage: Map it to the
         * place's address (a Telegram venue's address). Describe where the place is; drop
         * it where a channel shows the pin only.
         */
        address?: string;

        /**
         * Aliases: Place name, Venue title. Group: Location and contact. Usage: Map it to
         * the place's name (a Telegram venue's title). Name the place; drop it where a
         * channel shows the pin only.
         */
        name?: string;
      }

      export interface Media {
        /**
         * Aliases: Picture, Photos (image); File (document); GIF (animation); Voice note
         * (voice). Group: Media attachments. Usage: Read it to pick the channel's media
         * kind. Show the file the right way; where a channel lacks the kind, fall back
         * (voice and videoNote to audio and video, livePhoto to image, animation to video)
         * or drop the item.
         */
        type:
          | 'image'
          | 'video'
          | 'audio'
          | 'document'
          | 'animation'
          | 'sticker'
          | 'voice'
          | 'videoNote'
          | 'livePhoto';

        /**
         * Aliases: Media URL. Group: Media attachments. Usage: Read it to fetch or upload
         * the file for the channel. Point to the file; never remove it. May be a variable
         * alone ({{name}}) or contain variables, filled per send, so an approved template
         * can send a different file each time.
         */
        url: unknown | string;

        /**
         * Aliases: Thumbnail. Group: Media attachments. Usage: Map it to the RCS thumbnail
         * or the Viber video thumbnail. Show a preview while the file loads; drop it where
         * a channel makes its own.
         */
        thumbnail?: string;
      }

      /**
       * Aliases: Limited-time offer. Group: Commerce and offers. Usage: Map it to the
       * WhatsApp limited-time offer's expiry date and countdown timer; elsewhere write
       * the expiry as a date in the body. Show how long an offer lasts; elsewhere a good
       * candidate to simplify into a date in the body.
       */
      export interface Offer {
        /**
         * Aliases: Countdown timer. Group: Commerce and offers. Usage: Map it to the
         * offer's countdown timer (WhatsApp's has_expiration). Show the time left; false
         * shows no expiry, and an offer without a countdown may leave out expiry.
         */
        countdown?: boolean;

        /**
         * Aliases: Expiry date. Group: Commerce and offers. Usage: Map it to the offer's
         * expiry date. Say when the offer ends. May be a variable ({{name}}) filled with
         * an ISO 8601 date-time per send. Required unless countdown is false.
         */
        expiry?: unknown | string;
      }

      /**
       * Aliases: Message template, Templates. Group: Approved templates and free-form
       * messages. Usage: Map it to the channel's template object where one exists
       * (WhatsApp; Viber in Russia, Ukraine and Belarus) to submit for approval;
       * free-form channels read only its variables. Leave it out for a free-form
       * message.
       */
      export interface Template {
        /**
         * Aliases: Template category. Group: Approved templates and free-form messages.
         * Usage: Map it to the template category for review, and check category-only
         * features against it (a carousel is marketing only; a location header is utility
         * and marketing only). Drop it on free-form channels.
         */
        category?: 'marketing' | 'utility' | 'authentication';

        /**
         * Aliases: Template name. Group: Approved templates and free-form messages. Usage:
         * Map it to the template name when submitting for approval. Not used on free-form
         * channels; drop it there.
         */
        name?: string;

        /**
         * Aliases: Variables. Group: Approved templates and free-form messages. Usage:
         * Read it to find each {{name}} in the text and its example value; send the
         * examples for template review and fill the real values at send time. Keep it on
         * every channel that sends personalized text.
         */
        variables?: { [key: string]: Template.Variables };
      }

      export namespace Template {
        export interface Variables {
          /**
           * Aliases: Sample value. Group: Approved templates and free-form messages. Usage:
           * Send it as the variable's sample for template review, and show it in previews.
           * Not needed on free-form channels.
           */
          example: string;

          /**
           * Aliases: Fallback value, Saved value. Group: Approved templates and free-form
           * messages. Usage: Fill the variable with it when a send gives no value, so the
           * variable is optional; a send that gives one overrides it. Leave it out to make
           * every send give a value.
           */
          default?: string;

          /**
           * Aliases: Format, Validation, Regex. Group: Approved templates and free-form
           * messages. Usage: Refuse a send whose value for the variable does not match this
           * regular expression, which is not anchored: write ^ and $ to match the whole
           * value. The example and the default must match it. Only for a variable standing
           * for text; a file's address, a coordinate or a date-time has its own format.
           */
          pattern?: string;
        }
      }
    }
  }
}

export interface TemplateCreateParams {
  /**
   * Body param: Create this template automatically on every sender profile of the
   * organization, now and in future (default: false). Accepted only from an
   * organization that has been enabled for it, and only at creation — it cannot be
   * changed afterwards.
   */
  auto_create_for_sp?: boolean;

  /**
   * Body param: Template category: MARKETING, UTILITY, AUTHENTICATION (optional,
   * auto-detected if not provided) When nonblank, use MARKETING, UTILITY or
   * AUTHENTICATION.
   */
  category?: string | null;

  /**
   * Body param: STL documents of channels that send content of their own instead of
   * definition, by channel name (for example sms). Only with an STL definition; a
   * null value gives that channel nothing of its own.
   */
  channel_definitions?: { [key: string]: unknown } | null;

  /**
   * Body param: Reserved after trimming, ignoring case: from-org-template,
   * from-inherited-template, from-agent and from-mcp.
   */
  creation_source?: string | null;

  /**
   * Body param: A legacy definition, or an STL document (an object with
   * `stlVersion`, see stl.schema.json). Legacy definitions are deprecated and stop
   * being accepted on 1 March 2027; write templates as STL (an object with
   * `stlVersion`).
   */
  definition?: TemplateDefinition | TemplateCreateParams.StlMessage;

  /**
   * Body param: Template language code (e.g., en_US) (optional, auto-detected if not
   * provided)
   */
  language?: string | null;

  /**
   * Body param: Template display name (optional). When omitted or blank, a name is
   * generated from the template's content. It can be changed afterwards with PUT
   * /v3/templates/{id}. Up to 255 characters after trimming.
   */
  name?: string | null;

  /**
   * Body param: Set to true to simulate this change. Validation can read live data.
   * Rate limits and replay handling still apply.
   */
  sandbox?: boolean;

  /**
   * Body param: Whether to submit the template for review after creation (default:
   * false)
   */
  submit_for_review?: boolean;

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

export namespace TemplateCreateParams {
  /**
   * One message written in STL. Shared properties work on every channel that has the
   * feature; x\_<channel> blocks hold features only one channel has. Channel limits
   * live in the descriptions, not in the shared properties, because they differ per
   * channel. Extension blocks do encode their channel's limits.
   */
  export interface StlMessage {
    /**
     * Aliases: Body, SMS body, Text, Caption, Content, Description, Prompt, Paragraph.
     * Group: Text and length limits. Usage: Map it to the channel's main text field
     * (body, text, caption, card description or list prompt). Show the main message
     * text; every channel supports it, so never remove it.
     */
    body: string;

    /**
     * Aliases: none. Group: none (document). Usage: Read it first to choose the
     * parsing rules for the rest of the message. Never remove it.
     */
    stlVersion: '1.0';

    /**
     * Aliases: Authentication template. Group: Payments and authentication. Usage: Map
     * it to the WhatsApp authentication template or an RCS one-time code read by the
     * SMS Retriever API. Give the recipient a one-time code; where a channel has no
     * code feature, a good candidate to fall back to a code in the body.
     */
    auth?: StlMessage.Auth;

    /**
     * Aliases: Buttons, Suggestions, Suggested actions, Keyboards, CTA. Group: Buttons
     * and suggested replies. Usage: Map each item to the channel's buttons,
     * suggestions, keyboard or quick replies. Let the recipient reply or act in one
     * tap; past a channel's limit, drop the last items first. Where a channel lacks a
     * type, put its link, number or code in the body, or drop it.
     */
    buttons?: Array<StlMessage.Button>;

    card?: StlMessage.Card;

    /**
     * Aliases: Carousel, Media card carousel, Rich media, Slideshow. Group: Carousel.
     * Usage: Map it to the WhatsApp media card carousel, the RCS carousel, the Viber
     * carousel or a Telegram media group or slideshow. Show several cards to swipe
     * through; where a channel has no carousel, a good candidate to cut to its first
     * card or to turn into a list.
     */
    carousel?: StlMessage.Carousel;

    contact?: StlMessage.Contact;

    /**
     * Aliases: Footer. Group: Footer. Usage: Map it to the WhatsApp footer. Show a
     * short static note under the body; a good candidate for removal, or for folding
     * into the body, elsewhere.
     */
    footer?: string;

    /**
     * Aliases: Formatting; Markdown (markdown). Group: Text formatting. Usage: Read it
     * to turn STL marks in the text into the channel's markup. Where a channel has no
     * formatting, strip the marks and keep the words; a good candidate to simplify to
     * plain.
     */
    format?: 'plain' | 'markdown';

    /**
     * Aliases: Header, Bubble title. Group: Header. Usage: Map it to the WhatsApp text
     * header, the RCS card title, or the Apple bubble title (on a text message, its
     * bold subject). Show a short title above the body; a good candidate to fold into
     * the first line of the body where a channel has no header.
     */
    header?: string;

    /**
     * Aliases: Link preview, Rich link, URL message. Group: Other message types.
     * Usage: Map it to an RCS link preview, an Apple rich link or a Viber URL message.
     * Show a web page as a tappable preview; elsewhere a good candidate to simplify
     * into the URL in the body.
     */
    link?: StlMessage.Link;

    /**
     * Aliases: List message, List picker. Group: Lists and pickers. Usage: Map it to
     * the Viber list message or the Apple list picker; the body is the list's prompt.
     * Let the recipient pick from a menu; elsewhere a good candidate to simplify into
     * reply buttons or numbered lines in the body.
     */
    list?: StlMessage.List;

    location?: StlMessage.Location;

    /**
     * Aliases: Media, Attachments, Header media, Media group. Group: Media
     * attachments. Usage: Map each item to the channel's media field (header media,
     * attachment, picture, file, or a Telegram media group). Show files with the
     * message; where a channel takes fewer items, send the rest as messages of their
     * own or drop them.
     */
    media?: Array<StlMessage.Media>;

    /**
     * Aliases: Limited-time offer. Group: Commerce and offers. Usage: Map it to the
     * WhatsApp limited-time offer's expiry date and countdown timer; elsewhere write
     * the expiry as a date in the body. Show how long an offer lasts; elsewhere a good
     * candidate to simplify into a date in the body.
     */
    offer?: StlMessage.Offer;

    /**
     * Aliases: Subject, MMS subject. Group: Header. Usage: Map it to the MMS subject
     * line. Show a short line above the message where the channel has a subject;
     * channels without one ignore it, so never fold it into the body.
     */
    subject?: string;

    /**
     * Aliases: Message template, Templates. Group: Approved templates and free-form
     * messages. Usage: Map it to the channel's template object where one exists
     * (WhatsApp; Viber in Russia, Ukraine and Belarus) to submit for approval;
     * free-form channels read only its variables. Leave it out for a free-form
     * message.
     */
    template?: StlMessage.Template;
  }

  export namespace StlMessage {
    /**
     * Aliases: Authentication template. Group: Payments and authentication. Usage: Map
     * it to the WhatsApp authentication template or an RCS one-time code read by the
     * SMS Retriever API. Give the recipient a one-time code; where a channel has no
     * code feature, a good candidate to fall back to a code in the body.
     */
    export interface Auth {
      /**
       * Aliases: OTP code. Group: Payments and authentication. Usage: Map it to the
       * one-time code (on WhatsApp, the only variable). Give the recipient the code;
       * never remove it.
       */
      code: string;

      /**
       * Aliases: OTP (otp). Group: Payments and authentication. Usage: Read it to choose
       * the kind of authentication; STL 1.0 has one-time codes only. Never remove it.
       */
      method: 'otp';

      /**
       * Aliases: Supported apps, Autofill apps. Group: Payments and authentication.
       * Usage: Map it to WhatsApp's supported apps for a one-tap button. Needed for
       * one-tap; other channels ignore it today.
       */
      apps?: Array<Auth.App>;

      /**
       * Aliases: OTP button; Copy code (copyCode); One-tap (oneTap). Group: Payments and
       * authentication. Usage: Map it to the WhatsApp authentication button type. Let
       * the recipient copy or autofill the code in one tap; drop it on channels without
       * code buttons.
       */
      delivery?: 'copyCode' | 'oneTap';

      /**
       * Aliases: Code expiration, Expiry note. Group: Payments and authentication.
       * Usage: Map it to the expiry footer WhatsApp adds ("This code expires in 10
       * minutes."). Say how long the code lasts; other channels ignore it, since their
       * text is the body.
       */
      expiryMinutes?: number;

      /**
       * Aliases: Button label. Group: Payments and authentication. Usage: Map it to the
       * label of the code button. Name the action; channels that set their own label
       * ignore it.
       */
      label?: string;

      /**
       * Aliases: Security recommendation. Group: Payments and authentication. Usage: Map
       * it to the security line WhatsApp adds after the code ("For your security, do not
       * share this code."). Warn the recipient not to share the code; other channels
       * ignore it, since their text is the body.
       */
      securityNote?: boolean;
    }

    export namespace Auth {
      export interface App {
        /**
         * Aliases: Package name. Group: Payments and authentication. Usage: Map it to the
         * Android package name of the app that fills in the code. Name the app; never
         * remove it.
         */
        packageName: string;

        /**
         * Aliases: App signature hash. Group: Payments and authentication. Usage: Map it
         * to the app's 11-character signing-key hash, the one Android's SMS Retriever
         * uses. Prove the app is the one named; never remove it.
         */
        signatureHash: string;
      }
    }

    export interface Button {
      /**
       * Aliases: Button label. Group: Buttons and suggested replies. Usage: Map it to
       * the button's text. Name the action; never remove it, and shorten it to the
       * channel's limit (25 on WhatsApp and RCS, 30 on Viber).
       */
      label: string;

      /**
       * Aliases: Quick reply, Suggested reply, Callback (reply); URL button, Open URL,
       * Mini App, Web app (url); Phone number, Dial (call); Copy code, Copy-text, Coupon
       * code (copyCode); Share location, Request location (shareLocation); View location
       * (viewLocation); Create calendar event (calendar); WhatsApp Flow (flow). Group:
       * Buttons and suggested replies. Usage: Read it to pick the channel's button kind.
       * Do the right thing on tap; drop the button where a channel lacks the kind.
       */
      type: 'reply' | 'url' | 'call' | 'copyCode' | 'shareLocation' | 'viewLocation' | 'calendar' | 'flow';

      /**
       * Aliases: Code. Group: Buttons and suggested replies. Usage: Map it to the code a
       * copyCode button copies (WhatsApp up to 20 characters). Put the code on the
       * clipboard; required for copyCode.
       */
      code?: string;

      /**
       * Aliases: Calendar event. Group: Buttons and suggested replies. Usage: Map it to
       * the event an RCS create-calendar-event action adds. Save the event to the
       * recipient's calendar; required for calendar.
       */
      event?: Button.Event;

      /**
       * Aliases: Flow ID. Group: Buttons and suggested replies. Usage: Map it to the
       * flow_id of a WhatsApp FLOW button: the id WhatsApp Manager shows for a Flow
       * published on the WhatsApp account that sends the template. Open the Flow;
       * required for flow. Only WhatsApp shows a flow button; drop it on every other
       * channel.
       */
      flowId?: string;

      location?: Button.Location;

      /**
       * Aliases: Webview (webview). Group: Buttons and suggested replies. Usage: Map it
       * to the RCS browser or webview choice, or a Telegram Mini App for webview. Open
       * the page in a browser or inside the chat; where a channel opens a browser only,
       * a good candidate to remove.
       */
      open?: 'browser' | 'webview';

      /**
       * Aliases: Postback data, Callback data. Group: Buttons and suggested replies.
       * Usage: Send it back when a reply button is tapped (RCS up to 2,048 characters;
       * Telegram 1–64 bytes). Tell the replies apart; where a channel sends back the
       * label only, a good candidate to remove.
       */
      payload?: string;

      /**
       * Aliases: Number. Group: Buttons and suggested replies. Usage: Map it to the
       * number a call button dials (WhatsApp 20 characters). Start a phone call;
       * required for call.
       */
      phone?: string;

      /**
       * Aliases: Webview mode. Group: Buttons and suggested replies. Usage: Map it to
       * the RCS webview mode. Size the in-chat page; drop it on every other channel.
       */
      size?: 'full' | 'half' | 'tall';

      /**
       * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
       * address a url button opens (WhatsApp up to 2,000 characters with 1 variable at
       * the end; Viber 1,000). Open the page; required for url.
       */
      url?: unknown;
    }

    export namespace Button {
      /**
       * Aliases: Calendar event. Group: Buttons and suggested replies. Usage: Map it to
       * the event an RCS create-calendar-event action adds. Save the event to the
       * recipient's calendar; required for calendar.
       */
      export interface Event {
        /**
         * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
         * event's end time. Place the event in the calendar; never remove it.
         */
        end: string;

        /**
         * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
         * event's start time. Place the event in the calendar; never remove it.
         */
        start: string;

        /**
         * Aliases: Event title. Group: Buttons and suggested replies. Usage: Map it to the
         * event title (RCS up to 100 characters). Name the event; never remove it.
         */
        title: string;

        /**
         * Aliases: Event description. Group: Buttons and suggested replies. Usage: Map it
         * to the event description (RCS up to 500 characters). Describe the event; a good
         * candidate to remove when space is short.
         */
        body?: string;
      }

      export interface Location {
        /**
         * Aliases: none. Group: Location and contact. Usage: Map it to the location's
         * latitude. Place the pin; never remove it. May be a variable ({{name}}) filled
         * with a number per send.
         */
        latitude: number | string;

        /**
         * Aliases: none. Group: Location and contact. Usage: Map it to the location's
         * longitude. Place the pin; never remove it. May be a variable ({{name}}) filled
         * with a number per send.
         */
        longitude: number | string;

        /**
         * Aliases: Venue address. Group: Location and contact. Usage: Map it to the
         * place's address (a Telegram venue's address). Describe where the place is; drop
         * it where a channel shows the pin only.
         */
        address?: string;

        /**
         * Aliases: Place name, Venue title. Group: Location and contact. Usage: Map it to
         * the place's name (a Telegram venue's title). Name the place; drop it where a
         * channel shows the pin only.
         */
        name?: string;
      }
    }

    export interface Card {
      /**
       * Aliases: Card body. Group: Rich card. Usage: Map it to the card text (RCS
       * description 2,000; WhatsApp card body 160; Viber content 1,000, 200
       * recommended). Describe the card; shorten it to the channel's limit.
       */
      body?: string;

      /**
       * Aliases: Card buttons, Card suggestions. Group: Rich card. Usage: Map each item
       * to a card button (RCS up to 4, WhatsApp carousel up to 2). Let the recipient act
       * on this card; past the limit, drop the last items.
       */
      buttons?: Array<Card.Button>;

      /**
       * Aliases: Card layout. Group: Rich card. Usage: Map it to the RCS standalone
       * card's orientation and media height. Arrange the card; drop it on every other
       * channel.
       */
      layout?: Card.Layout;

      media?: Card.Media;

      /**
       * Aliases: Title, Card title. Group: Rich card. Usage: Map it to the card title
       * (RCS 200 characters; Viber 38). Name the card; a good candidate to fold into the
       * card text where a channel has no card title (WhatsApp).
       */
      title?: string;
    }

    export namespace Card {
      export interface Button {
        /**
         * Aliases: Button label. Group: Buttons and suggested replies. Usage: Map it to
         * the button's text. Name the action; never remove it, and shorten it to the
         * channel's limit (25 on WhatsApp and RCS, 30 on Viber).
         */
        label: string;

        /**
         * Aliases: Quick reply, Suggested reply, Callback (reply); URL button, Open URL,
         * Mini App, Web app (url); Phone number, Dial (call); Copy code, Copy-text, Coupon
         * code (copyCode); Share location, Request location (shareLocation); View location
         * (viewLocation); Create calendar event (calendar); WhatsApp Flow (flow). Group:
         * Buttons and suggested replies. Usage: Read it to pick the channel's button kind.
         * Do the right thing on tap; drop the button where a channel lacks the kind.
         */
        type: 'reply' | 'url' | 'call' | 'copyCode' | 'shareLocation' | 'viewLocation' | 'calendar' | 'flow';

        /**
         * Aliases: Code. Group: Buttons and suggested replies. Usage: Map it to the code a
         * copyCode button copies (WhatsApp up to 20 characters). Put the code on the
         * clipboard; required for copyCode.
         */
        code?: string;

        /**
         * Aliases: Calendar event. Group: Buttons and suggested replies. Usage: Map it to
         * the event an RCS create-calendar-event action adds. Save the event to the
         * recipient's calendar; required for calendar.
         */
        event?: Button.Event;

        /**
         * Aliases: Flow ID. Group: Buttons and suggested replies. Usage: Map it to the
         * flow_id of a WhatsApp FLOW button: the id WhatsApp Manager shows for a Flow
         * published on the WhatsApp account that sends the template. Open the Flow;
         * required for flow. Only WhatsApp shows a flow button; drop it on every other
         * channel.
         */
        flowId?: string;

        location?: Button.Location;

        /**
         * Aliases: Webview (webview). Group: Buttons and suggested replies. Usage: Map it
         * to the RCS browser or webview choice, or a Telegram Mini App for webview. Open
         * the page in a browser or inside the chat; where a channel opens a browser only,
         * a good candidate to remove.
         */
        open?: 'browser' | 'webview';

        /**
         * Aliases: Postback data, Callback data. Group: Buttons and suggested replies.
         * Usage: Send it back when a reply button is tapped (RCS up to 2,048 characters;
         * Telegram 1–64 bytes). Tell the replies apart; where a channel sends back the
         * label only, a good candidate to remove.
         */
        payload?: string;

        /**
         * Aliases: Number. Group: Buttons and suggested replies. Usage: Map it to the
         * number a call button dials (WhatsApp 20 characters). Start a phone call;
         * required for call.
         */
        phone?: string;

        /**
         * Aliases: Webview mode. Group: Buttons and suggested replies. Usage: Map it to
         * the RCS webview mode. Size the in-chat page; drop it on every other channel.
         */
        size?: 'full' | 'half' | 'tall';

        /**
         * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
         * address a url button opens (WhatsApp up to 2,000 characters with 1 variable at
         * the end; Viber 1,000). Open the page; required for url.
         */
        url?: unknown;
      }

      export namespace Button {
        /**
         * Aliases: Calendar event. Group: Buttons and suggested replies. Usage: Map it to
         * the event an RCS create-calendar-event action adds. Save the event to the
         * recipient's calendar; required for calendar.
         */
        export interface Event {
          /**
           * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
           * event's end time. Place the event in the calendar; never remove it.
           */
          end: string;

          /**
           * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
           * event's start time. Place the event in the calendar; never remove it.
           */
          start: string;

          /**
           * Aliases: Event title. Group: Buttons and suggested replies. Usage: Map it to the
           * event title (RCS up to 100 characters). Name the event; never remove it.
           */
          title: string;

          /**
           * Aliases: Event description. Group: Buttons and suggested replies. Usage: Map it
           * to the event description (RCS up to 500 characters). Describe the event; a good
           * candidate to remove when space is short.
           */
          body?: string;
        }

        export interface Location {
          /**
           * Aliases: none. Group: Location and contact. Usage: Map it to the location's
           * latitude. Place the pin; never remove it. May be a variable ({{name}}) filled
           * with a number per send.
           */
          latitude: number | string;

          /**
           * Aliases: none. Group: Location and contact. Usage: Map it to the location's
           * longitude. Place the pin; never remove it. May be a variable ({{name}}) filled
           * with a number per send.
           */
          longitude: number | string;

          /**
           * Aliases: Venue address. Group: Location and contact. Usage: Map it to the
           * place's address (a Telegram venue's address). Describe where the place is; drop
           * it where a channel shows the pin only.
           */
          address?: string;

          /**
           * Aliases: Place name, Venue title. Group: Location and contact. Usage: Map it to
           * the place's name (a Telegram venue's title). Name the place; drop it where a
           * channel shows the pin only.
           */
          name?: string;
        }
      }

      /**
       * Aliases: Card layout. Group: Rich card. Usage: Map it to the RCS standalone
       * card's orientation and media height. Arrange the card; drop it on every other
       * channel.
       */
      export interface Layout {
        /**
         * Aliases: Media height. Group: Rich card. Usage: Map it to the RCS media height
         * (short 112, medium 168, tall 264 DP). Size the card's media; drop it elsewhere.
         */
        mediaHeight?: 'short' | 'medium' | 'tall';

        /**
         * Aliases: Card orientation. Group: Rich card. Usage: Map it to the RCS card
         * orientation. Put the media above or beside the text; drop it elsewhere.
         */
        orientation?: 'vertical' | 'horizontal';
      }

      export interface Media {
        /**
         * Aliases: Picture, Photos (image); File (document); GIF (animation); Voice note
         * (voice). Group: Media attachments. Usage: Read it to pick the channel's media
         * kind. Show the file the right way; where a channel lacks the kind, fall back
         * (voice and videoNote to audio and video, livePhoto to image, animation to video)
         * or drop the item.
         */
        type:
          | 'image'
          | 'video'
          | 'audio'
          | 'document'
          | 'animation'
          | 'sticker'
          | 'voice'
          | 'videoNote'
          | 'livePhoto';

        /**
         * Aliases: Media URL. Group: Media attachments. Usage: Read it to fetch or upload
         * the file for the channel. Point to the file; never remove it. May be a variable
         * alone ({{name}}) or contain variables, filled per send, so an approved template
         * can send a different file each time.
         */
        url: unknown | string;

        /**
         * Aliases: Thumbnail. Group: Media attachments. Usage: Map it to the RCS thumbnail
         * or the Viber video thumbnail. Show a preview while the file loads; drop it where
         * a channel makes its own.
         */
        thumbnail?: string;
      }
    }

    /**
     * Aliases: Carousel, Media card carousel, Rich media, Slideshow. Group: Carousel.
     * Usage: Map it to the WhatsApp media card carousel, the RCS carousel, the Viber
     * carousel or a Telegram media group or slideshow. Show several cards to swipe
     * through; where a channel has no carousel, a good candidate to cut to its first
     * card or to turn into a list.
     */
    export interface Carousel {
      /**
       * Aliases: Cards. Group: Carousel. Usage: Map each item to one carousel card, in
       * order. Show one swipeable card per item; past a channel's count (Viber 2–5),
       * drop the last cards.
       */
      cards: Array<Carousel.Card>;

      /**
       * Aliases: Card width. Group: Carousel. Usage: Map it to the RCS carousel card
       * width (small 180 DP, medium 296 DP). Size the cards; drop it on every other
       * channel.
       */
      width?: 'small' | 'medium';
    }

    export namespace Carousel {
      export interface Card {
        /**
         * Aliases: Card body. Group: Rich card. Usage: Map it to the card text (RCS
         * description 2,000; WhatsApp card body 160; Viber content 1,000, 200
         * recommended). Describe the card; shorten it to the channel's limit.
         */
        body?: string;

        /**
         * Aliases: Card buttons, Card suggestions. Group: Rich card. Usage: Map each item
         * to a card button (RCS up to 4, WhatsApp carousel up to 2). Let the recipient act
         * on this card; past the limit, drop the last items.
         */
        buttons?: Array<Card.Button>;

        media?: Card.Media;

        /**
         * Aliases: Title, Card title. Group: Rich card. Usage: Map it to the card title
         * (RCS 200 characters; Viber 38). Name the card; a good candidate to fold into the
         * card text where a channel has no card title (WhatsApp).
         */
        title?: string;
      }

      export namespace Card {
        export interface Button {
          /**
           * Aliases: Button label. Group: Buttons and suggested replies. Usage: Map it to
           * the button's text. Name the action; never remove it, and shorten it to the
           * channel's limit (25 on WhatsApp and RCS, 30 on Viber).
           */
          label: string;

          /**
           * Aliases: Quick reply, Suggested reply, Callback (reply); URL button, Open URL,
           * Mini App, Web app (url); Phone number, Dial (call); Copy code, Copy-text, Coupon
           * code (copyCode); Share location, Request location (shareLocation); View location
           * (viewLocation); Create calendar event (calendar); WhatsApp Flow (flow). Group:
           * Buttons and suggested replies. Usage: Read it to pick the channel's button kind.
           * Do the right thing on tap; drop the button where a channel lacks the kind.
           */
          type:
            | 'reply'
            | 'url'
            | 'call'
            | 'copyCode'
            | 'shareLocation'
            | 'viewLocation'
            | 'calendar'
            | 'flow';

          /**
           * Aliases: Code. Group: Buttons and suggested replies. Usage: Map it to the code a
           * copyCode button copies (WhatsApp up to 20 characters). Put the code on the
           * clipboard; required for copyCode.
           */
          code?: string;

          /**
           * Aliases: Calendar event. Group: Buttons and suggested replies. Usage: Map it to
           * the event an RCS create-calendar-event action adds. Save the event to the
           * recipient's calendar; required for calendar.
           */
          event?: Button.Event;

          /**
           * Aliases: Flow ID. Group: Buttons and suggested replies. Usage: Map it to the
           * flow_id of a WhatsApp FLOW button: the id WhatsApp Manager shows for a Flow
           * published on the WhatsApp account that sends the template. Open the Flow;
           * required for flow. Only WhatsApp shows a flow button; drop it on every other
           * channel.
           */
          flowId?: string;

          location?: Button.Location;

          /**
           * Aliases: Webview (webview). Group: Buttons and suggested replies. Usage: Map it
           * to the RCS browser or webview choice, or a Telegram Mini App for webview. Open
           * the page in a browser or inside the chat; where a channel opens a browser only,
           * a good candidate to remove.
           */
          open?: 'browser' | 'webview';

          /**
           * Aliases: Postback data, Callback data. Group: Buttons and suggested replies.
           * Usage: Send it back when a reply button is tapped (RCS up to 2,048 characters;
           * Telegram 1–64 bytes). Tell the replies apart; where a channel sends back the
           * label only, a good candidate to remove.
           */
          payload?: string;

          /**
           * Aliases: Number. Group: Buttons and suggested replies. Usage: Map it to the
           * number a call button dials (WhatsApp 20 characters). Start a phone call;
           * required for call.
           */
          phone?: string;

          /**
           * Aliases: Webview mode. Group: Buttons and suggested replies. Usage: Map it to
           * the RCS webview mode. Size the in-chat page; drop it on every other channel.
           */
          size?: 'full' | 'half' | 'tall';

          /**
           * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
           * address a url button opens (WhatsApp up to 2,000 characters with 1 variable at
           * the end; Viber 1,000). Open the page; required for url.
           */
          url?: unknown;
        }

        export namespace Button {
          /**
           * Aliases: Calendar event. Group: Buttons and suggested replies. Usage: Map it to
           * the event an RCS create-calendar-event action adds. Save the event to the
           * recipient's calendar; required for calendar.
           */
          export interface Event {
            /**
             * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
             * event's end time. Place the event in the calendar; never remove it.
             */
            end: string;

            /**
             * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
             * event's start time. Place the event in the calendar; never remove it.
             */
            start: string;

            /**
             * Aliases: Event title. Group: Buttons and suggested replies. Usage: Map it to the
             * event title (RCS up to 100 characters). Name the event; never remove it.
             */
            title: string;

            /**
             * Aliases: Event description. Group: Buttons and suggested replies. Usage: Map it
             * to the event description (RCS up to 500 characters). Describe the event; a good
             * candidate to remove when space is short.
             */
            body?: string;
          }

          export interface Location {
            /**
             * Aliases: none. Group: Location and contact. Usage: Map it to the location's
             * latitude. Place the pin; never remove it. May be a variable ({{name}}) filled
             * with a number per send.
             */
            latitude: number | string;

            /**
             * Aliases: none. Group: Location and contact. Usage: Map it to the location's
             * longitude. Place the pin; never remove it. May be a variable ({{name}}) filled
             * with a number per send.
             */
            longitude: number | string;

            /**
             * Aliases: Venue address. Group: Location and contact. Usage: Map it to the
             * place's address (a Telegram venue's address). Describe where the place is; drop
             * it where a channel shows the pin only.
             */
            address?: string;

            /**
             * Aliases: Place name, Venue title. Group: Location and contact. Usage: Map it to
             * the place's name (a Telegram venue's title). Name the place; drop it where a
             * channel shows the pin only.
             */
            name?: string;
          }
        }

        export interface Media {
          /**
           * Aliases: Picture, Photos (image); File (document); GIF (animation); Voice note
           * (voice). Group: Media attachments. Usage: Read it to pick the channel's media
           * kind. Show the file the right way; where a channel lacks the kind, fall back
           * (voice and videoNote to audio and video, livePhoto to image, animation to video)
           * or drop the item.
           */
          type:
            | 'image'
            | 'video'
            | 'audio'
            | 'document'
            | 'animation'
            | 'sticker'
            | 'voice'
            | 'videoNote'
            | 'livePhoto';

          /**
           * Aliases: Media URL. Group: Media attachments. Usage: Read it to fetch or upload
           * the file for the channel. Point to the file; never remove it. May be a variable
           * alone ({{name}}) or contain variables, filled per send, so an approved template
           * can send a different file each time.
           */
          url: unknown | string;

          /**
           * Aliases: Thumbnail. Group: Media attachments. Usage: Map it to the RCS thumbnail
           * or the Viber video thumbnail. Show a preview while the file loads; drop it where
           * a channel makes its own.
           */
          thumbnail?: string;
        }
      }
    }

    export interface Contact {
      /**
       * Aliases: none. Group: Location and contact. Usage: Map it to the contact card's
       * name. Name the contact; never remove it.
       */
      name: string;

      /**
       * Aliases: none. Group: Location and contact. Usage: Map it to the contact card's
       * phone number. Let the recipient save or call the number; keep it where the
       * channel's card takes one.
       */
      phone?: string;
    }

    /**
     * Aliases: Link preview, Rich link, URL message. Group: Other message types.
     * Usage: Map it to an RCS link preview, an Apple rich link or a Viber URL message.
     * Show a web page as a tappable preview; elsewhere a good candidate to simplify
     * into the URL in the body.
     */
    export interface Link {
      /**
       * Aliases: none. Group: Other message types. Usage: Map it to the previewed page's
       * address. Open the page; never remove it.
       */
      url: string;
    }

    /**
     * Aliases: List message, List picker. Group: Lists and pickers. Usage: Map it to
     * the Viber list message or the Apple list picker; the body is the list's prompt.
     * Let the recipient pick from a menu; elsewhere a good candidate to simplify into
     * reply buttons or numbered lines in the body.
     */
    export interface List {
      /**
       * Aliases: Sections. Group: Lists and pickers. Usage: Map each item to an Apple
       * list picker section; Viber takes one section. Group the options; merge them into
       * one section where a channel has no sections.
       */
      sections: Array<List.Section>;
    }

    export namespace List {
      export interface Section {
        /**
         * Aliases: Selectable replies, Items. Group: Lists and pickers. Usage: Map each
         * item to one list option. Show the options to pick from; past a channel's count
         * (Viber 2–5), drop the last items.
         */
        items: Array<Section.Item>;

        /**
         * Aliases: Multi-select. Group: Lists and pickers. Usage: Map it to the Apple
         * per-section multi-select flag. Let the recipient pick more than one option;
         * where a channel allows one pick only, a good candidate to remove.
         */
        multiple?: boolean;

        /**
         * Aliases: Section title. Group: Lists and pickers. Usage: Map it to the Apple
         * list picker section title. Name a group of options; drop it where a channel has
         * no sections.
         */
        title?: string;
      }

      export namespace Section {
        export interface Item {
          /**
           * Aliases: none. Group: Lists and pickers. Usage: Send it back as the answer when
           * the option is picked. Keep it on every channel that has lists.
           */
          id: string;

          /**
           * Aliases: Item title. Group: Lists and pickers. Usage: Map it to the option's
           * text. Name the option; never remove it.
           */
          title: string;

          /**
           * Aliases: Item image. Group: Lists and pickers. Usage: Map it to the Apple list
           * picker item image (60×60 pt, 180 px @3x). Show a picture beside the option; drop
           * it on Viber.
           */
          image?: string;

          /**
           * Aliases: Item subtitle. Group: Lists and pickers. Usage: Map it to the WhatsApp
           * list row description (72 characters) or the Apple list picker item subtitle. Add
           * a second line to the option; drop it on Viber.
           */
          subtitle?: string;
        }
      }
    }

    export interface Location {
      /**
       * Aliases: none. Group: Location and contact. Usage: Map it to the location's
       * latitude. Place the pin; never remove it. May be a variable ({{name}}) filled
       * with a number per send.
       */
      latitude: number | string;

      /**
       * Aliases: none. Group: Location and contact. Usage: Map it to the location's
       * longitude. Place the pin; never remove it. May be a variable ({{name}}) filled
       * with a number per send.
       */
      longitude: number | string;

      /**
       * Aliases: Venue address. Group: Location and contact. Usage: Map it to the
       * place's address (a Telegram venue's address). Describe where the place is; drop
       * it where a channel shows the pin only.
       */
      address?: string;

      /**
       * Aliases: Place name, Venue title. Group: Location and contact. Usage: Map it to
       * the place's name (a Telegram venue's title). Name the place; drop it where a
       * channel shows the pin only.
       */
      name?: string;
    }

    export interface Media {
      /**
       * Aliases: Picture, Photos (image); File (document); GIF (animation); Voice note
       * (voice). Group: Media attachments. Usage: Read it to pick the channel's media
       * kind. Show the file the right way; where a channel lacks the kind, fall back
       * (voice and videoNote to audio and video, livePhoto to image, animation to video)
       * or drop the item.
       */
      type:
        | 'image'
        | 'video'
        | 'audio'
        | 'document'
        | 'animation'
        | 'sticker'
        | 'voice'
        | 'videoNote'
        | 'livePhoto';

      /**
       * Aliases: Media URL. Group: Media attachments. Usage: Read it to fetch or upload
       * the file for the channel. Point to the file; never remove it. May be a variable
       * alone ({{name}}) or contain variables, filled per send, so an approved template
       * can send a different file each time.
       */
      url: unknown | string;

      /**
       * Aliases: Thumbnail. Group: Media attachments. Usage: Map it to the RCS thumbnail
       * or the Viber video thumbnail. Show a preview while the file loads; drop it where
       * a channel makes its own.
       */
      thumbnail?: string;
    }

    /**
     * Aliases: Limited-time offer. Group: Commerce and offers. Usage: Map it to the
     * WhatsApp limited-time offer's expiry date and countdown timer; elsewhere write
     * the expiry as a date in the body. Show how long an offer lasts; elsewhere a good
     * candidate to simplify into a date in the body.
     */
    export interface Offer {
      /**
       * Aliases: Countdown timer. Group: Commerce and offers. Usage: Map it to the
       * offer's countdown timer (WhatsApp's has_expiration). Show the time left; false
       * shows no expiry, and an offer without a countdown may leave out expiry.
       */
      countdown?: boolean;

      /**
       * Aliases: Expiry date. Group: Commerce and offers. Usage: Map it to the offer's
       * expiry date. Say when the offer ends. May be a variable ({{name}}) filled with
       * an ISO 8601 date-time per send. Required unless countdown is false.
       */
      expiry?: unknown | string;
    }

    /**
     * Aliases: Message template, Templates. Group: Approved templates and free-form
     * messages. Usage: Map it to the channel's template object where one exists
     * (WhatsApp; Viber in Russia, Ukraine and Belarus) to submit for approval;
     * free-form channels read only its variables. Leave it out for a free-form
     * message.
     */
    export interface Template {
      /**
       * Aliases: Template category. Group: Approved templates and free-form messages.
       * Usage: Map it to the template category for review, and check category-only
       * features against it (a carousel is marketing only; a location header is utility
       * and marketing only). Drop it on free-form channels.
       */
      category?: 'marketing' | 'utility' | 'authentication';

      /**
       * Aliases: Template name. Group: Approved templates and free-form messages. Usage:
       * Map it to the template name when submitting for approval. Not used on free-form
       * channels; drop it there.
       */
      name?: string;

      /**
       * Aliases: Variables. Group: Approved templates and free-form messages. Usage:
       * Read it to find each {{name}} in the text and its example value; send the
       * examples for template review and fill the real values at send time. Keep it on
       * every channel that sends personalized text.
       */
      variables?: { [key: string]: Template.Variables };
    }

    export namespace Template {
      export interface Variables {
        /**
         * Aliases: Sample value. Group: Approved templates and free-form messages. Usage:
         * Send it as the variable's sample for template review, and show it in previews.
         * Not needed on free-form channels.
         */
        example: string;

        /**
         * Aliases: Fallback value, Saved value. Group: Approved templates and free-form
         * messages. Usage: Fill the variable with it when a send gives no value, so the
         * variable is optional; a send that gives one overrides it. Leave it out to make
         * every send give a value.
         */
        default?: string;

        /**
         * Aliases: Format, Validation, Regex. Group: Approved templates and free-form
         * messages. Usage: Refuse a send whose value for the variable does not match this
         * regular expression, which is not anchored: write ^ and $ to match the whole
         * value. The example and the default must match it. Only for a variable standing
         * for text; a file's address, a coordinate or a date-time has its own format.
         */
        pattern?: string;
      }
    }
  }
}

export interface TemplateRetrieveParams {
  /**
   * Query param: The one version to return in versions, a number from 1. Without it,
   * the latest version and each older one a channel still needs. A legacy template
   * has version 1 only.
   */
  version?: number | null;

  /**
   * Header param: An organization can select one of its profiles. The caller's own
   * UUID leaves scope unchanged. A profile key cannot select another account.
   */
  'x-profile-id'?: string;
}

export interface TemplateUpdateParams {
  /**
   * Body param: Template category: MARKETING, UTILITY, AUTHENTICATION When nonblank,
   * use MARKETING, UTILITY or AUTHENTICATION.
   */
  category?: string | null;

  /**
   * Body param: STL documents of channels that send content of their own instead of
   * definition, by channel name (for example sms). STL templates only; a null value
   * takes that channel's own document away.
   */
  channel_definitions?: { [key: string]: unknown } | null;

  /**
   * Body param: A legacy definition (header, body, footer, buttons), or an STL
   * document (an object with `stlVersion`, see stl.schema.json). An STL document is
   * accepted on an STL template only. Legacy definitions are deprecated and stop
   * being accepted on 1 March 2027; write templates as STL (an object with
   * `stlVersion`).
   */
  definition?: TemplateDefinition | TemplateUpdateParams.StlMessage | unknown | null;

  /**
   * Body param: Template language code (e.g., en_US)
   */
  language?: string | null;

  /**
   * Body param: Display name. Legacy templates reserve the sent\_ prefix, ignoring
   * leading whitespace and case.
   */
  name?: string | null;

  /**
   * Body param: Set to true to simulate this change. Validation can read live data.
   * Rate limits and replay handling still apply.
   */
  sandbox?: boolean;

  /**
   * Body param: Whether to submit the template for review after updating (default:
   * false)
   */
  submit_for_review?: boolean;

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

export namespace TemplateUpdateParams {
  /**
   * One message written in STL. Shared properties work on every channel that has the
   * feature; x\_<channel> blocks hold features only one channel has. Channel limits
   * live in the descriptions, not in the shared properties, because they differ per
   * channel. Extension blocks do encode their channel's limits.
   */
  export interface StlMessage {
    /**
     * Aliases: Body, SMS body, Text, Caption, Content, Description, Prompt, Paragraph.
     * Group: Text and length limits. Usage: Map it to the channel's main text field
     * (body, text, caption, card description or list prompt). Show the main message
     * text; every channel supports it, so never remove it.
     */
    body: string;

    /**
     * Aliases: none. Group: none (document). Usage: Read it first to choose the
     * parsing rules for the rest of the message. Never remove it.
     */
    stlVersion: '1.0';

    /**
     * Aliases: Authentication template. Group: Payments and authentication. Usage: Map
     * it to the WhatsApp authentication template or an RCS one-time code read by the
     * SMS Retriever API. Give the recipient a one-time code; where a channel has no
     * code feature, a good candidate to fall back to a code in the body.
     */
    auth?: StlMessage.Auth;

    /**
     * Aliases: Buttons, Suggestions, Suggested actions, Keyboards, CTA. Group: Buttons
     * and suggested replies. Usage: Map each item to the channel's buttons,
     * suggestions, keyboard or quick replies. Let the recipient reply or act in one
     * tap; past a channel's limit, drop the last items first. Where a channel lacks a
     * type, put its link, number or code in the body, or drop it.
     */
    buttons?: Array<StlMessage.Button>;

    card?: StlMessage.Card;

    /**
     * Aliases: Carousel, Media card carousel, Rich media, Slideshow. Group: Carousel.
     * Usage: Map it to the WhatsApp media card carousel, the RCS carousel, the Viber
     * carousel or a Telegram media group or slideshow. Show several cards to swipe
     * through; where a channel has no carousel, a good candidate to cut to its first
     * card or to turn into a list.
     */
    carousel?: StlMessage.Carousel;

    contact?: StlMessage.Contact;

    /**
     * Aliases: Footer. Group: Footer. Usage: Map it to the WhatsApp footer. Show a
     * short static note under the body; a good candidate for removal, or for folding
     * into the body, elsewhere.
     */
    footer?: string;

    /**
     * Aliases: Formatting; Markdown (markdown). Group: Text formatting. Usage: Read it
     * to turn STL marks in the text into the channel's markup. Where a channel has no
     * formatting, strip the marks and keep the words; a good candidate to simplify to
     * plain.
     */
    format?: 'plain' | 'markdown';

    /**
     * Aliases: Header, Bubble title. Group: Header. Usage: Map it to the WhatsApp text
     * header, the RCS card title, or the Apple bubble title (on a text message, its
     * bold subject). Show a short title above the body; a good candidate to fold into
     * the first line of the body where a channel has no header.
     */
    header?: string;

    /**
     * Aliases: Link preview, Rich link, URL message. Group: Other message types.
     * Usage: Map it to an RCS link preview, an Apple rich link or a Viber URL message.
     * Show a web page as a tappable preview; elsewhere a good candidate to simplify
     * into the URL in the body.
     */
    link?: StlMessage.Link;

    /**
     * Aliases: List message, List picker. Group: Lists and pickers. Usage: Map it to
     * the Viber list message or the Apple list picker; the body is the list's prompt.
     * Let the recipient pick from a menu; elsewhere a good candidate to simplify into
     * reply buttons or numbered lines in the body.
     */
    list?: StlMessage.List;

    location?: StlMessage.Location;

    /**
     * Aliases: Media, Attachments, Header media, Media group. Group: Media
     * attachments. Usage: Map each item to the channel's media field (header media,
     * attachment, picture, file, or a Telegram media group). Show files with the
     * message; where a channel takes fewer items, send the rest as messages of their
     * own or drop them.
     */
    media?: Array<StlMessage.Media>;

    /**
     * Aliases: Limited-time offer. Group: Commerce and offers. Usage: Map it to the
     * WhatsApp limited-time offer's expiry date and countdown timer; elsewhere write
     * the expiry as a date in the body. Show how long an offer lasts; elsewhere a good
     * candidate to simplify into a date in the body.
     */
    offer?: StlMessage.Offer;

    /**
     * Aliases: Subject, MMS subject. Group: Header. Usage: Map it to the MMS subject
     * line. Show a short line above the message where the channel has a subject;
     * channels without one ignore it, so never fold it into the body.
     */
    subject?: string;

    /**
     * Aliases: Message template, Templates. Group: Approved templates and free-form
     * messages. Usage: Map it to the channel's template object where one exists
     * (WhatsApp; Viber in Russia, Ukraine and Belarus) to submit for approval;
     * free-form channels read only its variables. Leave it out for a free-form
     * message.
     */
    template?: StlMessage.Template;
  }

  export namespace StlMessage {
    /**
     * Aliases: Authentication template. Group: Payments and authentication. Usage: Map
     * it to the WhatsApp authentication template or an RCS one-time code read by the
     * SMS Retriever API. Give the recipient a one-time code; where a channel has no
     * code feature, a good candidate to fall back to a code in the body.
     */
    export interface Auth {
      /**
       * Aliases: OTP code. Group: Payments and authentication. Usage: Map it to the
       * one-time code (on WhatsApp, the only variable). Give the recipient the code;
       * never remove it.
       */
      code: string;

      /**
       * Aliases: OTP (otp). Group: Payments and authentication. Usage: Read it to choose
       * the kind of authentication; STL 1.0 has one-time codes only. Never remove it.
       */
      method: 'otp';

      /**
       * Aliases: Supported apps, Autofill apps. Group: Payments and authentication.
       * Usage: Map it to WhatsApp's supported apps for a one-tap button. Needed for
       * one-tap; other channels ignore it today.
       */
      apps?: Array<Auth.App>;

      /**
       * Aliases: OTP button; Copy code (copyCode); One-tap (oneTap). Group: Payments and
       * authentication. Usage: Map it to the WhatsApp authentication button type. Let
       * the recipient copy or autofill the code in one tap; drop it on channels without
       * code buttons.
       */
      delivery?: 'copyCode' | 'oneTap';

      /**
       * Aliases: Code expiration, Expiry note. Group: Payments and authentication.
       * Usage: Map it to the expiry footer WhatsApp adds ("This code expires in 10
       * minutes."). Say how long the code lasts; other channels ignore it, since their
       * text is the body.
       */
      expiryMinutes?: number;

      /**
       * Aliases: Button label. Group: Payments and authentication. Usage: Map it to the
       * label of the code button. Name the action; channels that set their own label
       * ignore it.
       */
      label?: string;

      /**
       * Aliases: Security recommendation. Group: Payments and authentication. Usage: Map
       * it to the security line WhatsApp adds after the code ("For your security, do not
       * share this code."). Warn the recipient not to share the code; other channels
       * ignore it, since their text is the body.
       */
      securityNote?: boolean;
    }

    export namespace Auth {
      export interface App {
        /**
         * Aliases: Package name. Group: Payments and authentication. Usage: Map it to the
         * Android package name of the app that fills in the code. Name the app; never
         * remove it.
         */
        packageName: string;

        /**
         * Aliases: App signature hash. Group: Payments and authentication. Usage: Map it
         * to the app's 11-character signing-key hash, the one Android's SMS Retriever
         * uses. Prove the app is the one named; never remove it.
         */
        signatureHash: string;
      }
    }

    export interface Button {
      /**
       * Aliases: Button label. Group: Buttons and suggested replies. Usage: Map it to
       * the button's text. Name the action; never remove it, and shorten it to the
       * channel's limit (25 on WhatsApp and RCS, 30 on Viber).
       */
      label: string;

      /**
       * Aliases: Quick reply, Suggested reply, Callback (reply); URL button, Open URL,
       * Mini App, Web app (url); Phone number, Dial (call); Copy code, Copy-text, Coupon
       * code (copyCode); Share location, Request location (shareLocation); View location
       * (viewLocation); Create calendar event (calendar); WhatsApp Flow (flow). Group:
       * Buttons and suggested replies. Usage: Read it to pick the channel's button kind.
       * Do the right thing on tap; drop the button where a channel lacks the kind.
       */
      type: 'reply' | 'url' | 'call' | 'copyCode' | 'shareLocation' | 'viewLocation' | 'calendar' | 'flow';

      /**
       * Aliases: Code. Group: Buttons and suggested replies. Usage: Map it to the code a
       * copyCode button copies (WhatsApp up to 20 characters). Put the code on the
       * clipboard; required for copyCode.
       */
      code?: string;

      /**
       * Aliases: Calendar event. Group: Buttons and suggested replies. Usage: Map it to
       * the event an RCS create-calendar-event action adds. Save the event to the
       * recipient's calendar; required for calendar.
       */
      event?: Button.Event;

      /**
       * Aliases: Flow ID. Group: Buttons and suggested replies. Usage: Map it to the
       * flow_id of a WhatsApp FLOW button: the id WhatsApp Manager shows for a Flow
       * published on the WhatsApp account that sends the template. Open the Flow;
       * required for flow. Only WhatsApp shows a flow button; drop it on every other
       * channel.
       */
      flowId?: string;

      location?: Button.Location;

      /**
       * Aliases: Webview (webview). Group: Buttons and suggested replies. Usage: Map it
       * to the RCS browser or webview choice, or a Telegram Mini App for webview. Open
       * the page in a browser or inside the chat; where a channel opens a browser only,
       * a good candidate to remove.
       */
      open?: 'browser' | 'webview';

      /**
       * Aliases: Postback data, Callback data. Group: Buttons and suggested replies.
       * Usage: Send it back when a reply button is tapped (RCS up to 2,048 characters;
       * Telegram 1–64 bytes). Tell the replies apart; where a channel sends back the
       * label only, a good candidate to remove.
       */
      payload?: string;

      /**
       * Aliases: Number. Group: Buttons and suggested replies. Usage: Map it to the
       * number a call button dials (WhatsApp 20 characters). Start a phone call;
       * required for call.
       */
      phone?: string;

      /**
       * Aliases: Webview mode. Group: Buttons and suggested replies. Usage: Map it to
       * the RCS webview mode. Size the in-chat page; drop it on every other channel.
       */
      size?: 'full' | 'half' | 'tall';

      /**
       * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
       * address a url button opens (WhatsApp up to 2,000 characters with 1 variable at
       * the end; Viber 1,000). Open the page; required for url.
       */
      url?: unknown;
    }

    export namespace Button {
      /**
       * Aliases: Calendar event. Group: Buttons and suggested replies. Usage: Map it to
       * the event an RCS create-calendar-event action adds. Save the event to the
       * recipient's calendar; required for calendar.
       */
      export interface Event {
        /**
         * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
         * event's end time. Place the event in the calendar; never remove it.
         */
        end: string;

        /**
         * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
         * event's start time. Place the event in the calendar; never remove it.
         */
        start: string;

        /**
         * Aliases: Event title. Group: Buttons and suggested replies. Usage: Map it to the
         * event title (RCS up to 100 characters). Name the event; never remove it.
         */
        title: string;

        /**
         * Aliases: Event description. Group: Buttons and suggested replies. Usage: Map it
         * to the event description (RCS up to 500 characters). Describe the event; a good
         * candidate to remove when space is short.
         */
        body?: string;
      }

      export interface Location {
        /**
         * Aliases: none. Group: Location and contact. Usage: Map it to the location's
         * latitude. Place the pin; never remove it. May be a variable ({{name}}) filled
         * with a number per send.
         */
        latitude: number | string;

        /**
         * Aliases: none. Group: Location and contact. Usage: Map it to the location's
         * longitude. Place the pin; never remove it. May be a variable ({{name}}) filled
         * with a number per send.
         */
        longitude: number | string;

        /**
         * Aliases: Venue address. Group: Location and contact. Usage: Map it to the
         * place's address (a Telegram venue's address). Describe where the place is; drop
         * it where a channel shows the pin only.
         */
        address?: string;

        /**
         * Aliases: Place name, Venue title. Group: Location and contact. Usage: Map it to
         * the place's name (a Telegram venue's title). Name the place; drop it where a
         * channel shows the pin only.
         */
        name?: string;
      }
    }

    export interface Card {
      /**
       * Aliases: Card body. Group: Rich card. Usage: Map it to the card text (RCS
       * description 2,000; WhatsApp card body 160; Viber content 1,000, 200
       * recommended). Describe the card; shorten it to the channel's limit.
       */
      body?: string;

      /**
       * Aliases: Card buttons, Card suggestions. Group: Rich card. Usage: Map each item
       * to a card button (RCS up to 4, WhatsApp carousel up to 2). Let the recipient act
       * on this card; past the limit, drop the last items.
       */
      buttons?: Array<Card.Button>;

      /**
       * Aliases: Card layout. Group: Rich card. Usage: Map it to the RCS standalone
       * card's orientation and media height. Arrange the card; drop it on every other
       * channel.
       */
      layout?: Card.Layout;

      media?: Card.Media;

      /**
       * Aliases: Title, Card title. Group: Rich card. Usage: Map it to the card title
       * (RCS 200 characters; Viber 38). Name the card; a good candidate to fold into the
       * card text where a channel has no card title (WhatsApp).
       */
      title?: string;
    }

    export namespace Card {
      export interface Button {
        /**
         * Aliases: Button label. Group: Buttons and suggested replies. Usage: Map it to
         * the button's text. Name the action; never remove it, and shorten it to the
         * channel's limit (25 on WhatsApp and RCS, 30 on Viber).
         */
        label: string;

        /**
         * Aliases: Quick reply, Suggested reply, Callback (reply); URL button, Open URL,
         * Mini App, Web app (url); Phone number, Dial (call); Copy code, Copy-text, Coupon
         * code (copyCode); Share location, Request location (shareLocation); View location
         * (viewLocation); Create calendar event (calendar); WhatsApp Flow (flow). Group:
         * Buttons and suggested replies. Usage: Read it to pick the channel's button kind.
         * Do the right thing on tap; drop the button where a channel lacks the kind.
         */
        type: 'reply' | 'url' | 'call' | 'copyCode' | 'shareLocation' | 'viewLocation' | 'calendar' | 'flow';

        /**
         * Aliases: Code. Group: Buttons and suggested replies. Usage: Map it to the code a
         * copyCode button copies (WhatsApp up to 20 characters). Put the code on the
         * clipboard; required for copyCode.
         */
        code?: string;

        /**
         * Aliases: Calendar event. Group: Buttons and suggested replies. Usage: Map it to
         * the event an RCS create-calendar-event action adds. Save the event to the
         * recipient's calendar; required for calendar.
         */
        event?: Button.Event;

        /**
         * Aliases: Flow ID. Group: Buttons and suggested replies. Usage: Map it to the
         * flow_id of a WhatsApp FLOW button: the id WhatsApp Manager shows for a Flow
         * published on the WhatsApp account that sends the template. Open the Flow;
         * required for flow. Only WhatsApp shows a flow button; drop it on every other
         * channel.
         */
        flowId?: string;

        location?: Button.Location;

        /**
         * Aliases: Webview (webview). Group: Buttons and suggested replies. Usage: Map it
         * to the RCS browser or webview choice, or a Telegram Mini App for webview. Open
         * the page in a browser or inside the chat; where a channel opens a browser only,
         * a good candidate to remove.
         */
        open?: 'browser' | 'webview';

        /**
         * Aliases: Postback data, Callback data. Group: Buttons and suggested replies.
         * Usage: Send it back when a reply button is tapped (RCS up to 2,048 characters;
         * Telegram 1–64 bytes). Tell the replies apart; where a channel sends back the
         * label only, a good candidate to remove.
         */
        payload?: string;

        /**
         * Aliases: Number. Group: Buttons and suggested replies. Usage: Map it to the
         * number a call button dials (WhatsApp 20 characters). Start a phone call;
         * required for call.
         */
        phone?: string;

        /**
         * Aliases: Webview mode. Group: Buttons and suggested replies. Usage: Map it to
         * the RCS webview mode. Size the in-chat page; drop it on every other channel.
         */
        size?: 'full' | 'half' | 'tall';

        /**
         * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
         * address a url button opens (WhatsApp up to 2,000 characters with 1 variable at
         * the end; Viber 1,000). Open the page; required for url.
         */
        url?: unknown;
      }

      export namespace Button {
        /**
         * Aliases: Calendar event. Group: Buttons and suggested replies. Usage: Map it to
         * the event an RCS create-calendar-event action adds. Save the event to the
         * recipient's calendar; required for calendar.
         */
        export interface Event {
          /**
           * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
           * event's end time. Place the event in the calendar; never remove it.
           */
          end: string;

          /**
           * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
           * event's start time. Place the event in the calendar; never remove it.
           */
          start: string;

          /**
           * Aliases: Event title. Group: Buttons and suggested replies. Usage: Map it to the
           * event title (RCS up to 100 characters). Name the event; never remove it.
           */
          title: string;

          /**
           * Aliases: Event description. Group: Buttons and suggested replies. Usage: Map it
           * to the event description (RCS up to 500 characters). Describe the event; a good
           * candidate to remove when space is short.
           */
          body?: string;
        }

        export interface Location {
          /**
           * Aliases: none. Group: Location and contact. Usage: Map it to the location's
           * latitude. Place the pin; never remove it. May be a variable ({{name}}) filled
           * with a number per send.
           */
          latitude: number | string;

          /**
           * Aliases: none. Group: Location and contact. Usage: Map it to the location's
           * longitude. Place the pin; never remove it. May be a variable ({{name}}) filled
           * with a number per send.
           */
          longitude: number | string;

          /**
           * Aliases: Venue address. Group: Location and contact. Usage: Map it to the
           * place's address (a Telegram venue's address). Describe where the place is; drop
           * it where a channel shows the pin only.
           */
          address?: string;

          /**
           * Aliases: Place name, Venue title. Group: Location and contact. Usage: Map it to
           * the place's name (a Telegram venue's title). Name the place; drop it where a
           * channel shows the pin only.
           */
          name?: string;
        }
      }

      /**
       * Aliases: Card layout. Group: Rich card. Usage: Map it to the RCS standalone
       * card's orientation and media height. Arrange the card; drop it on every other
       * channel.
       */
      export interface Layout {
        /**
         * Aliases: Media height. Group: Rich card. Usage: Map it to the RCS media height
         * (short 112, medium 168, tall 264 DP). Size the card's media; drop it elsewhere.
         */
        mediaHeight?: 'short' | 'medium' | 'tall';

        /**
         * Aliases: Card orientation. Group: Rich card. Usage: Map it to the RCS card
         * orientation. Put the media above or beside the text; drop it elsewhere.
         */
        orientation?: 'vertical' | 'horizontal';
      }

      export interface Media {
        /**
         * Aliases: Picture, Photos (image); File (document); GIF (animation); Voice note
         * (voice). Group: Media attachments. Usage: Read it to pick the channel's media
         * kind. Show the file the right way; where a channel lacks the kind, fall back
         * (voice and videoNote to audio and video, livePhoto to image, animation to video)
         * or drop the item.
         */
        type:
          | 'image'
          | 'video'
          | 'audio'
          | 'document'
          | 'animation'
          | 'sticker'
          | 'voice'
          | 'videoNote'
          | 'livePhoto';

        /**
         * Aliases: Media URL. Group: Media attachments. Usage: Read it to fetch or upload
         * the file for the channel. Point to the file; never remove it. May be a variable
         * alone ({{name}}) or contain variables, filled per send, so an approved template
         * can send a different file each time.
         */
        url: unknown | string;

        /**
         * Aliases: Thumbnail. Group: Media attachments. Usage: Map it to the RCS thumbnail
         * or the Viber video thumbnail. Show a preview while the file loads; drop it where
         * a channel makes its own.
         */
        thumbnail?: string;
      }
    }

    /**
     * Aliases: Carousel, Media card carousel, Rich media, Slideshow. Group: Carousel.
     * Usage: Map it to the WhatsApp media card carousel, the RCS carousel, the Viber
     * carousel or a Telegram media group or slideshow. Show several cards to swipe
     * through; where a channel has no carousel, a good candidate to cut to its first
     * card or to turn into a list.
     */
    export interface Carousel {
      /**
       * Aliases: Cards. Group: Carousel. Usage: Map each item to one carousel card, in
       * order. Show one swipeable card per item; past a channel's count (Viber 2–5),
       * drop the last cards.
       */
      cards: Array<Carousel.Card>;

      /**
       * Aliases: Card width. Group: Carousel. Usage: Map it to the RCS carousel card
       * width (small 180 DP, medium 296 DP). Size the cards; drop it on every other
       * channel.
       */
      width?: 'small' | 'medium';
    }

    export namespace Carousel {
      export interface Card {
        /**
         * Aliases: Card body. Group: Rich card. Usage: Map it to the card text (RCS
         * description 2,000; WhatsApp card body 160; Viber content 1,000, 200
         * recommended). Describe the card; shorten it to the channel's limit.
         */
        body?: string;

        /**
         * Aliases: Card buttons, Card suggestions. Group: Rich card. Usage: Map each item
         * to a card button (RCS up to 4, WhatsApp carousel up to 2). Let the recipient act
         * on this card; past the limit, drop the last items.
         */
        buttons?: Array<Card.Button>;

        media?: Card.Media;

        /**
         * Aliases: Title, Card title. Group: Rich card. Usage: Map it to the card title
         * (RCS 200 characters; Viber 38). Name the card; a good candidate to fold into the
         * card text where a channel has no card title (WhatsApp).
         */
        title?: string;
      }

      export namespace Card {
        export interface Button {
          /**
           * Aliases: Button label. Group: Buttons and suggested replies. Usage: Map it to
           * the button's text. Name the action; never remove it, and shorten it to the
           * channel's limit (25 on WhatsApp and RCS, 30 on Viber).
           */
          label: string;

          /**
           * Aliases: Quick reply, Suggested reply, Callback (reply); URL button, Open URL,
           * Mini App, Web app (url); Phone number, Dial (call); Copy code, Copy-text, Coupon
           * code (copyCode); Share location, Request location (shareLocation); View location
           * (viewLocation); Create calendar event (calendar); WhatsApp Flow (flow). Group:
           * Buttons and suggested replies. Usage: Read it to pick the channel's button kind.
           * Do the right thing on tap; drop the button where a channel lacks the kind.
           */
          type:
            | 'reply'
            | 'url'
            | 'call'
            | 'copyCode'
            | 'shareLocation'
            | 'viewLocation'
            | 'calendar'
            | 'flow';

          /**
           * Aliases: Code. Group: Buttons and suggested replies. Usage: Map it to the code a
           * copyCode button copies (WhatsApp up to 20 characters). Put the code on the
           * clipboard; required for copyCode.
           */
          code?: string;

          /**
           * Aliases: Calendar event. Group: Buttons and suggested replies. Usage: Map it to
           * the event an RCS create-calendar-event action adds. Save the event to the
           * recipient's calendar; required for calendar.
           */
          event?: Button.Event;

          /**
           * Aliases: Flow ID. Group: Buttons and suggested replies. Usage: Map it to the
           * flow_id of a WhatsApp FLOW button: the id WhatsApp Manager shows for a Flow
           * published on the WhatsApp account that sends the template. Open the Flow;
           * required for flow. Only WhatsApp shows a flow button; drop it on every other
           * channel.
           */
          flowId?: string;

          location?: Button.Location;

          /**
           * Aliases: Webview (webview). Group: Buttons and suggested replies. Usage: Map it
           * to the RCS browser or webview choice, or a Telegram Mini App for webview. Open
           * the page in a browser or inside the chat; where a channel opens a browser only,
           * a good candidate to remove.
           */
          open?: 'browser' | 'webview';

          /**
           * Aliases: Postback data, Callback data. Group: Buttons and suggested replies.
           * Usage: Send it back when a reply button is tapped (RCS up to 2,048 characters;
           * Telegram 1–64 bytes). Tell the replies apart; where a channel sends back the
           * label only, a good candidate to remove.
           */
          payload?: string;

          /**
           * Aliases: Number. Group: Buttons and suggested replies. Usage: Map it to the
           * number a call button dials (WhatsApp 20 characters). Start a phone call;
           * required for call.
           */
          phone?: string;

          /**
           * Aliases: Webview mode. Group: Buttons and suggested replies. Usage: Map it to
           * the RCS webview mode. Size the in-chat page; drop it on every other channel.
           */
          size?: 'full' | 'half' | 'tall';

          /**
           * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
           * address a url button opens (WhatsApp up to 2,000 characters with 1 variable at
           * the end; Viber 1,000). Open the page; required for url.
           */
          url?: unknown;
        }

        export namespace Button {
          /**
           * Aliases: Calendar event. Group: Buttons and suggested replies. Usage: Map it to
           * the event an RCS create-calendar-event action adds. Save the event to the
           * recipient's calendar; required for calendar.
           */
          export interface Event {
            /**
             * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
             * event's end time. Place the event in the calendar; never remove it.
             */
            end: string;

            /**
             * Aliases: none. Group: Buttons and suggested replies. Usage: Map it to the
             * event's start time. Place the event in the calendar; never remove it.
             */
            start: string;

            /**
             * Aliases: Event title. Group: Buttons and suggested replies. Usage: Map it to the
             * event title (RCS up to 100 characters). Name the event; never remove it.
             */
            title: string;

            /**
             * Aliases: Event description. Group: Buttons and suggested replies. Usage: Map it
             * to the event description (RCS up to 500 characters). Describe the event; a good
             * candidate to remove when space is short.
             */
            body?: string;
          }

          export interface Location {
            /**
             * Aliases: none. Group: Location and contact. Usage: Map it to the location's
             * latitude. Place the pin; never remove it. May be a variable ({{name}}) filled
             * with a number per send.
             */
            latitude: number | string;

            /**
             * Aliases: none. Group: Location and contact. Usage: Map it to the location's
             * longitude. Place the pin; never remove it. May be a variable ({{name}}) filled
             * with a number per send.
             */
            longitude: number | string;

            /**
             * Aliases: Venue address. Group: Location and contact. Usage: Map it to the
             * place's address (a Telegram venue's address). Describe where the place is; drop
             * it where a channel shows the pin only.
             */
            address?: string;

            /**
             * Aliases: Place name, Venue title. Group: Location and contact. Usage: Map it to
             * the place's name (a Telegram venue's title). Name the place; drop it where a
             * channel shows the pin only.
             */
            name?: string;
          }
        }

        export interface Media {
          /**
           * Aliases: Picture, Photos (image); File (document); GIF (animation); Voice note
           * (voice). Group: Media attachments. Usage: Read it to pick the channel's media
           * kind. Show the file the right way; where a channel lacks the kind, fall back
           * (voice and videoNote to audio and video, livePhoto to image, animation to video)
           * or drop the item.
           */
          type:
            | 'image'
            | 'video'
            | 'audio'
            | 'document'
            | 'animation'
            | 'sticker'
            | 'voice'
            | 'videoNote'
            | 'livePhoto';

          /**
           * Aliases: Media URL. Group: Media attachments. Usage: Read it to fetch or upload
           * the file for the channel. Point to the file; never remove it. May be a variable
           * alone ({{name}}) or contain variables, filled per send, so an approved template
           * can send a different file each time.
           */
          url: unknown | string;

          /**
           * Aliases: Thumbnail. Group: Media attachments. Usage: Map it to the RCS thumbnail
           * or the Viber video thumbnail. Show a preview while the file loads; drop it where
           * a channel makes its own.
           */
          thumbnail?: string;
        }
      }
    }

    export interface Contact {
      /**
       * Aliases: none. Group: Location and contact. Usage: Map it to the contact card's
       * name. Name the contact; never remove it.
       */
      name: string;

      /**
       * Aliases: none. Group: Location and contact. Usage: Map it to the contact card's
       * phone number. Let the recipient save or call the number; keep it where the
       * channel's card takes one.
       */
      phone?: string;
    }

    /**
     * Aliases: Link preview, Rich link, URL message. Group: Other message types.
     * Usage: Map it to an RCS link preview, an Apple rich link or a Viber URL message.
     * Show a web page as a tappable preview; elsewhere a good candidate to simplify
     * into the URL in the body.
     */
    export interface Link {
      /**
       * Aliases: none. Group: Other message types. Usage: Map it to the previewed page's
       * address. Open the page; never remove it.
       */
      url: string;
    }

    /**
     * Aliases: List message, List picker. Group: Lists and pickers. Usage: Map it to
     * the Viber list message or the Apple list picker; the body is the list's prompt.
     * Let the recipient pick from a menu; elsewhere a good candidate to simplify into
     * reply buttons or numbered lines in the body.
     */
    export interface List {
      /**
       * Aliases: Sections. Group: Lists and pickers. Usage: Map each item to an Apple
       * list picker section; Viber takes one section. Group the options; merge them into
       * one section where a channel has no sections.
       */
      sections: Array<List.Section>;
    }

    export namespace List {
      export interface Section {
        /**
         * Aliases: Selectable replies, Items. Group: Lists and pickers. Usage: Map each
         * item to one list option. Show the options to pick from; past a channel's count
         * (Viber 2–5), drop the last items.
         */
        items: Array<Section.Item>;

        /**
         * Aliases: Multi-select. Group: Lists and pickers. Usage: Map it to the Apple
         * per-section multi-select flag. Let the recipient pick more than one option;
         * where a channel allows one pick only, a good candidate to remove.
         */
        multiple?: boolean;

        /**
         * Aliases: Section title. Group: Lists and pickers. Usage: Map it to the Apple
         * list picker section title. Name a group of options; drop it where a channel has
         * no sections.
         */
        title?: string;
      }

      export namespace Section {
        export interface Item {
          /**
           * Aliases: none. Group: Lists and pickers. Usage: Send it back as the answer when
           * the option is picked. Keep it on every channel that has lists.
           */
          id: string;

          /**
           * Aliases: Item title. Group: Lists and pickers. Usage: Map it to the option's
           * text. Name the option; never remove it.
           */
          title: string;

          /**
           * Aliases: Item image. Group: Lists and pickers. Usage: Map it to the Apple list
           * picker item image (60×60 pt, 180 px @3x). Show a picture beside the option; drop
           * it on Viber.
           */
          image?: string;

          /**
           * Aliases: Item subtitle. Group: Lists and pickers. Usage: Map it to the WhatsApp
           * list row description (72 characters) or the Apple list picker item subtitle. Add
           * a second line to the option; drop it on Viber.
           */
          subtitle?: string;
        }
      }
    }

    export interface Location {
      /**
       * Aliases: none. Group: Location and contact. Usage: Map it to the location's
       * latitude. Place the pin; never remove it. May be a variable ({{name}}) filled
       * with a number per send.
       */
      latitude: number | string;

      /**
       * Aliases: none. Group: Location and contact. Usage: Map it to the location's
       * longitude. Place the pin; never remove it. May be a variable ({{name}}) filled
       * with a number per send.
       */
      longitude: number | string;

      /**
       * Aliases: Venue address. Group: Location and contact. Usage: Map it to the
       * place's address (a Telegram venue's address). Describe where the place is; drop
       * it where a channel shows the pin only.
       */
      address?: string;

      /**
       * Aliases: Place name, Venue title. Group: Location and contact. Usage: Map it to
       * the place's name (a Telegram venue's title). Name the place; drop it where a
       * channel shows the pin only.
       */
      name?: string;
    }

    export interface Media {
      /**
       * Aliases: Picture, Photos (image); File (document); GIF (animation); Voice note
       * (voice). Group: Media attachments. Usage: Read it to pick the channel's media
       * kind. Show the file the right way; where a channel lacks the kind, fall back
       * (voice and videoNote to audio and video, livePhoto to image, animation to video)
       * or drop the item.
       */
      type:
        | 'image'
        | 'video'
        | 'audio'
        | 'document'
        | 'animation'
        | 'sticker'
        | 'voice'
        | 'videoNote'
        | 'livePhoto';

      /**
       * Aliases: Media URL. Group: Media attachments. Usage: Read it to fetch or upload
       * the file for the channel. Point to the file; never remove it. May be a variable
       * alone ({{name}}) or contain variables, filled per send, so an approved template
       * can send a different file each time.
       */
      url: unknown | string;

      /**
       * Aliases: Thumbnail. Group: Media attachments. Usage: Map it to the RCS thumbnail
       * or the Viber video thumbnail. Show a preview while the file loads; drop it where
       * a channel makes its own.
       */
      thumbnail?: string;
    }

    /**
     * Aliases: Limited-time offer. Group: Commerce and offers. Usage: Map it to the
     * WhatsApp limited-time offer's expiry date and countdown timer; elsewhere write
     * the expiry as a date in the body. Show how long an offer lasts; elsewhere a good
     * candidate to simplify into a date in the body.
     */
    export interface Offer {
      /**
       * Aliases: Countdown timer. Group: Commerce and offers. Usage: Map it to the
       * offer's countdown timer (WhatsApp's has_expiration). Show the time left; false
       * shows no expiry, and an offer without a countdown may leave out expiry.
       */
      countdown?: boolean;

      /**
       * Aliases: Expiry date. Group: Commerce and offers. Usage: Map it to the offer's
       * expiry date. Say when the offer ends. May be a variable ({{name}}) filled with
       * an ISO 8601 date-time per send. Required unless countdown is false.
       */
      expiry?: unknown | string;
    }

    /**
     * Aliases: Message template, Templates. Group: Approved templates and free-form
     * messages. Usage: Map it to the channel's template object where one exists
     * (WhatsApp; Viber in Russia, Ukraine and Belarus) to submit for approval;
     * free-form channels read only its variables. Leave it out for a free-form
     * message.
     */
    export interface Template {
      /**
       * Aliases: Template category. Group: Approved templates and free-form messages.
       * Usage: Map it to the template category for review, and check category-only
       * features against it (a carousel is marketing only; a location header is utility
       * and marketing only). Drop it on free-form channels.
       */
      category?: 'marketing' | 'utility' | 'authentication';

      /**
       * Aliases: Template name. Group: Approved templates and free-form messages. Usage:
       * Map it to the template name when submitting for approval. Not used on free-form
       * channels; drop it there.
       */
      name?: string;

      /**
       * Aliases: Variables. Group: Approved templates and free-form messages. Usage:
       * Read it to find each {{name}} in the text and its example value; send the
       * examples for template review and fill the real values at send time. Keep it on
       * every channel that sends personalized text.
       */
      variables?: { [key: string]: Template.Variables };
    }

    export namespace Template {
      export interface Variables {
        /**
         * Aliases: Sample value. Group: Approved templates and free-form messages. Usage:
         * Send it as the variable's sample for template review, and show it in previews.
         * Not needed on free-form channels.
         */
        example: string;

        /**
         * Aliases: Fallback value, Saved value. Group: Approved templates and free-form
         * messages. Usage: Fill the variable with it when a send gives no value, so the
         * variable is optional; a send that gives one overrides it. Leave it out to make
         * every send give a value.
         */
        default?: string;

        /**
         * Aliases: Format, Validation, Regex. Group: Approved templates and free-form
         * messages. Usage: Refuse a send whose value for the variable does not match this
         * regular expression, which is not anchored: write ^ and $ to match the whole
         * value. The example and the default must match it. Only for a variable standing
         * for text; a file's address, a coordinate or a date-time has its own format.
         */
        pattern?: string;
      }
    }
  }
}

export interface TemplateListParams extends TemplatesPageParams {
  /**
   * Query param: Optional category filter: MARKETING, UTILITY, AUTHENTICATION
   */
  category?: string | null;

  /**
   * Query param: Accepted and ignored. It used to filter on the welcome-playground
   * marker inside a template's LOB details; that filter is gone and nothing reads
   * this value, so sending it neither narrows nor widens the result. Retained only
   * so a client still passing is_welcome_playground keeps binding instead of the
   * request shape changing under it.
   */
  is_welcome_playground?: boolean | null;

  /**
   * Query param: Optional search term for filtering templates
   */
  search?: string | null;

  /**
   * Query param: Optional status filter: APPROVED, PENDING, REJECTED
   */
  status?: string | null;

  /**
   * Header param: An organization can select one of its profiles. The caller's own
   * UUID leaves scope unchanged. A profile key cannot select another account.
   */
  'x-profile-id'?: string;
}

export interface TemplateDeleteParams {
  /**
   * Body param: Whether to also delete the template from WhatsApp/Meta (optional,
   * defaults to false)
   */
  delete_from_meta?: boolean | null;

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

export declare namespace Templates {
  export {
    type APIResponseOfTemplatesList as APIResponseOfTemplatesList,
    type APIResponseTemplate as APIResponseTemplate,
    type AuthenticationConfig as AuthenticationConfig,
    type Template as Template,
    type TemplateBody as TemplateBody,
    type TemplateBodyContent as TemplateBodyContent,
    type TemplateButton as TemplateButton,
    type TemplateButtonProps as TemplateButtonProps,
    type TemplateDefinition as TemplateDefinition,
    type TemplateFooter as TemplateFooter,
    type TemplateHeader as TemplateHeader,
    type TemplateHeaderLocation as TemplateHeaderLocation,
    type TemplateMediaItem as TemplateMediaItem,
    type TemplateMmsBodyContent as TemplateMmsBodyContent,
    type TemplateRef as TemplateRef,
    type TemplateVariable as TemplateVariable,
    type TemplateVariableProps as TemplateVariableProps,
    type TemplatesList as TemplatesList,
    type TemplatesListTemplatesTemplatesPage as TemplatesListTemplatesTemplatesPage,
    type TemplateCreateParams as TemplateCreateParams,
    type TemplateRetrieveParams as TemplateRetrieveParams,
    type TemplateUpdateParams as TemplateUpdateParams,
    type TemplateListParams as TemplateListParams,
    type TemplateDeleteParams as TemplateDeleteParams,
  };
}
