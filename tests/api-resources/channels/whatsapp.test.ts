// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Sent, { toFile } from '@sentdm/sentdm';

const client = new Sent({ apiKey: 'My API Key', baseURL: process.env["TEST_API_BASE_URL"] ?? 'http://127.0.0.1:4010' });

describe('resource whatsapp', () => {
  // Mock server tests are disabled
  test.skip('create', async () => {
    const responsePromise = client.channels.whatsapp.create({});
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });
});
