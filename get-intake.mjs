import { getStore } from '@netlify/blobs';

export async function handler(event) {
  try {
    const id = (event.queryStringParameters && event.queryStringParameters.id) || '';
    if (!id) return { statusCode: 400, body: 'Missing id' };

    const store = getStore('intakes');
    const record = await store.get(id, { type: 'json' });
    if (!record) return { statusCode: 404, body: 'Not found' };

    return { statusCode: 200, headers: { 'content-type': 'application/json' }, body: JSON.stringify(record) };
  } catch (err) {
    console.error(err);
    return { statusCode: 500, body: 'Failed to load intake' };
  }
}
