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
   * `PUT /v3/templates/{id}`.
   *
   * @example
   * ```ts
   * const apiResponseTemplate = await client.templates.create();
   * ```
   */
  create(params: TemplateCreateParams, options?: RequestOptions): APIPromise<APIResponseTemplate> {
    const { 'Idempotency-Key': idempotencyKey, 'x-profile-id': xProfileID, ...body } = params
    return this._client.post('/v3/templates', { body, ...options, headers: buildHeaders([{...(idempotencyKey != null ? { 'Idempotency-Key': idempotencyKey } : undefined), ...(xProfileID != null ? { 'x-profile-id': xProfileID } : undefined)}, options?.headers]) });
  }

  /**
   * Retrieves a specific template by its ID. Returns template details including
   * name, category, language, status, and definition.
   *
   * @example
   * ```ts
   * const apiResponseTemplate = await client.templates.retrieve(
   *   '7ba7b820-9dad-11d1-80b4-00c04fd430c8',
   * );
   * ```
   */
  retrieve(id: string, params: TemplateRetrieveParams | null | undefined = {}, options?: RequestOptions): APIPromise<APIResponseTemplate> {
    const { 'x-profile-id': xProfileID } = params ?? {}
    return this._client.get(path`/v3/templates/${id}`, { ...options, headers: buildHeaders([{...(xProfileID != null ? { 'x-profile-id': xProfileID } : undefined)}, options?.headers]) });
  }

  /**
   * Updates an existing template's name, category, language, definition, or submits
   * it for review. While the template is in review (status PENDING, or any channel
   * awaiting a verdict) its definition, category and language are frozen and a
   * resubmission is refused — those requests answer 409 CONFLICT_006. The display
   * name stays editable throughout.
   *
   * `definition`, `category` and `language` are editable only from status DRAFT,
   * REJECTED or APPROVED. An edit to any of them on a template in another state
   * (PAUSED, DISABLED or REVOKED) is refused with 400 VALIDATION_001 and the detail
   * "Template (except display name) cannot be updated unless it is in draft or
   * rejected status"; `name` stays editable in every state. `submit_for_review` on a
   * PAUSED, DISABLED or REVOKED template is accepted and answers 200, but opens no
   * review and does not move the status — only the reviewer can reinstate it.
   *
   * For legacy templates, save edits first and request review separately.
   * `submit_for_review: true` submits the stored version and can return 200 without
   * applying other edits. Changes to approved content take effect immediately.
   * Channels in re-review stop sending until approved again. A requested
   * AUTHENTICATION category becomes UTILITY when the new or retained definition has
   * a header.
   *
   * On content-format templates, `definition` or `submit_for_review` can return 409
   * CONFLICT*026. Protected onboarding templates can return 400 BUSINESS_030. Legacy
   * display names reserve the `sent*` prefix.
   *
   * @example
   * ```ts
   * const apiResponseTemplate = await client.templates.update(
   *   '7ba7b820-9dad-11d1-80b4-00c04fd430c8',
   * );
   * ```
   */
  update(id: string, params: TemplateUpdateParams, options?: RequestOptions): APIPromise<APIResponseTemplate> {
    const { 'Idempotency-Key': idempotencyKey, 'x-profile-id': xProfileID, ...body } = params
    return this._client.put(path`/v3/templates/${id}`, { body, ...options, headers: buildHeaders([{...(idempotencyKey != null ? { 'Idempotency-Key': idempotencyKey } : undefined), ...(xProfileID != null ? { 'x-profile-id': xProfileID } : undefined)}, options?.headers]) });
  }

  /**
   * Retrieves a paginated list of message templates for the authenticated customer.
   * Supports filtering by status, category, and search term.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const template of client.templates.list()) {
   *   // ...
   * }
   * ```
   */
  list(params: TemplateListParams | null | undefined = {}, options?: RequestOptions): PagePromise<TemplatesTemplatesPage, Template> {
    const { 'x-profile-id': xProfileID, ...query } = params ?? {}
    return this._client.getAPIList('/v3/templates', TemplatesPage<Template>, { query, ...options, headers: buildHeaders([{...(xProfileID != null ? { 'x-profile-id': xProfileID } : undefined)}, options?.headers]) });
  }

  /**
   * Soft-deletes a template and can remove its automatic profile copies. Protected
   * onboarding and required auto-reply templates return 400 BUSINESS_030.
   * `delete_from_meta: true` requests best-effort Meta cleanup, skipped for
   * non-imported drafts and previously deleted templates. A 204 confirms local
   * deletion only.
   *
   * @example
   * ```ts
   * await client.templates.delete(
   *   '7ba7b820-9dad-11d1-80b4-00c04fd430c8',
   * );
   * ```
   */
  delete(id: string, params: TemplateDeleteParams | null | undefined = {}, options?: RequestOptions): APIPromise<void> {
    const { 'x-profile-id': xProfileID, ...body } = params ?? {}
    return this._client.delete(path`/v3/templates/${id}`, { body, ...options, headers: buildHeaders([{Accept: '*/*', ...(xProfileID != null ? { 'x-profile-id': xProfileID } : undefined)}, options?.headers]) });
  }
}

export type TemplatesTemplatesPage = TemplatesPage<Template>

/**
 * Standard API response envelope for all v3 endpoints
 */
export interface APIResponseOfTemplatesList {
  /**
   * The response data (null if error)
   */
  data?: TemplatesList | unknown | null;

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

/**
 * Standard API response envelope for all v3 endpoints
 */
export interface APIResponseTemplate {
  /**
   * The response data (null if error)
   */
  data?: Template | unknown | null;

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
   * The template's content per channel, in the shape a create or an update takes, so
   * a caller can read what the template says before it sends it.
   */
  definition?: TemplateDefinition | unknown | null;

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
   * List and detail reads can return a newer version awaiting review (PENDING) or
   * rejected (REJECTED). Null otherwise, including on creation and update.
   */
  pending?: Template.SentDmServicesEndpointsCustomerApIv3TemplatesResponsesTemplatePendingVersionResponse | unknown | null;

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
   * stays APPROVED and keeps sending its approved content, and the edit is described
   * by pending.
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
   * An edit of a template that is not what the template sends yet.
   */
  export interface SentDmServicesEndpointsCustomerApIv3TemplatesResponsesTemplatePendingVersionResponse {
    /**
     * Why it was rejected
     */
    reason?: string | null;

    /**
     * PENDING while it is in review, REJECTED once it was rejected
     */
    status?: string;

    /**
     * The edit's version number
     */
    version?: number;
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
   * MMS-specific content — subject, text and attachments.
   *
   * Like Rcs, an override that cannot stand on its own: a template still needs a
   * MultiChannel body or the Sms + Whatsapp pair to be deliverable at all. Without
   * this slot MMS renders the shared or SMS body, so it is only needed for
   * MMS-specific copy, a subject or attachments. When present it replaces that body
   * on MMS rather than adding to it.
   */
  mms?: TemplateBody.Template | TemplateBody.Media | unknown | null;

  /**
   * The shared body, used for every channel. One half of the choice described above.
   */
  multiChannel?: TemplateBody.TemplatesTemplateBodyContent | TemplateBody.Template | null;

  /**
   * RCS-specific copy that overrides the chosen strategy for RCS only. The one true
   * override: optional on top of either strategy, but it cannot be the only body
   * present. Its length cap is the higher one described on Template.
   */
  rcs?: TemplateBody.TemplatesTemplateBodyContent | TemplateBody.Template | null;

  /**
   * The SMS body. It does not override multiChannel, it replaces it.
   */
  sms?: TemplateBody.TemplatesTemplateBodyContent | TemplateBody.Template | null;

  /**
   * The WhatsApp body. It does not override multiChannel, it replaces it.
   */
  whatsapp?: TemplateBody.TemplatesTemplateBodyContent | TemplateBody.Template | null;
}

export namespace TemplateBody {
  export interface Template {
    template: string;
  }

  export interface Media {
    media: Array<unknown>;
  }

  export interface TemplatesTemplateBodyContent extends TemplatesAPI.TemplateBodyContent {
    template: string;
  }

  export interface Template {
    template: string;
  }

  export interface TemplatesTemplateBodyContent extends TemplatesAPI.TemplateBodyContent {
    template: string;
  }

  export interface Template {
    template: string;
  }

  export interface TemplatesTemplateBodyContent extends TemplatesAPI.TemplateBodyContent {
    template: string;
  }

  export interface Template {
    template: string;
  }

  export interface TemplatesTemplateBodyContent extends TemplatesAPI.TemplateBodyContent {
    template: string;
  }

  export interface Template {
    template: string;
  }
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
  template?: string;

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
export type TemplateButton = TemplateButton.UnionMember0 | TemplateButton.UnionMember1 | TemplateButton.UnionMember2 | TemplateButton.UnionMember3 | TemplateButton.UnionMember4 | TemplateButton.UnionMember5

export namespace TemplateButton {
  export interface UnionMember0 {
    props: unknown;

    type: 'QUICK_REPLY';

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

  export interface UnionMember1 {
    props: unknown;

    type: 'PHONE_NUMBER';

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

  export interface UnionMember2 {
    props: unknown;

    type: 'COPY_CODE';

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

  export interface UnionMember3 {
    props: unknown;

    type: 'VOICE_CALL';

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

  export interface UnionMember4 {
    props: unknown;

    type: 'OTP';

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

  export interface UnionMember5 {
    props: UnionMember5.URLType | UnionMember5.UnionMember1;

    type: 'URL';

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

  export namespace UnionMember5 {
    export interface URLType {
      urlType: 'static';
    }

    export interface UnionMember1 {
      variables: Array<unknown>;

      url?: string;

      urlType?: 'dynamic';
    }
  }
}

export interface TemplateButtonProps {
  activeFor?: number;

  autofillText?: string | null;

  countryCode?: string;

  offerCode?: string;

  otpType?: string | null;

  packageName?: string | null;

  phoneNumber?: string;

  quickReplyType?: 'custom' | 'pre-configured';

  signatureHash?: string | null;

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
  text?: string;

  /**
   * Static URLs have no variables. A dynamic URL ends in its single variable
   * placeholder.
   */
  url?: string;

  urlType?: 'static' | 'dynamic';

  /**
   * Variables embedded in a dynamic URL button (only when UrlType = dynamic). Count
   * is capped by TemplateContentLimits.MaxUrlButtonVariables; the placeholder must
   * appear at the end of Url (validated in TemplateDefinitionValidator).
   */
  variables?: Array<TemplateVariable>;
}

/**
 * Complete definition of a message template including header, body, footer, and
 * buttons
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
   * Configuration specific to AUTHENTICATION category templates (optional)
   */
  authenticationConfig?: AuthenticationConfig | unknown | null;

  /**
   * Optional list of interactive buttons (e.g., quick replies, URLs, phone numbers)
   */
  buttons?: Array<TemplateButton> | null;

  /**
   * The version of the template definition format
   */
  definitionVersion?: string | null;

  /**
   * Optional template footer with optional variables
   */
  footer?: TemplateFooter | unknown | null;

  /**
   * Optional template header with optional variables
   */
  header?: TemplateHeader | unknown | null;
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
   * Omit or pass an empty list. Footers do not support variables.
   */
  variables?: Array<TemplateVariable> | null;
}

/**
 * Header section of a message template
 */
export interface TemplateHeader {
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
   * Request-only, location headers only. Normalized into the four reserved
   * LocationVariableNames variables and cleared, for the same reason as ExampleUrl.
   */
  location?: TemplateHeaderLocation | unknown | null;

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
   * The header template text with optional variable placeholders (e.g., "Welcome to
   * {{0:variable}}")
   */
  template?: string;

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
   * List of variables used in the header template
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
   * Public HTTPS URL with a DNS hostname. IP literals are refused.
   */
  url: string;

  /**
   * Optional, case-insensitive: image, video, document or contact.
   */
  mediaType?: 'image' | 'video' | 'document' | 'contact' | null;
}

export interface TemplateMmsBodyContent extends TemplateBodyContent {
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
   * Up to 100 characters after normalization. A UUID must be supplied as id.
   */
  slug?: string | null;
}

export type TemplateVariable = TemplateVariable.UnionMember0 | TemplateVariable.UnionMember1 | TemplateVariable.UnionMember2

export namespace TemplateVariable {
  export interface UnionMember0 {
    props: unknown;

    type: 'variable';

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

    /**
     * The variable's name, and the key callers use for it in a send request's
     * parameters object. Must start with a letter and hold only letters, digits and
     * underscores.
     */
    name?: string;
  }

  export interface UnionMember1 {
    props: unknown;

    type: 'link';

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

    /**
     * The variable's name, and the key callers use for it in a send request's
     * parameters object. Must start with a letter and hold only letters, digits and
     * underscores.
     */
    name?: string;
  }

  export interface UnionMember2 {
    props: unknown;

    type: 'media';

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

    /**
     * The variable's name, and the key callers use for it in a send request's
     * parameters object. Must start with a letter and hold only letters, digits and
     * underscores.
     */
    name?: string;
  }
}

export interface TemplateVariableProps {
  alt?: string | null;

  /**
   * Media format. A header media slot can supply a sample without a static URL.
   */
  mediaType?: string;

  regex?: string | null;

  /**
   * Example value substituted into the template when previewing it and when
   * submitting it to Meta for review. Free text by nature, so the converter accepts
   * a JSON number or boolean here and normalizes it — see
   * JsonScalarToStringConverter for why — and guarantees it is always serialized
   * back out as a JSON string.
   */
  sample?: string;

  shortUrl?: string | null;

  url?: string;

  variableType?: 'text' | 'link' | 'image' | 'file';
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
  templates?: Array<Template>;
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
   * auto-detected if not provided)
   */
  category?: 'MARKETING' | 'UTILITY' | 'AUTHENTICATION' | null;

  /**
   * Body param: Reserved after trimming, ignoring case: from-org-template,
   * from-inherited-template, from-agent and from-mcp.
   */
  creation_source?: string | null;

  /**
   * Body param: Complete definition of a message template including header, body,
   * footer, and buttons
   */
  definition?: TemplateDefinition;

  /**
   * Body param: Template language code (e.g., en_US) (optional, auto-detected if not
   * provided)
   */
  language?: string | null;

  /**
   * Body param: Template display name (optional). When omitted or blank, a name is
   * generated from the template's content. It can be changed afterwards with PUT
   * /v3/templates/{id}.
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

export interface TemplateRetrieveParams {
  /**
   * An organization can select one of its profiles. The caller's own UUID leaves
   * scope unchanged. A profile key cannot select another account.
   */
  'x-profile-id'?: string;
}

export interface TemplateUpdateParams {
  /**
   * Body param: Template category: MARKETING, UTILITY, AUTHENTICATION
   */
  category?: 'MARKETING' | 'UTILITY' | 'AUTHENTICATION' | null;

  /**
   * Body param: Template definition including header, body, footer, and buttons
   */
  definition?: TemplateDefinition | unknown | null;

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
    type TemplatesTemplatesPage as TemplatesTemplatesPage,
    type TemplateCreateParams as TemplateCreateParams,
    type TemplateRetrieveParams as TemplateRetrieveParams,
    type TemplateUpdateParams as TemplateUpdateParams,
    type TemplateListParams as TemplateListParams,
    type TemplateDeleteParams as TemplateDeleteParams
  };
}
