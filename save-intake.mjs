import { getStore } from '@netlify/blobs';
import { customAlphabet } from 'nanoid';
const nanoid = customAlphabet('ABCDEFGHJKLMNPQRSTUVWXYZ23456789', 6);

export async function handler(event) {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }
  try {
    const data = JSON.parse(event.body || '{}');
    const id = nanoid();
    const store = getStore('intakes');
    await store.set(id, JSON.stringify({ data, ts: Date.now() }), {
      metadata: { contentType: 'application/json' }
    });
    return { statusCode: 200, headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id }) };
  } catch (err) {
    console.error(err);
    return { statusCode: 500, body: 'Failed to save intake' };
  }
}
