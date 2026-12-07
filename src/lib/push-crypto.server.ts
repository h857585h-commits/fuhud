import { p256 } from '@noble/curves/nist.js';
import { buildPushPayload } from '@block65/webcrypto-web-push';

const encode = (bytes: Uint8Array) => Buffer.from(bytes).toString('base64url');
/** Deterministic keypair from an app-only secret; no private key is stored in source or returned to callers. */
export async function pushKeys(seed: string) {
  for (let counter = 0; counter < 5; counter++) {
    const raw = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`fahud-web-push-v1:${seed}:${counter}`)));
    try { return { privateKey: encode(raw), publicKey: encode(p256.getPublicKey(raw, false)), subject: 'https://fuhud.lovable.app' }; } catch { /* retry invalid curve scalar */ }
  }
  throw new Error('تعذّر إعداد مفاتيح الإشعارات');
}
export async function encryptedPush(seed: string, subscription: { endpoint: string; p256dh: string; auth: string }, message: { title: string; body: string; href: string; tag: string }) {
  return buildPushPayload({ data: JSON.stringify(message), options: { ttl: 1800, urgency: 'high' } }, { endpoint: subscription.endpoint, expirationTime: null, keys: { p256dh: subscription.p256dh, auth: subscription.auth } }, await pushKeys(seed));
}
