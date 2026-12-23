// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Sent, { toFile } from '@sentdm/sentdm';

const client = new Sent({ apiKey: 'My API Key', baseURL: process.env["TEST_API_BASE_URL"] ?? 'http://127.0.0.1:4010' });

describe('resource senderProfiles', () => {
  // Mock server tests are disabled
  test.skip('create', async () => {
    const responsePromise = client.senderProfiles.create({});
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('retrieve', async () => {
    const responsePromise = client.senderProfiles.retrieve('770e8400-e29b-41d4-a716-446655440002');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('update: only required params', async () => {
    const responsePromise = client.senderProfiles.update('770e8400-e29b-41d4-a716-446655440002', { body: {
    name: 'Example Retail Renamed',
    short_name: 'EXMPL',
    notifications: 'ORGANIZATION',
    sandbox: false,
  } });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('update: required and optional params', async () => {
    const response = await client.senderProfiles.update('770e8400-e29b-41d4-a716-446655440002', {
    body: {
    sandbox: false,
    name: 'Example Retail Renamed',
    short_name: 'EXMPL',
    notifications: 'ORGANIZATION',
    description: null,
  },
    'Idempotency-Key': 'req_abc123_retry1',
  });
  });

  // Mock server tests are disabled
  test.skip('list', async () => {
    const responsePromise = client.senderProfiles.list();
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('list: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(client.senderProfiles.list({ page: 1, page_size: 1 }, { path: '/_stainless_unknown_path' }))
      .rejects
      .toThrow(Sent.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('delete', async () => {
    const responsePromise = client.senderProfiles.delete('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('delete: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(client.senderProfiles.delete('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e', { sandbox: false }, { path: '/_stainless_unknown_path' }))
      .rejects
      .toThrow(Sent.NotFoundError);
  });
});
