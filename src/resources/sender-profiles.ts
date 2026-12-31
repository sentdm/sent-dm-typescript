// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as WebhooksAPI from './webhooks';
import * as ChannelsAPI from './channels/channels';
import * as RcsAPI from './channels/rcs';
import * as SMSAPI from './channels/sms/sms';
import { APIPromise } from '../core/api-promise';
import { PagePromise, SenderProfilesPage, type SenderProfilesPageParams } from '../core/pagination';
import { buildHeaders } from '../internal/headers';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

/**
 * Your customers, each sending as itself.
 *
 * A sender profile is a tenant of yours: it has its own API key, its own balance, and can have its own identity and senders — so your customers send under their own brand and never see Sent. Depth is one; a profile cannot create profiles.
 *
 * **Everything is inherited unless the profile owns it.** `{ "name": "…" }` alone gives you a usable profile immediately, running on your identity, your inbox and your billing. Supply a capability's fields and the profile owns that one instead.
 *
 * **A sender is the exception.** A brand and a campaign can be inherited; a number cannot. A profile either has a sender of its own or reaches only the countries Sent runs a shared route for, and the US is not one of them.
 *
 * To act for a profile on any other resource, send `x-profile-id` with your organization key rather than looking for a parallel set of endpoints.
 */
export class SenderProfiles extends APIResource {
  /**
   * Creates a sender profile under your organization. A profile is a customer of
   * yours: it sends under its own or your identity, and your customers never see
   * Sent.
   *
   * ## The minimum
   *
   * `{ "name": "Example Retail", "short_name": "Example" }`. `short_name` is the SMS
   * sender id and is required. Inbox and opt-out list come from your organization.
   * This minimal request creates a profile without a brand or campaign. Billing
   * defaults to the profile's own balance, with your organization covering what it
   * cannot.
   *
   * A profile cannot inherit a phone number. It either has its own sender in
   * `channels.sms` or reaches only the countries Sent runs a shared route for. The
   * US has none: without a `TEN_DLC` number of its own, a profile's SMS to US
   * numbers ends as `FAILED` with `DELIVERY_003`.
   *
   * ## Saying what a profile owns
   *
   * Every capability is one of three things, and there is no flag per state:
   *
   * - **Its own** — supply the capability's fields. Data is what owning looks like.
   * - **The organization's** — `{ "inherit": true }`, with nothing else.
   * - **None** — omit the block.
   *
   * There is no `"inherit": false` that also carries no data. A second way to say
   * the same thing would let a request contradict itself.
   *
   * Inheriting needs no id. A customer has exactly one brand, so `brand` resolves
   * without one.
   *
   * For US `TEN_DLC`, you must include `compliance.brand`. Supply the business
   * identity or send `{"inherit":true}` to use your organization's brand. Put the
   * profile's own campaign fields in `compliance.campaign`. To inherit both the
   * brand and campaigns, send `{"inherit":true}` in each object. Omitting
   * `compliance.brand` or inheriting a campaign with the profile's own brand returns
   * `400`.
   *
   * `channels.sms` is the market the profile starts in — one `country` and
   * `number_type`. It decides what else this call asks for: the compliance catalog
   * is keyed on that pair, and it determines which fields `brand` accepts and what
   * `compliance` answers for.
   *
   * **Several numbers in that market**: `channels.sms.numbers` lists them, one entry
   * per area code, e.g. `[{"area_code": "212", "quantity": 2}, {"quantity": 1}]` for
   * two in 212 and one in any area code. `quantity` defaults to 1, an entry without
   * `area_code` means any area code, and the total is at most 49. For US `TEN_DLC`,
   * the requested numbers belong to the campaign in `compliance.campaign` and are
   * assigned when it is approved. A profile inheriting your organization's campaign
   * keeps one number. Every number is listed in `channels.sms[].numbers` with its
   * area code and status.
   *
   * A profile is a tenant, not a market, so it can go on to send in several — but
   * through `POST /v3/channels/sms` with the `x-profile-id` header, one market and
   * its compliance at a time. Reads return every market as `channels.sms[]`, so the
   * read shape is a list even where this one is not.
   *
   * ## Use cases and volume
   *
   * For a new campaign, send `volume` as the expected number of messages per day.
   * Use a positive whole number in a string, e.g. `"1000"`. Below 2000 messages per
   * day, the campaign registers as `LOW_VOLUME`. At or above that threshold, the
   * standard tier applies: one use case registers directly and several register as
   * `MIXED`. Sent derives `LOW_VOLUME` and `MIXED` and rejects both as `use_case`
   * values. Submission to The Campaign Registry (TCR) locks the tier. Sole
   * proprietor brands pay a fixed campaign fee regardless of volume.
   *
   * Supply one to five entries in `use_cases`, each with at least one
   * `sample_messages` entry and at most 5 samples across the campaign. A standard
   * campaign with one use case needs at least two samples. If you choose `M2M`, the
   * campaign must be standard and `M2M` must be its only use case.
   *
   * ## Compliance
   *
   * Call `GET /v3/channels/sms/{country}/compliance` before choosing a sender. Find
   * the sender type in `data.number_types` and check its fields, options and
   * documents. Profile creation can provision `LOCAL`, `TEN_DLC` (also `10DLC`) and
   * `ALPHANUMERIC` where available. `MOBILE`, `TOLL_FREE` and `SHORT_CODE` return
   * `422`.
   *
   * In the response, look for the profile's brand, campaigns and documents under
   * `data.compliance`. Check each SMS market's status in `data.channels.sms`.
   *
   * ## Uploading documents
   *
   * Send `application/json` for everything except a market that pre-registers a
   * sender with supporting documents. For those, send `multipart/form-data` instead:
   * put this entire document — unchanged — in a single field named `profile`, and
   * attach each file under a field named after the compliance key it satisfies.
   * Individual form fields per property are not read; the payload is always the one
   * `profile` field.
   *
   * A pre-registration market has no `brand` and no `campaign` — those are asked for
   * only where a regime registers one — so its `compliance` carries nothing at all,
   * and the documents are the request. Use synthetic files. The example simulates
   * creation. Only set sandbox to false after approving a live registration.
   *
   * ```bash
   * curl -X POST https://api.sent.dm/v3/sender-profiles \
   *   -H 'x-api-key: YOUR_SECRET_TOKEN' \
   *   -F 'profile={
   *         "sandbox": true,
   *         "name": "Example Retail",
   *         "short_name": "EXAMPLE",
   *         "channels": {
   *           "sms": {
   *             "country": "XK",
   *             "number_type": "ALPHANUMERIC",
   *             "sender_value": "EXAMPLE"
   *           }
   *         }
   *       }' \
   *   -F 'business_registration=@registration.pdf' \
   *   -F 'letter_of_authorization=@loa.pdf'
   * ```
   *
   * `business_registration` and `letter_of_authorization` are illustrative. The real
   * field names are the document keys for the selected sender type in
   * `GET /v3/channels/sms/{country}/compliance`.
   *
   * A document has no JSON form, so naming one in `compliance` is refused with `400`
   * rather than ignored: accepting it would report the requirement as satisfied
   * while no file was ever stored.
   *
   * ## WhatsApp and RCS
   *
   * Neither can be inherited, so neither takes an `inherit`: the profile's WhatsApp
   * account and RCS agent are its own or it has none. Sharing your organization's
   * would share its inbox and its throughput, which makes the two indistinguishable
   * to a recipient.
   *
   * `channels.whatsapp` names one of the accounts shared into your organization, and
   * takes the two identifiers nothing else can supply: `waba_id`, because your
   * organization holds one account per client, and `phone_number_id`, because naming
   * the account's number is what assigns it to the profile as the number it sends
   * from.
   *
   * Everything else is resolved from your organization — the Multi-Partner Solution
   * the account arrived through, the client business portfolio that owns it, the
   * access token and that token's expiry. None of them is accepted here: the first
   * two are Meta's answer about provenance, so a value you sent could assert a
   * partnership Meta disagrees with, and the token is minted per client business and
   * rotates roughly every sixty days.
   *
   * `phone_number_id` is optional. Omit it to connect the account now and settle the
   * number later — the channel reads as `ACTION_NEEDED` with `reason_code`
   * `CHANNEL_007`, and the profile's WhatsApp messages fail until a number is named.
   * They do not fall back to your organization's account.
   * `POST /v3/channels/whatsapp` connects an account to an existing profile and
   * resolves the same fields the same way.
   *
   * An account of its own needs a sender of its own, so `channels.whatsapp` requires
   * `channels.sms`. A profile sending SMS on your organization's sender shares that
   * inbox and opt-out list, and is not a separate tenant to give an account to —
   * asking is refused with `400`, before your organization is asked to resolve
   * anything.
   *
   * `channels.rcs` records the RCS agent. RCS (Rich Communication Services) is the
   * next-generation SMS standard built into Android — it lets you send branded
   * messages with images, buttons and read receipts over the carrier network, with
   * no app install required. Learn more in the
   * [Google RCS documentation](https://developers.google.com/business-communications/rcs-business-messaging).
   *
   * All fields on the agent form are required except `opt_in_screenshot_url`. The
   * full form must be submitted in one go so the carrier review has everything it
   * needs. A carrier approval no API call can trigger is arranged offline, so the
   * status reports `PROVISIONING` until it is.
   *
   * ## An agent
   *
   * `agent_template_id` (optional) names one of your organization's agent templates
   * (`GET /v3/agents/templates`). As soon as the profile exists, a draft agent is
   * made from it on the profile, and the answer's `agent_id` is that agent: give it
   * the profile's numbers and activate it through `/v3/agents` with the profile's
   * `x-profile-id`. The template is checked before the profile is made: one that is
   * not your organization's is a `404`, agents not enabled a `403`, and no profile
   * is made. Should the agent fail once the profile exists, the profile stands and
   * `agent_error` says why; make the agent with `POST /v3/agents` and `template_id`.
   *
   * ## Responses
   *
   * `201` when the profile is complete on return. `202` when something is still
   * provisioning. Check the channel status before sending. `409` when the WhatsApp
   * account supplied is already recorded (`RESOURCE_007`), or when the numbers asked
   * for would take your organization and its sender profiles past the most phone
   * numbers they may hold (`BUSINESS_038`); nothing is created either way. `400`
   * covers a wrong value as well as a missing one: a missing brand under `TEN_DLC`,
   * a brand or campaign inherited under `TEN_DLC` that your organization does not
   * have yet, an unknown compliance key, a bad type, a sender id the market does not
   * allow, a `waba_id` that is not one of the accounts shared into your
   * organization, or a WhatsApp account Meta rejects. `502` when Meta could not be
   * reached to verify the WhatsApp account; nothing was created, so retry.
   *
   * @example
   * ```ts
   * const apiResponseOfSenderProfile =
   *   await client.senderProfiles.create();
   * ```
   */
  create(
    params: SenderProfileCreateParams,
    options?: RequestOptions,
  ): APIPromise<APIResponseOfSenderProfile> {
    const { 'Idempotency-Key': idempotencyKey, ...body } = params;
    return this._client.post('/v3/sender-profiles', {
      body,
      ...options,
      headers: buildHeaders([
        { ...(idempotencyKey != null ? { 'Idempotency-Key': idempotencyKey } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * Reads one of your sender profiles.
   *
   * The document mirrors `POST /v3/sender-profiles`, with three differences that
   * follow from this being a read rather than a request.
   *
   * `channels.sms` is a **list**. Create takes the one market a profile starts in; a
   * profile can go on to send in several, and this reports all of them, each with
   * its own `status`.
   *
   * `compliance.brand` comes back **in full, with `inherit` saying whose it is**. On
   * a request `{ "inherit": true }` carries no data because there is nothing to
   * send; here it carries the data, because the point of a read is to say what the
   * profile actually sends under.
   *
   * `compliance.brand.vetting` is the brand's external vetting at The Campaign
   * Registry, read-only: `score` (0-100, the figure US carriers set 10DLC throughput
   * by), `status` (`PENDING`, `UNSCORE`, `ACTIVE`, `FAILED` or `EXPIRED`; carriers
   * read the score of an `ACTIVE` vet only), `vetted_at` and `expires_at`. It is
   * `null` while no vetting record is held for the brand, and `score` is `null` for
   * a vet that has none yet. A profile on your organization's brand reads your
   * organization's vetting.
   *
   * Read the brand, documents and `campaigns` array under the profile's `compliance`
   * object. Inherited campaigns can include a description, message flow and use
   * cases from the organization.
   *
   * `api_key` is **never** returned here. It is shown once, by create.
   *
   * A profile belonging to another organization reads as `404`, not `403`: saying
   * which of the two it is would confirm the id exists.
   *
   * @example
   * ```ts
   * const apiResponseOfSenderProfile =
   *   await client.senderProfiles.retrieve(
   *     '770e8400-e29b-41d4-a716-446655440002',
   *   );
   * ```
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<APIResponseOfSenderProfile> {
    return this._client.get(path`/v3/sender-profiles/${id}`, options);
  }

  /**
   * Changes a profile's own attributes: `name`, `short_name`, `description` and
   * `notifications` (who is emailed about the profile's events — `ORGANIZATION`,
   * `SENDER_PROFILE`, or `ORGANIZATION_AND_SENDER_PROFILE`).
   *
   * **Only those.** A profile's identity, its markets and its compliance each have a
   * sub-resource of their own, because each has its own validation and its own
   * external consequences — a brand change may need re-registering, a market change
   * provisions a sender. Folding them in here would give those fields two writers
   * and no way to say which one wins.
   *
   * Supply at least one change. Omitted fields keep their values. Only `description`
   * can be cleared with `null`. A supplied `name` must be nonblank and at most 200
   * characters. `notifications` cannot be cleared. `short_name` is the SMS sender
   * ID, so a supplied value must be 3–11 characters of letters, numbers and spaces
   * with at least one letter.
   *
   * Returns the profile as `GET /v3/sender-profiles/{id}` would, so the result of
   * the change needs no second call to see.
   *
   * @example
   * ```ts
   * const apiResponseOfSenderProfile =
   *   await client.senderProfiles.update(
   *     '770e8400-e29b-41d4-a716-446655440002',
   *   );
   * ```
   */
  update(
    id: string,
    params: SenderProfileUpdateParams,
    options?: RequestOptions,
  ): APIPromise<APIResponseOfSenderProfile> {
    const { 'Idempotency-Key': idempotencyKey, ...body } = params;
    return this._client.patch(path`/v3/sender-profiles/${id}`, {
      body,
      ...options,
      headers: buildHeaders([
        { ...(idempotencyKey != null ? { 'Idempotency-Key': idempotencyKey } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * Lists the sender profiles under your organization, newest first, paginated with
   * `page` and `page_size`.
   *
   * Each entry is the same document `GET /v3/sender-profiles/{id}` returns, with one
   * difference: **`compliance.documents` at the profile root is absent**. Working
   * out which documents a market holds means a catalog lookup and a document read
   * per market, and doing that for every profile on a page would turn one request
   * into dozens to answer a question you did not ask. Read a single profile for
   * that. Brand and campaign are still included when they exist.
   *
   * `compliance.documents` being **absent** is not the same as it being an **empty
   * list**. Absent means the documents were not fetched here; an empty list means
   * the profile holds none.
   *
   * `api_key` is never returned. It is shown once, by create.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const senderProfile of client.senderProfiles.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: SenderProfileListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<SenderProfilesSenderProfilesPage, SenderProfile> {
    return this._client.getAPIList('/v3/sender-profiles', SenderProfilesPage<SenderProfile>, {
      query,
      ...options,
    });
  }

  /**
   * To simulate deletion, use
   * `client.senderProfiles.delete(id, { body: { sandbox: true } })`. A top-level
   * `sandbox` option is ignored and the deletion is live.
   *
   * Deletes one of your sender profiles and returns `204`.
   *
   * The delete is **soft**: the profile stops being usable and stops appearing in
   * reads, and its message history is kept, because deleting a profile must not
   * delete the record of what it sent.
   *
   * ## What it releases
   *
   * Resource cleanup is best effort. Released numbers can be reassigned. A number
   * can stay assigned if cleanup fails. WhatsApp deregistration at Meta is attempted
   * only for the last live account using the number and can fail independently.
   *
   * To simulate deletion, send `sandbox: true` in a JSON body or use
   * `?sandbox=true`. True in either place checks profile ownership and skips
   * deletion and cleanup. A successful simulation returns `204` with
   * `X-Sandbox: true`. Omit both for a live deletion.
   *
   * A profile that only inherits from its organization holds nothing of its own and
   * releases nothing.
   *
   * ## When it is refused
   *
   * A number the profile holds that your **WhatsApp Business Account still carries**
   * refuses the delete with a `409 CONFLICT_012`, and nothing is deleted: it would
   * return to our shared inventory while Meta still routes WhatsApp to it, and the
   * next customer given it could not register it at all. Only you can take it off
   * the account — deregister **and** delete it in WhatsApp Manager, then try again.
   * A `409 CONFLICT_013` means we could not read the account, so we cannot tell
   * either way.
   *
   * @example
   * ```ts
   * await client.senderProfiles.delete(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  delete(id: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/v3/sender-profiles/${id}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }
}

export type SenderProfilesSenderProfilesPage = SenderProfilesPage<SenderProfile>;

/**
 * Standard API response envelope for all v3 endpoints
 */
export interface APIResponseOfSenderProfile {
  /**
   * A sender profile as the API reports it — the same document the create call
   * accepts, plus the read-only facts it cannot: each market's status and what it
   * still owes.
   *
   * No status at the profile, brand or campaign level. Brand and campaign are
   * identity, and identity has no lifecycle. What has one is the registration of a
   * sender in a market, and the approval of a channel — so status lives there, where
   * it says which specific thing is blocked rather than flattening several answers
   * into one.
   */
  data?: SenderProfile | null;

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
export interface APIResponseOfSenderProfilesList {
  /**
   * A paginated list of sender profiles.
   */
  data?: SenderProfilesList | null;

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
 * A sender profile as the API reports it — the same document the create call
 * accepts, plus the read-only facts it cannot: each market's status and what it
 * still owes.
 *
 * No status at the profile, brand or campaign level. Brand and campaign are
 * identity, and identity has no lifecycle. What has one is the registration of a
 * sender in a market, and the approval of a channel — so status lives there, where
 * it says which specific thing is blocked rather than flattening several answers
 * into one.
 */
export interface SenderProfile {
  id?: string;

  /**
   * Why no agent was made from agent_template_id, when the profile was created and
   * the agent could not be: the profile stands, and the agent can be made with POST
   * /v3/agents and template_id.
   */
  agent_error?: string | null;

  /**
   * The draft agent made from agent_template_id when the profile was created. Only
   * on that answer, and left out when none was asked for.
   */
  agent_id?: string | null;

  /**
   * The API key for this profile.
   *
   * Returned by create and by nothing else. It is shown once; a read that repeated
   * it would turn every profile list into a credential dump and put the key into any
   * log or cache that keeps a response body. The idempotency store keeps the
   * create's answer without it, so a replay omits it.
   *
   * Omitted rather than null on a read. A key field that is always present and
   * always empty suggests it could be populated, which is an invitation to populate
   * it; absent says there is nothing to look for. Doing it with a serializer
   * condition rather than a second response type keeps create and read on one shape,
   * which is what stops them drifting.
   */
  api_key?: string | null;

  /**
   * Who pays for a sender profile's traffic, as a read reports it.
   *
   * Its own type, field for field the same as BillingRequest. Same reason as the
   * brand: a response is not a request, whatever it carries.
   */
  billing?: SenderProfileBilling | null;

  /**
   * The channels a profile sends on. SMS is a list because a profile can send in
   * several markets; WhatsApp and RCS are single, because a profile has one business
   * account and one agent.
   */
  channels?: ChannelsAPI.ChannelsState | null;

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

  created_at?: string;

  description?: string | null;

  name?: string;

  /**
   * Who is notified about this profile's events: ORGANIZATION, SENDER_PROFILE, or
   * ORGANIZATION_AND_SENDER_PROFILE. Always present — a profile that never chose
   * reports as ORGANIZATION, the value a create would send to get the default
   * behaviour.
   */
  notifications?: string | null;

  organization_id?: string | null;

  short_name?: string | null;
}

/**
 * Who pays for a sender profile's traffic, as a read reports it.
 *
 * Its own type, field for field the same as BillingRequest. Same reason as the
 * brand: a response is not a request, whatever it carries.
 */
export interface SenderProfileBilling {
  /**
   * Whether the organization pays, rather than the profile.
   */
  inherit?: boolean;
}

/**
 * Who pays for what a sender profile sends.
 *
 * Ownership reads the same way as BrandRequest and CampaignRequest: inherit: true
 * is the organization paying; inherit: false (or an empty block) is the profile
 * paying for itself.
 *
 * An absent block is the one place billing differs from brand and campaign: a
 * profile still has to be paid for, so omitting billing stores
 * ProfileAndOrganizationBilling — the profile pays first and its organization
 * covers what the profile's balance cannot (see ResolveStored). { "name": "..." }
 * stays a complete request.
 *
 * Billing carries no fields of its own yet, so a profile paying for itself is {
 * "inherit": false } — or an empty block, which means the same. That is thinner
 * than brand and campaign, where supplying data is the act of owning; it becomes
 * ordinary the moment billing gains a contact or a payment method to carry.
 */
export interface SenderProfileBillingRequest {
  /**
   * Whether the parent organization pays. false is the profile paying for itself.
   */
  inherit?: boolean;
}

/**
 * The channels the profile sends on. Each is independently the profile's own or
 * absent — none can be inherited, so none carries a mode and presence is the whole
 * of the request.
 *
 * A profile can send SMS in several markets, but create takes one — the market it
 * starts in. Further markets are added through POST /v3/channels/sms with
 * x-profile-id, and a read returns them all as a list. Create stays singular
 * permanently rather than being a list that accepts one entry: the constraint is
 * in the type, and there is no later widening to break the contract.
 */
export interface SenderProfileChannels {
  /**
   * An empty object or an object with only null values defers setup. For a full
   * application supply every field except hosting_region, billing_category and
   * opt_in_screenshot_url. Supply nonblank text, a complete official address, HTTP
   * or HTTPS URLs and at least one sample message.
   */
  rcs?: SenderProfileRcs | null;

  /**
   * One SMS market a profile sends in — a country and a sender type.
   *
   * A profile may have several. It is a tenant, not a market: a business sending to
   * two countries is one customer of yours, and forcing it into two profiles would
   * give it two API keys, two inboxes and two contact lists for one business. The
   * platform already assumes many — CustomerChannelProviders is unique on (customer,
   * channel, iso, number).
   *
   * No mode: a sender is the profile's own or it has none. Listing a market is the
   * request for one.
   *
   * Also the discriminator for everything else: the compliance catalog is keyed on
   * (country, number type), and that pair decides which fields brand accepts and
   * what compliance is asked for.
   */
  sms?: SenderProfileSMS | null;

  /**
   * The profile's own WhatsApp Business Account, named by the two identifiers the
   * organization cannot answer for you.
   *
   * No mode: a profile's WABA is its own or it has none. Sharing the organization's
   * would mean sharing its inbox and its throughput, which makes the two
   * indistinguishable to a recipient — so inheriting is not offered rather than
   * refused.
   *
   * Everything derivable is derived. Whenever this block is present, the solution
   * the account arrived through, the client business portfolio that owns it, the
   * access token and that token's expiry are all resolved from the organization by
   * IPartnerSolutionService.ResolveAccountCredentialsAsync — the first two off the
   * org's shared-account listing, the token minted against the org's own solution.
   * They were previously asked for and are no longer accepted: solution_id and
   * owner_business_id are Meta's answer about provenance, so taking them from the
   * caller let a request assert a partnership Meta disagreed with, and the listing
   * has to be consulted regardless because it is what proves the account is one this
   * organization may reach.
   *
   * No access token, and there never was one here: it is minted per client business
   * portfolio and rotates roughly every sixty days, so a pasted value would be stale
   * before it was useful. Asking a customer to mint a System User token in Meta
   * Business Manager is skilled work in a console they were never meant to see, and
   * it would say nothing about which solution the account came from or when it is
   * revoked.
   */
  whatsapp?: SenderProfileWhatsapp | null;
}

/**
 * An empty object or an object with only null values defers setup. For a full
 * application supply every field except hosting_region, billing_category and
 * opt_in_screenshot_url. Supply nonblank text, a complete official address, HTTP
 * or HTTPS URLs and at least one sample message.
 */
export interface SenderProfileRcs {
  description: string;

  /**
   * Use case after trimming, case-insensitive: VERIFICATION, NOTIFICATIONS,
   * MARKETING, MULTI_USE.
   */
  agent_use_case?: string | null;

  banner_url?: string | null;

  /**
   * Billing category after trimming, case-insensitive: CONVERSATIONAL,
   * SINGLE_MESSAGE, BASIC_MESSAGE.
   */
  billing_category?: string | null;

  brand_color?: string | null;

  brand_email?: string | null;

  brand_name?: string | null;

  brand_phone_number?: string | null;

  brief_company_description?: string | null;

  company_ein?: string | null;

  contact_name_and_title?: string | null;

  customer_support_email?: string | null;

  customer_support_phone_number?: string | null;

  display_name?: string | null;

  entity_type?: string | null;

  help_message?: string | null;

  /**
   * Region after trimming, case-insensitive: us, eu.
   */
  hosting_region?: string | null;

  logo_url?: string | null;

  /**
   * For a new application supply street, city, state, postal_code and country. Older
   * records may omit address fields.
   */
  official_address?: RcsAPI.RcsAddress | null;

  opt_in_process_description?: string | null;

  /**
   * Optional — uploaded separately and its URL may not be known at submission time.
   */
  opt_in_screenshot_url?: string | null;

  privacy_policy_url?: string | null;

  sample_messages?: Array<string> | null;

  start_message?: string | null;

  stop_message?: string | null;

  terms_and_conditions_url?: string | null;

  website_url?: string | null;
}

/**
 * One SMS market a profile sends in — a country and a sender type.
 *
 * A profile may have several. It is a tenant, not a market: a business sending to
 * two countries is one customer of yours, and forcing it into two profiles would
 * give it two API keys, two inboxes and two contact lists for one business. The
 * platform already assumes many — CustomerChannelProviders is unique on (customer,
 * channel, iso, number).
 *
 * No mode: a sender is the profile's own or it has none. Listing a market is the
 * request for one.
 *
 * Also the discriminator for everything else: the compliance catalog is keyed on
 * (country, number type), and that pair decides which fields brand accepts and
 * what compliance is asked for.
 */
export interface SenderProfileSMS {
  /**
   * Two-letter country code after trimming.
   */
  country: string;

  /**
   * The area codes to put this sender in, in your own order of preference, e.g.
   * ["415", "628"] for the US or ["20"] for London. An empty list is treated as
   * absent. Blank entries are dropped.
   *
   * Ordered, and the order is the request. The claim tries each code in turn and
   * stops at the first that yields a number. Nothing sorts the list and a code
   * listed twice is refused.
   *
   * One to fifty entries, each the area code as digits: 415, with the trunk prefix
   * as 020, or with the country's dialing prefix as +1415 (all are stored as the
   * bare code). A dialing prefix from a different country than country is refused.
   * Each code is checked against the country's numbering plan: it must start real
   * local or mobile numbers there, so toll-free and premium ranges, service codes
   * and another country's codes are refused with a reason.
   *
   * LOCAL senders in any country, and US TEN_DLC senders. No other sender type has a
   * geographic area code, and the list is refused with one rather than accepted and
   * dropped.
   *
   * Honoured exactly or not at all. Ask for 415 and you get a 415 number or you get
   * none, never a neighbouring code you did not name. A miss leaves the market with
   * no sender yet and the codes recorded on it, so it is filled when stock appears
   * rather than filled now from somewhere else. Many countries outside North America
   * require address or business documents before a local number can be bought, which
   * can delay or prevent the fill.
   */
  area_codes?: Array<string> | null;

  /**
   * Sender type, case-insensitive: TEN_DLC, 10DLC, LOCAL or ALPHANUMERIC.
   * Availability depends on the market.
   */
  number_type?: string | null;

  /**
   * The numbers to assign, one entry per area code, e.g. [{"area_code": "212",
   * "quantity": 2}, {"area_code": "415"}, {"quantity": 1}]: two numbers in 212, one
   * in 415 and one in any area code. quantity defaults to 1, and an entry without
   * area_code means any area code. Omit numbers for one number.
   *
   * Only with LOCAL or TEN_DLC, and not together with area_codes. Each area code is
   * validated against country the same way area_codes is and may appear once, and at
   * most one entry may leave area_code out. US TEN_DLC numbers are assigned when the
   * campaign is approved, not at request time. Not available when the profile
   * inherits the organization's campaign. The sum of all quantities must not
   * exceed 49.
   */
  numbers?: Array<SMSAPI.SMSNumberRequest> | null;

  /**
   * The sender's identity, where the caller chooses it rather than the carrier
   * assigning it. Required when number_type is ALPHANUMERIC, with at least one
   * letter; omit for carrier-assigned types and one is provisioned. A number is
   * refused: a new profile holds none.
   */
  sender_value?: string | null;
}

/**
 * The profile's own WhatsApp Business Account, named by the two identifiers the
 * organization cannot answer for you.
 *
 * No mode: a profile's WABA is its own or it has none. Sharing the organization's
 * would mean sharing its inbox and its throughput, which makes the two
 * indistinguishable to a recipient — so inheriting is not offered rather than
 * refused.
 *
 * Everything derivable is derived. Whenever this block is present, the solution
 * the account arrived through, the client business portfolio that owns it, the
 * access token and that token's expiry are all resolved from the organization by
 * IPartnerSolutionService.ResolveAccountCredentialsAsync — the first two off the
 * org's shared-account listing, the token minted against the org's own solution.
 * They were previously asked for and are no longer accepted: solution_id and
 * owner_business_id are Meta's answer about provenance, so taking them from the
 * caller let a request assert a partnership Meta disagreed with, and the listing
 * has to be consulted regardless because it is what proves the account is one this
 * organization may reach.
 *
 * No access token, and there never was one here: it is minted per client business
 * portfolio and rotates roughly every sixty days, so a pasted value would be stale
 * before it was useful. Asking a customer to mint a System User token in Meta
 * Business Manager is skilled work in a console they were never meant to see, and
 * it would say nothing about which solution the account came from or when it is
 * revoked.
 */
export interface SenderProfileWhatsapp {
  /**
   * The Meta phone-number id this profile sends from. Must already be registered
   * under WabaId.
   *
   * Optional. Omit it to attach the account now and settle the number later: the
   * channel reads as ACTION_NEEDED with CHANNEL_007, and the profile's WhatsApp
   * messages fail until a number is named. They do not fall back to the
   * organization's account. Nothing picks one on your behalf.
   */
  phone_number_id?: string | null;

  /**
   * WhatsApp Business Account id — one of the accounts shared into your
   * organization. Required: the organization holds one per client, and nothing but
   * the caller says which belongs to this profile.
   */
  waba_id?: string | null;
}

/**
 * A paginated list of sender profiles.
 */
export interface SenderProfilesList {
  /**
   * Pagination metadata for list responses
   */
  pagination?: WebhooksAPI.PaginationMeta;

  /**
   * The sender_profiles on this page.
   */
  sender_profiles?: Array<SenderProfile>;
}

export interface SenderProfileCreateParams {
  /**
   * Body param: One of the organization's agent templates (GET /v3/agents/templates
   * with the organization's key) to make an agent from on the new profile as soon as
   * it exists. The agent is a draft with the template's definition; give it the
   * profile's numbers and activate it through /v3/agents with the profile's
   * x-profile-id. Agents must be enabled for the organization. A sender profile's
   * own template cannot be used: it is that profile's alone.
   */
  agent_template_id?: string | null;

  /**
   * Body param: Who pays for what a sender profile sends.
   *
   * Ownership reads the same way as BrandRequest and CampaignRequest: inherit: true
   * is the organization paying; inherit: false (or an empty block) is the profile
   * paying for itself.
   *
   * An absent block is the one place billing differs from brand and campaign: a
   * profile still has to be paid for, so omitting billing stores
   * ProfileAndOrganizationBilling — the profile pays first and its organization
   * covers what the profile's balance cannot (see ResolveStored). { "name": "..." }
   * stays a complete request.
   *
   * Billing carries no fields of its own yet, so a profile paying for itself is {
   * "inherit": false } — or an empty block, which means the same. That is thinner
   * than brand and campaign, where supplying data is the act of owning; it becomes
   * ordinary the moment billing gains a contact or a payment method to carry.
   */
  billing?: SenderProfileBillingRequest | null;

  /**
   * Body param: The channels the profile sends on. Each is independently the
   * profile's own or absent — none can be inherited, so none carries a mode and
   * presence is the whole of the request.
   *
   * A profile can send SMS in several markets, but create takes one — the market it
   * starts in. Further markets are added through POST /v3/channels/sms with
   * x-profile-id, and a read returns them all as a list. Create stays singular
   * permanently rather than being a list that accepts one entry: the constraint is
   * in the type, and there is no later widening to break the contract.
   */
  channels?: SenderProfileChannels | null;

  /**
   * Body param: The compliance values a market registers with. `brand` and
   * `campaign` apply to US `TEN_DLC`; other markets use keys from their own
   * requirements for answers. Upload files separately.
   */
  compliance?: SMSAPI.MarketCompliance;

  /**
   * Body param
   */
  description?: string | null;

  /**
   * Body param: Display name for the profile. Required.
   */
  name?: string;

  /**
   * Body param: Who is notified about this profile's events: ORGANIZATION,
   * SENDER_PROFILE, or ORGANIZATION_AND_SENDER_PROFILE. Omitting it leaves the
   * profile on the Organization default.
   */
  notifications?: string | null;

  /**
   * Body param: Set to true to simulate this change. Validation can read live data.
   * Rate limits and replay handling still apply.
   */
  sandbox?: boolean;

  /**
   * Body param: SMS sender ID. After trimming, use 3–11 ASCII letters, digits or
   * spaces with at least one letter.
   */
  short_name?: string;

  /**
   * Header param: Use a fresh key per operation. Use 1–255 letters, decimal digits,
   * hyphens or underscores (ASCII recommended; the server also accepts Unicode
   * letters and decimal digits in a single UTF-16 unit). Other keys are ignored.
   * Eligible stored successes replay for 24 hours; see Idempotency.
   */
  'Idempotency-Key'?: string;
}

export interface SenderProfileUpdateParams {
  /**
   * Body param
   */
  description?: string | null;

  /**
   * Body param
   */
  name?: string;

  /**
   * Body param: Who is notified about this profile's events: ORGANIZATION,
   * SENDER_PROFILE, or ORGANIZATION_AND_SENDER_PROFILE. Cannot be cleared — a
   * supplied value must be one of those.
   */
  notifications?: string | null;

  /**
   * Body param: Set to true to simulate this change. Validation can read live data.
   * Rate limits and replay handling still apply.
   */
  sandbox?: boolean;

  /**
   * Body param: SMS sender ID. After trimming, use 3–11 ASCII letters, digits or
   * spaces with at least one letter.
   */
  short_name?: string | null;

  /**
   * Header param: Use a fresh key per operation. Use 1–255 letters, decimal digits,
   * hyphens or underscores (ASCII recommended; the server also accepts Unicode
   * letters and decimal digits in a single UTF-16 unit). Other keys are ignored.
   * Eligible stored successes replay for 24 hours; see Idempotency.
   */
  'Idempotency-Key'?: string;
}

export interface SenderProfileListParams extends SenderProfilesPageParams {}

export declare namespace SenderProfiles {
  export {
    type APIResponseOfSenderProfile as APIResponseOfSenderProfile,
    type APIResponseOfSenderProfilesList as APIResponseOfSenderProfilesList,
    type SenderProfile as SenderProfile,
    type SenderProfileBilling as SenderProfileBilling,
    type SenderProfileBillingRequest as SenderProfileBillingRequest,
    type SenderProfileChannels as SenderProfileChannels,
    type SenderProfileRcs as SenderProfileRcs,
    type SenderProfileSMS as SenderProfileSMS,
    type SenderProfileWhatsapp as SenderProfileWhatsapp,
    type SenderProfilesList as SenderProfilesList,
    type SenderProfilesSenderProfilesPage as SenderProfilesSenderProfilesPage,
    type SenderProfileCreateParams as SenderProfileCreateParams,
    type SenderProfileUpdateParams as SenderProfileUpdateParams,
    type SenderProfileListParams as SenderProfileListParams,
  };
}
