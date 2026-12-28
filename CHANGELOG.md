# Changelog

## [0.59.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.58.0...v0.59.0) (2026-12-28)


### ⚠ BREAKING CHANGES

* **api:** templates take and return STL documents and list their versions

### Features

* **api:** sync OpenAPI spec from production ([e241159](https://github.com/sentdm/sent-dm-typescript/commit/e2411591b76c8db1cb4ad779144e32447bfb7ea1))
* **api:** templates take and return STL documents and list their versions ([85d960f](https://github.com/sentdm/sent-dm-typescript/commit/85d960fb59b22dd3fe068f1b70584ecfb9c98ab6))

## [0.58.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.57.0...v0.58.0) (2026-12-25)


### Features

* **api:** messages return scheduled_at and take agent_id, and numbers return sender_id ([1a53add](https://github.com/sentdm/sent-dm-typescript/commit/1a53add2270a342248f25b008c7ce5254e8b0f91))


### Chores

* **deps:** repair dangling lru-cache entry in pnpm-lock.yaml ([e4b1382](https://github.com/sentdm/sent-dm-typescript/commit/e4b1382fc393ebd6415911e7765b669f4d425c66))
* **deps:** repair dangling lru-cache entry in pnpm-lock.yaml ([b58379c](https://github.com/sentdm/sent-dm-typescript/commit/b58379caa6ade43a2faa3f6f725f833b04cbb08c))

## [0.57.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.56.0...v0.57.0) (2026-12-11)


### Features

* **webhooks:** version 1 webhooks are retired; webhook_version is deprecated and ignored, and sender_profile is no longer returned ([2f39ade](https://github.com/sentdm/sent-dm-typescript/commit/2f39ade180492eb43c3d635cf06ebb97079343b4))

## [0.56.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.55.0...v0.56.0) (2026-12-11)


### Features

* **api:** sync OpenAPI spec from production ([a62ad25](https://github.com/sentdm/sent-dm-typescript/commit/a62ad2527addd14b29c8292e0d1be9e136901a9c))
* **api:** sync OpenAPI spec from production ([2dca60e](https://github.com/sentdm/sent-dm-typescript/commit/2dca60e95724dbb66e498922f66af072069cd280))

## [0.55.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.54.0...v0.55.0) (2026-11-24)


### ⚠ BREAKING CHANGES

* **api:** markets move to channels.markets and 10DLC numbers to markets.add_numbers

### Features

* **api:** markets move to channels.markets and 10DLC numbers to markets.add_numbers ([e2df9ea](https://github.com/sentdm/sent-dm-typescript/commit/e2df9ea87f0244f7be4e1d215395501e4b86f9e2))

## [0.54.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.53.0...v0.54.0) (2026-11-12)


### Features

* **api:** methods for the US 10DLC campaigns, numbers and market compliance ([175bae6](https://github.com/sentdm/sent-dm-typescript/commit/175bae62096df4b0eda3a1181bf4cea9b22c417a))

## [0.53.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.52.0...v0.53.0) (2026-11-12)


### ⚠ BREAKING CHANGES

* **api:** sync OpenAPI spec from production

### Features

* **api:** sync OpenAPI spec from production ([acf6b1a](https://github.com/sentdm/sent-dm-typescript/commit/acf6b1ab191e78d52a9b75f4479a81d9415d9511))

## [0.52.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.51.0...v0.52.0) (2026-11-06)


### ⚠ BREAKING CHANGES

* **api:** stable names for shared models; typed methods for sender profiles, channels, compliance requirements and message cancel

### Features

* **api:** stable names for shared models; typed methods for sender profiles, channels, compliance requirements and message cancel ([c551597](https://github.com/sentdm/sent-dm-typescript/commit/c5515970c70beb245f3f48518b0e1167ba0785ea))

## [0.51.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.50.0...v0.51.0) (2026-11-05)


### Features

* **api:** sync OpenAPI spec from production ([74fe40f](https://github.com/sentdm/sent-dm-typescript/commit/74fe40f38dbc0a904f35f9182e65043cf8bbc0ff))

## [0.50.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.49.0...v0.50.0) (2026-11-04)


### Features

* **pagination:** expose page, page_size, total_count and total_pages on every page model ([9c6f784](https://github.com/sentdm/sent-dm-typescript/commit/9c6f7843450a4244a66367441c15805686822910))

## [0.49.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.48.1...v0.49.0) (2026-11-03)


### Features

* **api:** add messages.resend to resend a message on its id ([505c00f](https://github.com/sentdm/sent-dm-typescript/commit/505c00f023f0eda41c1e61aabf8ce1f8521cd96e))

## [0.48.1](https://github.com/sentdm/sent-dm-typescript/compare/v0.48.0...v0.48.1) (2026-10-30)


### Documentation

* **api:** describe the default body type on template bodies ([8540adc](https://github.com/sentdm/sent-dm-typescript/commit/8540adc615c43eddd59460116dc805c8d04ea2f4))

## [0.48.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.47.0...v0.48.0) (2026-10-30)


### Features

* **ci:** run every SDK on the one-repo topology ([30827b3](https://github.com/sentdm/sent-dm-typescript/commit/30827b3ed55abd10f1b785ec679fd1f039b2eea3))


### Chores

* **repo:** add the contributor contract and review rubric ([f00eba8](https://github.com/sentdm/sent-dm-typescript/commit/f00eba85d7569dac52c06e30884b2f15d688bea9))
* **repo:** add the contributor contract and the review workflow ([8698129](https://github.com/sentdm/sent-dm-typescript/commit/8698129f6d4f71dfb4fabf70aed6937469b604e5))
* **repo:** rely on the managed Claude Code Review, drop the workflow ([8297aa1](https://github.com/sentdm/sent-dm-typescript/commit/8297aa17387c1ee4184cc00628436eb5d6abf273))

## [0.47.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.46.0...v0.47.0) (2026-10-28)


### Features

* **api:** add voice agents, the voice catalogue and agent_id ([be1fb4d](https://github.com/sentdm/sent-dm-typescript/commit/be1fb4df4f4c044c2b8e43e2dc8ebfb22084a8ae))
* **api:** sync OpenAPI spec from production ([823a162](https://github.com/sentdm/sent-dm-typescript/commit/823a1629a43f19a656663c354d6afc25ae329e4c))

## [0.46.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.45.0...v0.46.0) (2026-10-23)


### ⚠ BREAKING CHANGES

* **api:** move calls and voice tokens under the voice resource

### Features

* **api:** move calls and voice tokens under the voice resource ([f3145a8](https://github.com/sentdm/sent-dm-typescript/commit/f3145a8fdedeac6a4e2a0432397ab75396f2803e))

## [0.45.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.44.0...v0.45.0) (2026-10-20)


### Features

* **api:** sync generated SDKs from the committed spec ([b522228](https://github.com/sentdm/sent-dm-typescript/commit/b52222874478488ea8d7dd7cd813184dbc687a21))

## [0.44.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.43.0...v0.44.0) (2026-10-09)


### Features

* **api:** sync OpenAPI spec from production ([cc6f215](https://github.com/sentdm/sent-dm-typescript/commit/cc6f2150133ca8466690a6356013936495423815))

## [0.43.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.42.0...v0.43.0) (2026-10-06)


### Features

* **api:** sync OpenAPI spec from production ([6f2993f](https://github.com/sentdm/sent-dm-typescript/commit/6f2993f7ba674106deb2e80dec8e31897c783708))

## [0.42.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.41.0...v0.42.0) (2026-10-01)


### Features

* **api:** add voice and calls endpoints to the SDKs ([fb67d25](https://github.com/sentdm/sent-dm-typescript/commit/fb67d254b947ee030ff16eed4568b030dd3633c0))

## [0.41.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.40.0...v0.41.0) (2026-09-30)


### Features

* **api:** sync OpenAPI spec from production ([5f9fff0](https://github.com/sentdm/sent-dm-typescript/commit/5f9fff0287d45b18b3384d11c67e0bb59137dd3a))

## [0.40.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.39.0...v0.40.0) (2026-09-30)


### Features

* **api:** sync OpenAPI spec from production ([de126a0](https://github.com/sentdm/sent-dm-typescript/commit/de126a0fbe72c472f059955375bf623f797abaa3))
* **api:** sync OpenAPI spec from production ([9d988a3](https://github.com/sentdm/sent-dm-typescript/commit/9d988a3946608e8e1aa3957af0da464324ceffe2))

## [0.39.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.38.0...v0.39.0) (2026-09-18)


### Features

* **api:** sync OpenAPI spec from production ([1e6358d](https://github.com/sentdm/sent-dm-typescript/commit/1e6358db5acde22bd70de90282c406b456f2ecbd))

## [0.38.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.37.0...v0.38.0) (2026-09-10)


### Highlights

The contacts, templates, webhooks, webhook events, conversations, and conversation messages list methods now return a page you can iterate instead of a single response body. Iterate the result and the SDK fetches each page as it goes. This changes those methods' return type, so code that read the response body directly needs to iterate the page, or read its items, instead.

`page` and `page_size` are now optional on those calls. You don't have to pass them to list anything.

### Features

* **api:** configure page_number pagination for the v3 list endpoints ([f64f386](https://github.com/sentdm/sent-dm-typescript/commit/f64f38619cd88c7b984524a5da2a58f5276cfa75))

## [0.37.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.36.0...v0.37.0) (2026-09-09)


### Highlights

This release is breaking for the webhook endpoints. Webhook responses now use one shared model instead of a separate type per operation: the create, retrieve, update and toggle-status response types are gone, and all four now return the shared webhook API response model (`ApiResponseWebhook`, in this language's casing). If your code references one of the removed types, or its nested data, error or meta members, point it at the shared model. The list, list-event-types, list-events, rotate-secret and test responses are unchanged, because each returns a different envelope.

### Features

* **api:** repoint dangling model refs at current v3 schema names ([4d60ce7](https://github.com/sentdm/sent-dm-typescript/commit/4d60ce71a7579d11fcb7d53745672ed5651db4a9))

## [0.36.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.35.0...v0.36.0) (2026-09-06)


### Features

* **api:** sync OpenAPI spec from production ([5b37cdb](https://github.com/sentdm/sent-dm-typescript/commit/5b37cdb5105b1c855de20eb0e00203601a8300ed))

## [0.35.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.34.0...v0.35.0) (2026-08-31)


### Features

* **api:** sync OpenAPI spec from production ([c20ac03](https://github.com/sentdm/sent-dm-typescript/commit/c20ac039f63d90834f3cc3465e9d1a14c4bd584e))
* **api:** sync OpenAPI spec from production ([f917d18](https://github.com/sentdm/sent-dm-typescript/commit/f917d18b7c7af30e19ed5ceb5d4ee349483fe169))

## [0.34.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.33.0...v0.34.0) (2026-08-17)


### Highlights

Webhook payloads are now typed. The events Sent POSTs to your endpoint — `MessageEvent`, `InboundMessageEvent` and `TemplateEvent`, each with its own payload type — are generated types you can deserialize into, instead of a shape you had to hand-write from the docs.

The webhook delivery log is typed too. `event_data` on `GET /v3/webhooks/{id}/events` returns the exact envelope that was delivered, and now describes itself as one of those three rather than an opaque object.

Also in this release:

- `csp_id` on the brand object is deprecated and will be removed in a later release. It identifies the Campaign Service Provider that registered the brand, which is Sent, so the value is the same for every account. There is no replacement. Your own TCR identifiers, `tcr_brand_id` and `universal_ein`, are unaffected.
- Corrected descriptions for blocked sends, which now name the cases that gate a send before any delivery attempt: insufficient balance, a template not approved for sending, and free-form content with no open conversation.
- `campaign.volume` documents what an omitted value does. Leave it out and the campaign registers as standard, the higher-fee tier, with no error.

### Features

* **api:** sync OpenAPI spec from production ([cc68e2d](https://github.com/sentdm/sent-dm-typescript/commit/cc68e2d9172f95c6035a6746eca3b60ad8a4a8c8))
* **api:** sync OpenAPI spec from production ([0feb3c1](https://github.com/sentdm/sent-dm-typescript/commit/0feb3c117a77c21da1468523a89813b09b5ea439))
* **api:** sync OpenAPI spec from production ([b59dbcb](https://github.com/sentdm/sent-dm-typescript/commit/b59dbcbec391b79c94eb9d560fa71c5fc2895482))
* **sdk:** expose the delivered webhook payloads as models ([4b8d0c8](https://github.com/sentdm/sent-dm-typescript/commit/4b8d0c89f0331dbc6ff45cd4d1cd56c904fbb619))


### Chores

* add eager seal-dispatch workflow ([7cc1be5](https://github.com/sentdm/sent-dm-typescript/commit/7cc1be56e6b264e540b9450c87dc1bb529ecf673))

## [0.33.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.32.0...v0.33.0) (2026-08-08)


### Features

* **api:** sync OpenAPI spec from production ([a69832e](https://github.com/sentdm/sent-dm-typescript/commit/a69832ee590ba1eb0680d8db7c5fb0721f509829))


### Chores

* format release-please-config.json (prettier) ([c3b5a97](https://github.com/sentdm/sent-dm-typescript/commit/c3b5a9735373b5336b89890b271b50d1398ad9c0))
* mark GitHub Releases as stable releases (prerelease: false) ([a32cf74](https://github.com/sentdm/sent-dm-typescript/commit/a32cf74de40e690d4b3d5983d200eea7ef8e225d))

## [0.32.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.31.0...v0.32.0) (2026-07-07)


### Features

* enable release-please releases and back-sync trigger ([ad1daeb](https://github.com/sentdm/sent-dm-typescript/commit/ad1daebe912b1e0dd5fe00812db7b0832972e88a))
* initial stlc build ([9eecb1f](https://github.com/sentdm/sent-dm-typescript/commit/9eecb1fae995bc853ab58511a801373b6eb52614))
* initial stlc build ([f31fad9](https://github.com/sentdm/sent-dm-typescript/commit/f31fad9d8b2e1a1f249f726700f04b680dc28a9d))
* stlc SDK generation pipeline (workspace, workflows, setup action) ([7ab12bc](https://github.com/sentdm/sent-dm-typescript/commit/7ab12bc7cb0491f50ea7387752b689f41aec8d70))


### Chores

* add promote, back-sync, and trunk-lock workflows ([7e16905](https://github.com/sentdm/sent-dm-typescript/commit/7e16905e39ee196375953827f00f146aa8f8f7aa))
* add release back-sync trigger workflow ([effcd15](https://github.com/sentdm/sent-dm-typescript/commit/effcd1553d007f826bb467186bc4271073aa8040))
* bump @arethetypeswrong/cli to ^0.18 to fix tarball-extraction crash ([989a766](https://github.com/sentdm/sent-dm-typescript/commit/989a7669beae6eeeb4220c244264c2687de470f8))
* format pnpm-lock.yaml ([0c35c56](https://github.com/sentdm/sent-dm-typescript/commit/0c35c56070986b04bafef6aed1ae04317c8b032d))

## 0.31.0 (2026-07-02)

Full Changelog: [v0.30.0...v0.31.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.30.0...v0.31.0)

### Features

* **api:** api update ([f4c393a](https://github.com/sentdm/sent-dm-typescript/commit/f4c393a22a110e3f3d8687d85235bc565cae97b3))

## 0.30.0 (2026-06-30)

Full Changelog: [v0.29.1...v0.30.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.29.1...v0.30.0)

### Features

* **api:** api update ([df60415](https://github.com/sentdm/sent-dm-typescript/commit/df60415dfe0a3a294e6a084fde47f97c63868567))
* **api:** api update ([b681d2d](https://github.com/sentdm/sent-dm-typescript/commit/b681d2d01b67a5e133f7c3779e53289465efb59f))

## 0.29.1 (2026-06-18)

Full Changelog: [v0.29.0...v0.29.1](https://github.com/sentdm/sent-dm-typescript/compare/v0.29.0...v0.29.1)

### Bug Fixes

* **client:** send content-type header for requests with an omitted optional body ([5eac519](https://github.com/sentdm/sent-dm-typescript/commit/5eac519419d9fea8a8c8669c6d760da71e59b197))

## 0.29.0 (2026-05-21)

Full Changelog: [v0.28.2...v0.29.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.28.2...v0.29.0)

### Features

* **api:** api update ([e42c4ae](https://github.com/sentdm/sent-dm-typescript/commit/e42c4ae236b4c92237478236ee66f97d169707a9))
* **api:** api update ([0f82093](https://github.com/sentdm/sent-dm-typescript/commit/0f820933162902e0e1d4f1be08a583ab1054e86e))

## 0.28.2 (2026-05-19)

Full Changelog: [v0.28.1...v0.28.2](https://github.com/sentdm/sent-dm-typescript/compare/v0.28.1...v0.28.2)

### Bug Fixes

* **typescript:** upgrade tsc-multi so that it works with Node 26 ([4a57be0](https://github.com/sentdm/sent-dm-typescript/commit/4a57be087c94bc74ab6404a14b9a4b6b347b2acd))


### Chores

* **tests:** remove redundant File import ([5f4f0ea](https://github.com/sentdm/sent-dm-typescript/commit/5f4f0ea3e3bb6e25d47a254e44adbbcd85b12ffc))

## 0.28.1 (2026-05-14)

Full Changelog: [v0.28.0...v0.28.1](https://github.com/sentdm/sent-dm-typescript/compare/v0.28.0...v0.28.1)

## 0.28.0 (2026-05-14)

Full Changelog: [v0.27.3...v0.28.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.27.3...v0.28.0)

### Features

* **api:** manual updates ([21f2187](https://github.com/sentdm/sent-dm-typescript/commit/21f218742354a194b89e7fb721660c30ea66f9cd))

## 0.27.3 (2026-05-14)

Full Changelog: [v0.27.2...v0.27.3](https://github.com/sentdm/sent-dm-typescript/compare/v0.27.2...v0.27.3)

## 0.27.2 (2026-05-14)

Full Changelog: [v0.27.1...v0.27.2](https://github.com/sentdm/sent-dm-typescript/compare/v0.27.1...v0.27.2)

### Chores

* update SDK settings ([468bea9](https://github.com/sentdm/sent-dm-typescript/commit/468bea9a61406629ceee396cc52becaf09914234))

## 0.27.1 (2026-05-14)

Full Changelog: [v0.27.0...v0.27.1](https://github.com/sentdm/sent-dm-typescript/compare/v0.27.0...v0.27.1)

### Chores

* update SDK settings ([e3ab3d1](https://github.com/sentdm/sent-dm-typescript/commit/e3ab3d1a1fd6fd793e7e2c0327f0226aae2b8628))

## 0.27.0 (2026-05-14)

Full Changelog: [v0.26.0...v0.27.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.26.0...v0.27.0)

### Features

* **api:** manual updates ([47cf748](https://github.com/sentdm/sent-dm-typescript/commit/47cf748105cf74f0bbe9dc94d3f0b95ef9ee4db8))

## 0.26.0 (2026-05-14)

Full Changelog: [v0.25.4...v0.26.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.25.4...v0.26.0)

### Features

* **api:** api update ([c141e04](https://github.com/sentdm/sent-dm-typescript/commit/c141e040ead0acc04b5a7d79acee480c6db0626e))

## 0.25.4 (2026-05-08)

Full Changelog: [v0.25.3...v0.25.4](https://github.com/sentdm/sent-dm-typescript/compare/v0.25.3...v0.25.4)

### Chores

* redact api-key headers in debug logs ([9b3538e](https://github.com/sentdm/sent-dm-typescript/commit/9b3538eedefedfe5ef727f22e251c57eb69a6d01))


### Documentation

* update http mcp docs ([2b0921c](https://github.com/sentdm/sent-dm-typescript/commit/2b0921cd68d2245298636b2addb4227946d590a6))
* update logging docs ([99cc291](https://github.com/sentdm/sent-dm-typescript/commit/99cc2912fab2b7cda2801cecaf397e76f3ec6723))

## 0.25.3 (2026-05-06)

Full Changelog: [v0.25.2...v0.25.3](https://github.com/sentdm/sent-dm-typescript/compare/v0.25.2...v0.25.3)

### Documentation

* update with proxy auth info ([f938c42](https://github.com/sentdm/sent-dm-typescript/commit/f938c42dc14cb62b71d96c461963b8c8f6f3e941))

## 0.25.2 (2026-05-05)

Full Changelog: [v0.25.1...v0.25.2](https://github.com/sentdm/sent-dm-typescript/compare/v0.25.1...v0.25.2)

### Documentation

* clarify forwards compat behavior ([6cd32f7](https://github.com/sentdm/sent-dm-typescript/commit/6cd32f7878f118fa2d335221addeb4d28d72c428))

## 0.25.1 (2026-04-30)

Full Changelog: [v0.25.0...v0.25.1](https://github.com/sentdm/sent-dm-typescript/compare/v0.25.0...v0.25.1)

### Chores

* avoid formatting file that gets changed during releases ([e700bd5](https://github.com/sentdm/sent-dm-typescript/commit/e700bd584abbb0be90285b01e5d7f9be7fecca64))

## 0.25.0 (2026-04-29)

Full Changelog: [v0.24.0...v0.25.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.24.0...v0.25.0)

### Features

* **api:** api update ([f36c2fd](https://github.com/sentdm/sent-dm-typescript/commit/f36c2fd3b641c0973fab3494fad2bf18f7085648))

## 0.24.0 (2026-04-29)

Full Changelog: [v0.23.0...v0.24.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.23.0...v0.24.0)

### Features

* **api:** manual updates ([c0be0da](https://github.com/sentdm/sent-dm-typescript/commit/c0be0da06da34f9f61baadf0d382feac7bcb3fe0))


### Chores

* **format:** run eslint and prettier separately ([5d494ea](https://github.com/sentdm/sent-dm-typescript/commit/5d494ea66d9aa2211b2cf9860ba9d597e7a3c85a))

## 0.23.0 (2026-04-28)

Full Changelog: [v0.22.2...v0.23.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.22.2...v0.23.0)

### Features

* support setting headers via env ([19749ce](https://github.com/sentdm/sent-dm-typescript/commit/19749ce44377ac69f5fec83f1e63c719282d90e3))


### Chores

* **internal:** codegen related update ([5c56cd1](https://github.com/sentdm/sent-dm-typescript/commit/5c56cd104043fccc70bc18739da0b1e9c29406e0))

## 0.22.2 (2026-04-26)

Full Changelog: [v0.22.1...v0.22.2](https://github.com/sentdm/sent-dm-typescript/compare/v0.22.1...v0.22.2)

### Chores

* restructure docs search code ([ccf1aba](https://github.com/sentdm/sent-dm-typescript/commit/ccf1aba6bdb0dc814ef8191fbc2ff0a6f3fe5c82))

## 0.22.1 (2026-04-24)

Full Changelog: [v0.22.0...v0.22.1](https://github.com/sentdm/sent-dm-typescript/compare/v0.22.0...v0.22.1)

### Chores

* **internal:** more robust bootstrap script ([045c910](https://github.com/sentdm/sent-dm-typescript/commit/045c910c9dcbabedcb6e22a8879dc7a38398ebd3))
* **internal:** update docs ordering ([6ed7c2f](https://github.com/sentdm/sent-dm-typescript/commit/6ed7c2f9ebe0d1f273ff3024a0efa8068e92adc3))

## 0.22.0 (2026-04-21)

Full Changelog: [v0.21.0...v0.22.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.21.0...v0.22.0)

### Features

* **api:** api update ([3a9d4ef](https://github.com/sentdm/sent-dm-typescript/commit/3a9d4ef1eeda493080081834b16c38930e23d290))

## 0.21.0 (2026-04-20)

Full Changelog: [v0.20.1...v0.21.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.20.1...v0.21.0)

### Features

* **api:** api update ([06a0bbe](https://github.com/sentdm/sent-dm-typescript/commit/06a0bbedb0e85c9bd20b0ff04fd51e519b28481a))

## 0.20.1 (2026-04-10)

Full Changelog: [v0.20.0...v0.20.1](https://github.com/sentdm/sent-dm-typescript/compare/v0.20.0...v0.20.1)

### Chores

* **internal:** codegen related update ([964f64e](https://github.com/sentdm/sent-dm-typescript/commit/964f64e5b832d6c8a86cd8a0dafa2b02bf4c6829))
* **internal:** show error causes in MCP servers when running in local mode ([3c87485](https://github.com/sentdm/sent-dm-typescript/commit/3c874859e4f1b2cac43cceb3cf1e7796c9b02ec5))
* **mcp-server:** increase local docs search result count from 5 to 10 ([53a736b](https://github.com/sentdm/sent-dm-typescript/commit/53a736b38b7e6533ae99b54b0a10a9033a7dfe3d))

## 0.20.0 (2026-04-07)

Full Changelog: [v0.19.1...v0.20.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.19.1...v0.20.0)

### Features

* **api:** api update ([295325f](https://github.com/sentdm/sent-dm-typescript/commit/295325f3d87332f995869b4e1ab62936f8931017))


### Chores

* **internal:** fix MCP server import ordering ([b4b5942](https://github.com/sentdm/sent-dm-typescript/commit/b4b59427e3fe189462e9f42a26a413933781580d))

## 0.19.1 (2026-04-03)

Full Changelog: [v0.19.0...v0.19.1](https://github.com/sentdm/sent-dm-typescript/compare/v0.19.0...v0.19.1)

### Bug Fixes

* **internal:** gitignore generated `oidc` dir ([c8f0200](https://github.com/sentdm/sent-dm-typescript/commit/c8f020059f4cf6b6ddc1555b29ecc782c1ce0092))


### Chores

* **internal:** codegen related update ([6c69ecb](https://github.com/sentdm/sent-dm-typescript/commit/6c69ecb22b10db44c9c9a43a1928768010e309fb))
* **internal:** improve local docs search for MCP servers ([a75c88c](https://github.com/sentdm/sent-dm-typescript/commit/a75c88cfe379085a7b6aa496c06227185c0d240b))
* **internal:** support type annotations when running MCP in local execution mode ([105ae3e](https://github.com/sentdm/sent-dm-typescript/commit/105ae3ea70b453481352e8ebe1263cd99aaac4da))
* **mcp-server:** log client info ([37f1113](https://github.com/sentdm/sent-dm-typescript/commit/37f11130bc267515b44cc185763243eecc8cef2b))

## 0.19.0 (2026-03-31)

Full Changelog: [v0.18.1...v0.19.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.18.1...v0.19.0)

### Features

* **api:** manual updates ([5dbdc92](https://github.com/sentdm/sent-dm-typescript/commit/5dbdc922bd312f02be1b743d7297d14525c6ec90))

## 0.18.1 (2026-03-31)

Full Changelog: [v0.18.0...v0.18.1](https://github.com/sentdm/sent-dm-typescript/compare/v0.18.0...v0.18.1)

### Chores

* **ci:** escape input path in publish-npm workflow ([4e32c06](https://github.com/sentdm/sent-dm-typescript/commit/4e32c061a88409089b3cd0835167dfbb48d4b4fe))
* **internal:** improve local docs search for MCP servers ([211fb8f](https://github.com/sentdm/sent-dm-typescript/commit/211fb8fbd03d60867ed61b9eb4c59c030aaf5d62))
* **internal:** support custom-instructions-path flag in MCP servers ([4492438](https://github.com/sentdm/sent-dm-typescript/commit/4492438a1db461c4db3512d0e109f6e1bed6bbc8))
* **internal:** support local docs search in MCP servers ([991f2a9](https://github.com/sentdm/sent-dm-typescript/commit/991f2a9b0a93682b0e452180590d4446f66ca526))
* **mcp-server:** add support for session id, forward client info ([3b2a0fe](https://github.com/sentdm/sent-dm-typescript/commit/3b2a0fef9bd9e189fad05b20af775d1fb0fa24e0))

## 0.18.0 (2026-03-25)

Full Changelog: [v0.17.1...v0.18.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.17.1...v0.18.0)

### Features

* **api:** api update ([ca0958d](https://github.com/sentdm/sent-dm-typescript/commit/ca0958d963b85856d1448b3552169d2ba2a5c74b))
* **api:** api update ([452fe4c](https://github.com/sentdm/sent-dm-typescript/commit/452fe4c5ad3aa7514f5124c1fac8b06c923727fe))


### Chores

* **ci:** skip lint on metadata-only changes ([6e0ffbf](https://github.com/sentdm/sent-dm-typescript/commit/6e0ffbff9a307ea07ea0ebd5c78d9efbcc933a23))
* **internal:** fix MCP server TS errors that occur with required client options ([e0dc6aa](https://github.com/sentdm/sent-dm-typescript/commit/e0dc6aa273c7a68b16f183dc7ebdf7dc2f92f31a))
* **internal:** update gitignore ([c1c15a0](https://github.com/sentdm/sent-dm-typescript/commit/c1c15a0fa9d86241723090d414775bc229a17095))

## 0.17.1 (2026-03-17)

Full Changelog: [v0.17.0...v0.17.1](https://github.com/sentdm/sent-dm-typescript/compare/v0.17.0...v0.17.1)

### Chores

* **internal:** support x-stainless-mcp-client-permissions headers in MCP servers ([80a9eda](https://github.com/sentdm/sent-dm-typescript/commit/80a9edab0f34fda72586a9652512dc72579e778c))
* **internal:** tweak CI branches ([737937d](https://github.com/sentdm/sent-dm-typescript/commit/737937d15486fa8dfc34e73ae84ff1450488caf7))

## 0.17.0 (2026-03-16)

Full Changelog: [v0.16.2...v0.17.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.16.2...v0.17.0)

### Features

* **api:** api update ([d52ba8d](https://github.com/sentdm/sent-dm-typescript/commit/d52ba8d6e8f0a8f3a5df1d2d312f9c3d7339ed9e))

## 0.16.2 (2026-03-14)

Full Changelog: [v0.16.1...v0.16.2](https://github.com/sentdm/sent-dm-typescript/compare/v0.16.1...v0.16.2)

### Chores

* **internal:** make generated MCP servers compatible with Cloudflare worker environments ([902cc44](https://github.com/sentdm/sent-dm-typescript/commit/902cc448d7413dd5fdc15dba6756f005b3abb801))
* **internal:** support x-stainless-mcp-client-envs header in MCP servers ([aeea711](https://github.com/sentdm/sent-dm-typescript/commit/aeea711ab475da79edfec61f6972db7e9bac4d89))
* **internal:** update lockfile ([588523b](https://github.com/sentdm/sent-dm-typescript/commit/588523b9b0d8220bd2f9e75c13612b9a92bd2346))

## 0.16.1 (2026-03-12)

Full Changelog: [v0.16.0...v0.16.1](https://github.com/sentdm/sent-dm-typescript/compare/v0.16.0...v0.16.1)

### Chores

* **internal:** update lock file ([7927129](https://github.com/sentdm/sent-dm-typescript/commit/792712952ec435e92a579544da09290b5a39443c))

## 0.16.0 (2026-03-12)

Full Changelog: [v0.15.1...v0.16.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.15.1...v0.16.0)

### Features

* **api:** manual updates ([07d49cc](https://github.com/sentdm/sent-dm-typescript/commit/07d49ccd393d74d89a447ab852012f13a94f8ded))


### Chores

* update SDK settings ([79b773c](https://github.com/sentdm/sent-dm-typescript/commit/79b773c59d7853682d47053cf5d6ef0e7a82ffc6))
* update SDK settings ([ba0dd28](https://github.com/sentdm/sent-dm-typescript/commit/ba0dd289ec90475eeaca8ca57c052fed054c2ac2))
* update SDK settings ([c56bccd](https://github.com/sentdm/sent-dm-typescript/commit/c56bccd3ae4a62acc4f6a338d5fdbe9929caf907))

## 0.15.1 (2026-03-12)

Full Changelog: [v0.15.0...v0.15.1](https://github.com/sentdm/sent-dm-typescript/compare/v0.15.0...v0.15.1)

### Chores

* update SDK settings ([d3b215b](https://github.com/sentdm/sent-dm-typescript/commit/d3b215be212154775829d8e7e68d87dce3c2ec46))

## 0.15.0 (2026-03-12)

Full Changelog: [v0.14.0...v0.15.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.14.0...v0.15.0)

### Features

* **api:** api update ([fb7c8e6](https://github.com/sentdm/sent-dm-typescript/commit/fb7c8e63b78de2e0d1cb47e942647368108cf217))


### Chores

* update SDK settings ([dfb23d8](https://github.com/sentdm/sent-dm-typescript/commit/dfb23d87015b64f9dda633623aa1eba12df21b97))
* update SDK settings ([aeee7b6](https://github.com/sentdm/sent-dm-typescript/commit/aeee7b63edeb3d38f84c090b5aefd347c3bed4c7))
* update SDK settings ([c88540a](https://github.com/sentdm/sent-dm-typescript/commit/c88540a869b3714edbcb3e9fc9e542f39d99f30c))

## 0.14.0 (2026-03-12)

Full Changelog: [v0.13.0...v0.14.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.13.0...v0.14.0)

### Features

* **api:** manual updates ([33e5709](https://github.com/sentdm/sent-dm-typescript/commit/33e5709bb21ad4d73d3886aef24f24f5b66b279d))

## 0.13.0 (2026-03-12)

Full Changelog: [v0.12.0...v0.13.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.12.0...v0.13.0)

### Features

* **api:** api update ([ef4e9a1](https://github.com/sentdm/sent-dm-typescript/commit/ef4e9a1c7a7337b476b7914420d3172093a1bb6e))
* **api:** api update ([6fb0dd3](https://github.com/sentdm/sent-dm-typescript/commit/6fb0dd3c440c26ad9c05812a84e57b0ae123ae54))
* **api:** api update ([a04f52c](https://github.com/sentdm/sent-dm-typescript/commit/a04f52c87dc9fccd6c8c2ecba9c0b8944c41f218))
* **api:** api update ([239c385](https://github.com/sentdm/sent-dm-typescript/commit/239c38532511dc57c29f8796f1e641fb6267dc6d))
* **api:** manual updates ([ae44913](https://github.com/sentdm/sent-dm-typescript/commit/ae449134418fee998751bb5dfc2976df069749e0))
* **api:** manual updates ([8abf3df](https://github.com/sentdm/sent-dm-typescript/commit/8abf3df62ef06a454b3e892840a1d73aa404380e))

## 0.12.0 (2026-03-11)

Full Changelog: [v0.11.0...v0.12.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.11.0...v0.12.0)

### Features

* **api:** manual updates ([1bbc13d](https://github.com/sentdm/sent-dm-typescript/commit/1bbc13dd4a11ce1a27c17fcd9d8e21f057f8db06))

## 0.11.0 (2026-03-11)

Full Changelog: [v0.10.0...v0.11.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.10.0...v0.11.0)

### Features

* **api:** manual updates ([7ba0989](https://github.com/sentdm/sent-dm-typescript/commit/7ba09897117ed5438995adbed2e804e68d752296))

## 0.10.0 (2026-03-11)

Full Changelog: [v0.9.0...v0.10.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.9.0...v0.10.0)

### Features

* **api:** api update ([655e54a](https://github.com/sentdm/sent-dm-typescript/commit/655e54ae8d3b123ad68483f160aa3161e4c5a65e))

## 0.9.0 (2026-03-11)

Full Changelog: [v0.8.0...v0.9.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.8.0...v0.9.0)

### Features

* **api:** api update ([14ad67f](https://github.com/sentdm/sent-dm-typescript/commit/14ad67f946a9ebb44229c588772cc41c821d5075))
* **api:** api update ([a124e59](https://github.com/sentdm/sent-dm-typescript/commit/a124e591573537a534771e85415b7bc729269fb1))
* **api:** api update ([4ea5ea5](https://github.com/sentdm/sent-dm-typescript/commit/4ea5ea51923d418980c4ead2f47e8403b30d44df))
* **api:** api update ([d593916](https://github.com/sentdm/sent-dm-typescript/commit/d593916905bea20251d7d0f516cadfba72d58676))
* **api:** api update ([e26adb5](https://github.com/sentdm/sent-dm-typescript/commit/e26adb5fc0afbcf4f3ecc61996d1a7ed2168617d))
* **api:** api update ([df3f0cd](https://github.com/sentdm/sent-dm-typescript/commit/df3f0cdb77e18ad481f3aa772490d56cf144a64a))
* **api:** api update ([0fe5e05](https://github.com/sentdm/sent-dm-typescript/commit/0fe5e05522bf32a41e83ec22bcc9c74f604d076e))
* **api:** api update ([9b7140b](https://github.com/sentdm/sent-dm-typescript/commit/9b7140b3afa11e433f3bd8ccbb63259a852f413f))
* **api:** api update ([6750b65](https://github.com/sentdm/sent-dm-typescript/commit/6750b65ad79bcb0723cfde1333aeeb275bdbbde8))
* **api:** api update ([904c6db](https://github.com/sentdm/sent-dm-typescript/commit/904c6db65bfd54d0be716e61644c345898962cb3))
* **api:** api update ([bcf6976](https://github.com/sentdm/sent-dm-typescript/commit/bcf6976de86cc1c93958cc64bdc070cfedccf4f1))
* **api:** api update ([e34f2c0](https://github.com/sentdm/sent-dm-typescript/commit/e34f2c06bae1105a994ef30ddecc259c63484986))
* **api:** api update ([920e6a5](https://github.com/sentdm/sent-dm-typescript/commit/920e6a54a211e972437b2b8a2980b6e27f62e313))
* **api:** api update ([17df948](https://github.com/sentdm/sent-dm-typescript/commit/17df948c5df8120d086eb69d04b29626494aa7b8))
* **mcp:** add an option to disable code tool ([120013f](https://github.com/sentdm/sent-dm-typescript/commit/120013f466279e750a6b0af92bb772088cc548be))


### Bug Fixes

* **client:** preserve URL params already embedded in path ([d06a3dd](https://github.com/sentdm/sent-dm-typescript/commit/d06a3dd0e9d56286acfbcac35fee543e144611ea))
* **mcp:** update prompt ([3143fa6](https://github.com/sentdm/sent-dm-typescript/commit/3143fa610c5a0e26ae4c9e245eb28d060a288874))


### Chores

* **ci:** skip uploading artifacts on stainless-internal branches ([f7871a4](https://github.com/sentdm/sent-dm-typescript/commit/f7871a4c60fd943bca4a7a73d194a0dab98e9fe7))
* **internal:** codegen related update ([d77d3a3](https://github.com/sentdm/sent-dm-typescript/commit/d77d3a3e4430d1ee9bf7d8d2a618a01bbda19cd0))
* **internal:** codegen related update ([68a0b71](https://github.com/sentdm/sent-dm-typescript/commit/68a0b71ddb82f316837c7add8c648a7dc0180ed6))
* **internal:** codegen related update ([0e8793c](https://github.com/sentdm/sent-dm-typescript/commit/0e8793cee686d5c022388283956523950d1e4e40))
* **internal:** codegen related update ([7bbf075](https://github.com/sentdm/sent-dm-typescript/commit/7bbf07563948ff1945982942a84e034bf4492d5d))
* **internal:** codegen related update ([3c5415b](https://github.com/sentdm/sent-dm-typescript/commit/3c5415baa6fedf31ee08917060bdac2e0da065e3))
* **internal:** codegen related update ([10d4830](https://github.com/sentdm/sent-dm-typescript/commit/10d48301f2fc662118566554fa435fa286949909))
* **internal:** codegen related update ([cdbde6f](https://github.com/sentdm/sent-dm-typescript/commit/cdbde6f9ae275bb614267effef7e6b1b750bfd7a))
* **internal:** codegen related update ([d12b158](https://github.com/sentdm/sent-dm-typescript/commit/d12b1588c66c97db67ebe4453c090f2854c3b1e0))
* **internal:** codegen related update ([4e1ba57](https://github.com/sentdm/sent-dm-typescript/commit/4e1ba57cbec3cf32ce04c485d545b616f8834d0b))
* **internal:** codegen related update ([a8a21df](https://github.com/sentdm/sent-dm-typescript/commit/a8a21df35a84125c0ffa8ce2e58f12eb69c5fb28))
* **internal:** codegen related update ([9891015](https://github.com/sentdm/sent-dm-typescript/commit/98910153af8fb73576500d6baeda52ffa3c7c130))
* **internal:** codegen related update ([f7f87e9](https://github.com/sentdm/sent-dm-typescript/commit/f7f87e9be5432fe695893b7b5743b7c9ef2fd847))
* **internal:** codegen related update ([6019d24](https://github.com/sentdm/sent-dm-typescript/commit/6019d242d4606ebd2af97e573373859018605af8))
* **internal:** codegen related update ([2fb0f6e](https://github.com/sentdm/sent-dm-typescript/commit/2fb0f6e955fb38684be7dfd6a0a35fecd250a58b))
* **internal:** codegen related update ([eec9d8c](https://github.com/sentdm/sent-dm-typescript/commit/eec9d8ce556750de69b1219b51b0c2abf2ddcab9))
* **internal:** codegen related update ([b78f90b](https://github.com/sentdm/sent-dm-typescript/commit/b78f90b29f6ee53a60c8f0f04ff56d2b6cad8b62))
* **internal:** codegen related update ([62bb43a](https://github.com/sentdm/sent-dm-typescript/commit/62bb43a8cdc56d3ffde3b0f0956d9d15e0cb9f6e))
* **internal:** codegen related update ([57db8bd](https://github.com/sentdm/sent-dm-typescript/commit/57db8bd09ea4fe553c7205f54033d7906ceb9b06))
* **internal:** codegen related update ([4809458](https://github.com/sentdm/sent-dm-typescript/commit/480945876f28d91ae64d29d873f22b6842427214))
* **internal:** codegen related update ([6bc3047](https://github.com/sentdm/sent-dm-typescript/commit/6bc304740f9d1aa64379e50a50565944698e3f2d))
* **internal:** codegen related update ([6a5d8fe](https://github.com/sentdm/sent-dm-typescript/commit/6a5d8feac2c4de91c4a10fc42dff41a7903bae9e))
* **internal:** codegen related update ([f085de1](https://github.com/sentdm/sent-dm-typescript/commit/f085de140d71af9798ebb0c4f419fdfaea467421))
* **internal:** fix MCP Dockerfiles so they can be built without buildkit ([1f9a560](https://github.com/sentdm/sent-dm-typescript/commit/1f9a560ea6cb47a91f6d120c289f6405c7a39e2a))
* **internal:** fix MCP Dockerfiles so they can be built without buildkit ([00c1562](https://github.com/sentdm/sent-dm-typescript/commit/00c156226476460526105ecc60da00c4026a6f68))
* **internal:** move stringifyQuery implementation to internal function ([8222503](https://github.com/sentdm/sent-dm-typescript/commit/82225030eb43318f4e364c5dfddf0dce656980cb))
* **internal:** update dependencies to address dependabot vulnerabilities ([9d2a513](https://github.com/sentdm/sent-dm-typescript/commit/9d2a5139c26f42e5a71396b0a225fc9fcdc3e73a))
* **internal:** use x-stainless-mcp-client-envs header for MCP remote code tool calls ([2bf2d10](https://github.com/sentdm/sent-dm-typescript/commit/2bf2d100c358c4288c108fc21f2d1f30b8e847aa))
* **mcp-server:** improve instructions ([b56b908](https://github.com/sentdm/sent-dm-typescript/commit/b56b90826d7f0a8ddfe39dcf2909619840473318))
* **mcp-server:** return access instructions for 404 without API key ([56b399f](https://github.com/sentdm/sent-dm-typescript/commit/56b399f8b8a1fa1c253ee56991a283179c574036))

## 0.8.0 (2026-02-18)

Full Changelog: [v0.7.2...v0.8.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.7.2...v0.8.0)

### Features

* **api:** manual updates ([6998d05](https://github.com/sentdm/sent-dm-typescript/commit/6998d0515bc4a502f10e9694ccc08b8c7d6d8c31))
* **api:** manual updates ([60fa7ef](https://github.com/sentdm/sent-dm-typescript/commit/60fa7ef2131f6240f608584fd243b2698d9e706f))
* **api:** manual updates ([da3410b](https://github.com/sentdm/sent-dm-typescript/commit/da3410bd3b08e261bcd5d5da3934d32fb8132ac2))

## 0.7.2 (2026-02-18)

Full Changelog: [v0.7.1...v0.7.2](https://github.com/sentdm/sent-dm-typescript/compare/v0.7.1...v0.7.2)

### Chores

* **internal/client:** fix form-urlencoded requests ([ca89b18](https://github.com/sentdm/sent-dm-typescript/commit/ca89b1875330d5ebec7ae8892e54243fffc2264b))

## 0.7.1 (2026-02-16)

Full Changelog: [v0.7.0...v0.7.1](https://github.com/sentdm/sent-dm-typescript/compare/v0.7.0...v0.7.1)

### Chores

* update SDK settings ([6cb9b55](https://github.com/sentdm/sent-dm-typescript/commit/6cb9b559ddee899b743e05c66eee3c88a00e156b))

## 0.7.0 (2026-02-16)

Full Changelog: [v0.6.1...v0.7.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.6.1...v0.7.0)

### Features

* **api:** manual updates ([10f0505](https://github.com/sentdm/sent-dm-typescript/commit/10f05056ba63b0898066760b3c10affebdcfd3f6))

## 0.6.1 (2026-02-12)

Full Changelog: [v0.6.0...v0.6.1](https://github.com/sentdm/sent-dm-typescript/compare/v0.6.0...v0.6.1)

### Chores

* **internal:** avoid type checking errors with ts-reset ([e7b5c33](https://github.com/sentdm/sent-dm-typescript/commit/e7b5c3330105ec380d0f46b7b8d0e83f270ef697))

## 0.6.0 (2026-02-10)

Full Changelog: [v0.5.2...v0.6.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.5.2...v0.6.0)

### Features

* **api:** api update ([3c96e43](https://github.com/sentdm/sent-dm-typescript/commit/3c96e43fefa54c134e654106f35d10143a3be94c))

## 0.5.2 (2026-02-06)

Full Changelog: [v0.5.1...v0.5.2](https://github.com/sentdm/sent-dm-typescript/compare/v0.5.1...v0.5.2)

### Bug Fixes

* **client:** avoid removing abort listener too early ([9520f5c](https://github.com/sentdm/sent-dm-typescript/commit/9520f5ce6637464ef4b121813befbeacaa324755))


### Chores

* **client:** restructure abort controller binding ([2ceef5b](https://github.com/sentdm/sent-dm-typescript/commit/2ceef5bc3ee9a254a1c5118c6ad40b199f641019))
* **internal:** upgrade pnpm ([427085a](https://github.com/sentdm/sent-dm-typescript/commit/427085aae80d84bec9eef9f3286cc34a61f21580))

## 0.5.1 (2026-02-04)

Full Changelog: [v0.5.0...v0.5.1](https://github.com/sentdm/sent-dm-typescript/compare/v0.5.0...v0.5.1)

### Bug Fixes

* **client:** avoid memory leak with abort signals ([8c15797](https://github.com/sentdm/sent-dm-typescript/commit/8c15797a3ecd20acd88c145902e9ab369a33a10e))


### Chores

* **client:** do not parse responses with empty content-length ([3ee3441](https://github.com/sentdm/sent-dm-typescript/commit/3ee3441ca3e3ff41b298e4bf3b4faefc16073d6b))

## 0.5.0 (2026-01-28)

Full Changelog: [v0.4.0...v0.5.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.4.0...v0.5.0)

### Features

* **api:** manual updates ([09f29ad](https://github.com/sentdm/sent-dm-typescript/commit/09f29ad361669373580722f1de69e3c207aebc29))

## 0.4.0 (2026-01-28)

Full Changelog: [v0.3.7...v0.4.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.3.7...v0.4.0)

### Features

* **api:** manual updates ([4c57cae](https://github.com/sentdm/sent-dm-typescript/commit/4c57cae4ca6794507427a8fcc99bdddbe1187823))

## 0.3.7 (2026-01-28)

Full Changelog: [v0.3.6...v0.3.7](https://github.com/sentdm/sent-dm-typescript/compare/v0.3.6...v0.3.7)

### Chores

* update SDK settings ([52a7c85](https://github.com/sentdm/sent-dm-typescript/commit/52a7c854f93c3e868d8ee2eace3fc03b4fa30cf8))

## 0.3.6 (2026-01-28)

Full Changelog: [v0.3.5...v0.3.6](https://github.com/sentdm/sent-dm-typescript/compare/v0.3.5...v0.3.6)

### Chores

* update SDK settings ([6c569e4](https://github.com/sentdm/sent-dm-typescript/commit/6c569e459448794b7ad9aff721dc31154d65321f))

## 0.3.5 (2026-01-28)

Full Changelog: [v0.3.4...v0.3.5](https://github.com/sentdm/sent-dm-typescript/compare/v0.3.4...v0.3.5)

### Chores

* update SDK settings ([fdb03bb](https://github.com/sentdm/sent-dm-typescript/commit/fdb03bb9fbc2fa9275027f48c006353f9e3fb532))

## 0.3.4 (2026-01-28)

Full Changelog: [v0.3.3...v0.3.4](https://github.com/sentdm/sent-dm-typescript/compare/v0.3.3...v0.3.4)

### Chores

* update SDK settings ([a120a9d](https://github.com/sentdm/sent-dm-typescript/commit/a120a9da87629bcd2b2d6f9eaef0a354779a29a7))

## 0.3.3 (2026-01-28)

Full Changelog: [v0.3.2...v0.3.3](https://github.com/sentdm/sent-dm-typescript/compare/v0.3.2...v0.3.3)

### Chores

* update SDK settings ([c863b39](https://github.com/sentdm/sent-dm-typescript/commit/c863b39962a3fba9f3615845a78d267c1e4a5ded))

## 0.3.2 (2026-01-28)

Full Changelog: [v0.3.1...v0.3.2](https://github.com/sentdm/sent-dm-typescript/compare/v0.3.1...v0.3.2)

### Chores

* update SDK settings ([2e04a9e](https://github.com/sentdm/sent-dm-typescript/commit/2e04a9e44294e38af2f7ddab597f692aef88b04f))

## 0.3.1 (2026-01-27)

Full Changelog: [v0.3.0...v0.3.1](https://github.com/sentdm/sent-dm-typescript/compare/v0.3.0...v0.3.1)

### Chores

* update SDK settings ([ec6da05](https://github.com/sentdm/sent-dm-typescript/commit/ec6da056f56bf87e57e7ed300e820ff31278052d))

## 0.3.0 (2026-01-27)

Full Changelog: [v0.2.0...v0.3.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.2.0...v0.3.0)

### Features

* **api:** manual updates ([252720c](https://github.com/sentdm/sent-dm-typescript/commit/252720cbb67a3b02d44aa3aba923f8ae889865b6))

## 0.2.0 (2026-01-27)

Full Changelog: [v0.1.0...v0.2.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.1.0...v0.2.0)

### Features

* **api:** api update ([90af63d](https://github.com/sentdm/sent-dm-typescript/commit/90af63def1b37c62cd10d818db86835eaa64e3cf))
* **api:** api update ([3c42d45](https://github.com/sentdm/sent-dm-typescript/commit/3c42d45342ead25067d7d07660332bfee2588261))
* **api:** api update ([6bcd93b](https://github.com/sentdm/sent-dm-typescript/commit/6bcd93b49152c503583a8835efd16b0b21d4d353))
* **api:** manual updates ([6afef55](https://github.com/sentdm/sent-dm-typescript/commit/6afef551585e5a32567be6237570f7faac3a28c1))
* **api:** manual updates ([bb13ec3](https://github.com/sentdm/sent-dm-typescript/commit/bb13ec38564a88ab10f355310d517fee4063bc5b))
* **api:** manual updates ([409a82f](https://github.com/sentdm/sent-dm-typescript/commit/409a82f1b482acd42483ca2f2cf0d0476bb858d6))
* **api:** manual updates ([453d073](https://github.com/sentdm/sent-dm-typescript/commit/453d073a13c4e3249284a5f7a86227bf16a7d5b1))
* **api:** manual updates ([def2439](https://github.com/sentdm/sent-dm-typescript/commit/def2439e2765ff44f9b33e5569bf95db85981bb5))
* **api:** manual updates ([e1026b2](https://github.com/sentdm/sent-dm-typescript/commit/e1026b220ac28c5c5342a89ce24dcaba45a99630))


### Chores

* sync repo ([4bb2575](https://github.com/sentdm/sent-dm-typescript/commit/4bb2575a638990cbe3c857bd2fee94a72e310f7e))
* update SDK settings ([5054c78](https://github.com/sentdm/sent-dm-typescript/commit/5054c78cb36d45963afe72c8c1e5e714a71ddf29))
* update SDK settings ([bc49029](https://github.com/sentdm/sent-dm-typescript/commit/bc49029b92788f378dfaf385fdf73342e941944d))
* update SDK settings ([7e0f5e5](https://github.com/sentdm/sent-dm-typescript/commit/7e0f5e54dfef8fbb28e7621da1a1ae33722a0252))
* update SDK settings ([a380082](https://github.com/sentdm/sent-dm-typescript/commit/a3800828e740feb6530b127940a9fd4180b19b20))
* update SDK settings ([71675f9](https://github.com/sentdm/sent-dm-typescript/commit/71675f9ee4d99832f05aa3ed43866e5886d05505))
* update SDK settings ([fa959a9](https://github.com/sentdm/sent-dm-typescript/commit/fa959a9e670e0857672241f40a68f23d37c2c405))

## 0.1.0 (2026-01-27)

Full Changelog: [v0.0.1...v0.1.0](https://github.com/sentdm/sent-dm-typescript/compare/v0.0.1...v0.1.0)

### Features

* **api:** api update ([90af63d](https://github.com/sentdm/sent-dm-typescript/commit/90af63def1b37c62cd10d818db86835eaa64e3cf))
* **api:** api update ([3c42d45](https://github.com/sentdm/sent-dm-typescript/commit/3c42d45342ead25067d7d07660332bfee2588261))
* **api:** api update ([6bcd93b](https://github.com/sentdm/sent-dm-typescript/commit/6bcd93b49152c503583a8835efd16b0b21d4d353))
* **api:** manual updates ([6afef55](https://github.com/sentdm/sent-dm-typescript/commit/6afef551585e5a32567be6237570f7faac3a28c1))
* **api:** manual updates ([bb13ec3](https://github.com/sentdm/sent-dm-typescript/commit/bb13ec38564a88ab10f355310d517fee4063bc5b))
* **api:** manual updates ([409a82f](https://github.com/sentdm/sent-dm-typescript/commit/409a82f1b482acd42483ca2f2cf0d0476bb858d6))
* **api:** manual updates ([453d073](https://github.com/sentdm/sent-dm-typescript/commit/453d073a13c4e3249284a5f7a86227bf16a7d5b1))
* **api:** manual updates ([def2439](https://github.com/sentdm/sent-dm-typescript/commit/def2439e2765ff44f9b33e5569bf95db85981bb5))
* **api:** manual updates ([e1026b2](https://github.com/sentdm/sent-dm-typescript/commit/e1026b220ac28c5c5342a89ce24dcaba45a99630))


### Chores

* sync repo ([4bb2575](https://github.com/sentdm/sent-dm-typescript/commit/4bb2575a638990cbe3c857bd2fee94a72e310f7e))
* update SDK settings ([5054c78](https://github.com/sentdm/sent-dm-typescript/commit/5054c78cb36d45963afe72c8c1e5e714a71ddf29))
* update SDK settings ([bc49029](https://github.com/sentdm/sent-dm-typescript/commit/bc49029b92788f378dfaf385fdf73342e941944d))
* update SDK settings ([7e0f5e5](https://github.com/sentdm/sent-dm-typescript/commit/7e0f5e54dfef8fbb28e7621da1a1ae33722a0252))
* update SDK settings ([a380082](https://github.com/sentdm/sent-dm-typescript/commit/a3800828e740feb6530b127940a9fd4180b19b20))
* update SDK settings ([71675f9](https://github.com/sentdm/sent-dm-typescript/commit/71675f9ee4d99832f05aa3ed43866e5886d05505))
* update SDK settings ([fa959a9](https://github.com/sentdm/sent-dm-typescript/commit/fa959a9e670e0857672241f40a68f23d37c2c405))
