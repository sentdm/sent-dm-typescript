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
   * profile. Requires developer role or higher.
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
   * Retrieves all users who have access to the organization or profile identified by
   * the API key, including their roles and status. Shows invited users (pending
   * acceptance) and active users. Requires developer role or higher.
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
   * specific role. Requires admin role: a signed-in admin, or an API key issued with
   * the admin role. The user will receive an invitation email with a token to
   * accept. Invitation tokens expire after 7 days. Inviting someone whose invitation
   * is still pending sends it again with the role given; an email that is already an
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
  remove(userID: string, params: UserRemoveParams, options?: RequestOptions): APIPromise<void> {
    const { 'x-profile-id': xProfileID, ...body } = params;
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
   * User role in the organization: admin, billing, developer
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
   * Profile UUID to scope the request to a child profile. Only organization API keys
   * can use this header. The profile must belong to the calling organization.
   */
  'x-profile-id'?: string;
}

export interface UserListParams {
  /**
   * Profile UUID to scope the request to a child profile. Only organization API keys
   * can use this header. The profile must belong to the calling organization.
   */
  'x-profile-id'?: string;
}

export interface UserInviteParams {
  /**
   * Body param: User email address (required)
   */
  email?: string;

  /**
   * Body param: User full name (required)
   */
  name?: string;

  /**
   * Body param: User role: admin, billing, or developer (required)
   */
  role?: string;

  /**
   * Body param: Sandbox flag - when true, the operation is simulated without side
   * effects Useful for testing integrations without actual execution
   */
  sandbox?: boolean;

  /**
   * Header param: Unique key to ensure idempotent request processing. Must be 1-255
   * alphanumeric characters, hyphens, or underscores. Responses are cached for 24
   * hours per key per customer.
   */
  'Idempotency-Key'?: string;

  /**
   * Header param: Profile UUID to scope the request to a child profile. Only
   * organization API keys can use this header. The profile must belong to the
   * calling organization.
   */
  'x-profile-id'?: string;
}

export interface UserRemoveParams {
  /**
   * Body param: Sandbox flag - when true, the operation is simulated without side
   * effects Useful for testing integrations without actual execution
   */
  sandbox?: boolean;

  /**
   * Header param: Profile UUID to scope the request to a child profile. Only
   * organization API keys can use this header. The profile must belong to the
   * calling organization.
   */
  'x-profile-id'?: string;
}

export interface UserUpdateRoleParams {
  /**
   * Body param: User role: admin, billing, or developer (required)
   */
  role?: string;

  /**
   * Body param: Sandbox flag - when true, the operation is simulated without side
   * effects Useful for testing integrations without actual execution
   */
  sandbox?: boolean;

  /**
   * Header param: Unique key to ensure idempotent request processing. Must be 1-255
   * alphanumeric characters, hyphens, or underscores. Responses are cached for 24
   * hours per key per customer.
   */
  'Idempotency-Key'?: string;

  /**
   * Header param: Profile UUID to scope the request to a child profile. Only
   * organization API keys can use this header. The profile must belong to the
   * calling organization.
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
