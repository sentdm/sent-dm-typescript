// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as WebhooksAPI from './webhooks';
import { APIPromise } from '../core/api-promise';
import { buildHeaders } from '../internal/headers';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

/**
 * The people who can sign in to your organization, and what each may do.
 *
 * Users are dashboard access and nothing else — they do not send, and removing one does not affect traffic. An API key is not a user: it belongs to the organization or to a sender profile, so revoking a person's access leaves your integration running.
 */
export class Users extends APIResource {
  /**
   * Retrieves detailed information about a specific user in an organization or
   * profile. Any account role can read a member. The owner entry in the list uses
   * the account ID and has no membership record here.
   *
   * @example
   * ```ts
   * const apiResponseOfUser = await client.users.retrieve(
   *   '880e8400-e29b-41d4-a716-446655440003',
   * );
   * ```
   */
  retrieve(
    userID: string,
    params: UserRetrieveParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<APIResponseOfUser> {
    const { 'x-profile-id': xProfileID } = params ?? {};
    return this._client.get(path`/v3/users/${userID}`, {
      ...options,
      headers: buildHeaders([
        { ...(xProfileID != null ? { 'x-profile-id': xProfileID } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * Lists users of the selected account, including pending invitations. Any account
   * role can read the list. The first entry represents the owner and uses the
   * account ID. It cannot be managed through the individual user routes.
   *
   * @example
   * ```ts
   * const apiResponseOfUsersList = await client.users.list();
   * ```
   */
  list(
    params: UserListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<APIResponseOfUsersList> {
    const { 'x-profile-id': xProfileID } = params ?? {};
    return this._client.get('/v3/users', {
      ...options,
      headers: buildHeaders([
        { ...(xProfileID != null ? { 'x-profile-id': xProfileID } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * Sends an invitation to a user to join the organization or profile with a
   * specific role. Requires an owner, an admin or an admin API key. A successful
   * response records the invitation; email delivery is asynchronous. Tokens expire
   * after 7 days. Reinviting a pending member replaces the token and updates the
   * role, keeping the original ID and creation time. An email that is already an
   * active member is refused with 409, and their role is changed with PATCH
   * /v3/users/{userId}.
   *
   * @example
   * ```ts
   * const apiResponseOfUser = await client.users.invite();
   * ```
   */
  invite(params: UserInviteParams, options?: RequestOptions): APIPromise<APIResponseOfUser> {
    const { 'Idempotency-Key': idempotencyKey, 'x-profile-id': xProfileID, ...body } = params;
    return this._client.post('/v3/users', {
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
   * Removes a user's access to an organization or profile. Requires admin role: a
   * signed-in admin, or an API key issued with the admin role. You cannot remove
   * yourself or remove the last admin.
   *
   * @example
   * ```ts
   * await client.users.remove(
   *   'aa0e8400-e29b-41d4-a716-446655440005',
   * );
   * ```
   */
  remove(
    userID: string,
    params: UserRemoveParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<void> {
    const { 'x-profile-id': xProfileID, ...body } = params ?? {};
    return this._client.delete(path`/v3/users/${userID}`, {
      body,
      ...options,
      headers: buildHeaders([
        { Accept: '*/*', ...(xProfileID != null ? { 'x-profile-id': xProfileID } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * Updates a user's role in the organization or profile. Requires admin role: a
   * signed-in admin, or an API key issued with the admin role. You cannot change
   * your own role or demote the last admin.
   *
   * @example
   * ```ts
   * const apiResponseOfUser = await client.users.updateRole(
   *   'aa0e8400-e29b-41d4-a716-446655440005',
   * );
   * ```
   */
  updateRole(
    userID: string,
    params: UserUpdateRoleParams,
    options?: RequestOptions,
  ): APIPromise<APIResponseOfUser> {
    const { 'Idempotency-Key': idempotencyKey, 'x-profile-id': xProfileID, ...body } = params;
    return this._client.patch(path`/v3/users/${userID}`, {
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
export interface APIResponseOfUser {
  /**
   * User response for v3 API
   */
  data?: UserResponse | null;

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
export interface APIResponseOfUsersList {
  /**
   * The users in the organization.
   */
  data?: UsersList | null;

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
 * User response for v3 API
 */
export interface UserResponse {
  /**
   * User unique identifier
   */
  id?: string;

  /**
   * When the user was added to the organization
   */
  created_at?: string;

  /**
   * Which customer owns this — the key's own, or the profile named in x-profile-id.
   * Says whose resource this is, which the resource's own id does not.
   */
  customer_id?: string;

  /**
   * User email address
   */
  email?: string;

  /**
   * When the user was invited
   */
  invited_at?: string | null;

  /**
   * When the user last logged in
   */
  last_login_at?: string | null;

  /**
   * User full name
   */
  name?: string;

  /**
   * Account role: admin, billing, developer or owner. Only the user list includes
   * the owner.
   */
  role?: string;

  /**
   * User status: active, invited, suspended, rejected
   */
  status?: string;

  /**
   * When the user record was last updated
   */
  updated_at?: string | null;
}

/**
 * The users in the organization.
 */
export interface UsersList {
  /**
   * Pagination metadata for list responses
   */
  pagination?: WebhooksAPI.PaginationMeta;

  /**
   * The users on this page.
   */
  users?: Array<UserResponse>;
}

export interface UserRetrieveParams {
  /**
   * An organization can select one of its profiles. The caller's own UUID leaves
   * scope unchanged. A profile key cannot select another account.
   */
  'x-profile-id'?: string;
}

export interface UserListParams {
  /**
   * An organization can select one of its profiles. The caller's own UUID leaves
   * scope unchanged. A profile key cannot select another account.
   */
  'x-profile-id'?: string;
}

export interface UserInviteParams {
  /**
   * Body param: One email address, up to 254 characters after trimming. No display
   * name, internal whitespace, controls, commas or semicolons.
   */
  email?: string;

  /**
   * Body param: User full name (required)
   */
  name?: string;

  /**
   * Body param: Required: admin, billing or developer. Matched ignoring case.
   */
  role?: string;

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

export interface UserRemoveParams {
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

export interface UserUpdateRoleParams {
  /**
   * Body param: Required: admin, billing or developer. Matched ignoring case.
   */
  role?: string;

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

export declare namespace Users {
  export {
    type APIResponseOfUser as APIResponseOfUser,
    type APIResponseOfUsersList as APIResponseOfUsersList,
    type UserResponse as UserResponse,
    type UsersList as UsersList,
    type UserRetrieveParams as UserRetrieveParams,
    type UserListParams as UserListParams,
    type UserInviteParams as UserInviteParams,
    type UserRemoveParams as UserRemoveParams,
    type UserUpdateRoleParams as UserUpdateRoleParams,
  };
}
