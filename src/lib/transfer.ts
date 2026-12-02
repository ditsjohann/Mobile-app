/**
 * Transfer codes: your whole profile as one copyable string, so progress can move
 * to another phone or browser without an account. Format: `SPARK1-<base64url(JSON)>`.
 */
const PREFIX = 'SPARK1-';
const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';

function utf8(s: string): number[] {
  const out: number[] = [];
  for (const ch of s) {
    const c = ch.codePointAt(0)!;
    if (c < 0x80) out.push(c);
    else if (c < 0x800) out.push(0xc0 | (c >> 6), 0x80 | (c & 63));
    else if (c < 0x10000) out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
    else out.push(0xf0 | (c >> 18), 0x80 | ((c >> 12) & 63), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
  }
  return out;
}

function fromUtf8(b: number[]): string {
  let s = '';
  for (let i = 0; i < b.length; ) {
    const x = b[i++];
    let c: number;
    if (x < 0x80) c = x;
    else if (x < 0xe0) c = ((x & 31) << 6) | (b[i++] & 63);
    else if (x < 0xf0) c = ((x & 15) << 12) | ((b[i++] & 63) << 6) | (b[i++] & 63);
    else c = ((x & 7) << 18) | ((b[i++] & 63) << 12) | ((b[i++] & 63) << 6) | (b[i++] & 63);
    s += String.fromCodePoint(c);
  }
  return s;
}

function toBase64(bytes: number[]) {
  let s = '';
  for (let i = 0; i < bytes.length; i += 3) {
    const n = (bytes[i] << 16) | ((bytes[i + 1] ?? 0) << 8) | (bytes[i + 2] ?? 0);
    s += ABC[(n >> 18) & 63] + ABC[(n >> 12) & 63];
    if (i + 1 < bytes.length) s += ABC[(n >> 6) & 63];
    if (i + 2 < bytes.length) s += ABC[n & 63];
  }
  return s;
}

function fromBase64(s: string) {
  const out: number[] = [];
  let buf = 0;
  let bits = 0;
  for (const ch of s) {
    const v = ABC.indexOf(ch);
    if (v < 0) throw new Error('bad character');
    buf = (buf << 6) | v;
    bits += 6;
    if (bits >= 8) {
      bits -= 8;
      out.push((buf >> bits) & 255);
    }
  }
  return out;
}

export function encodeTransfer(data: unknown): string {
  return PREFIX + toBase64(utf8(JSON.stringify(data)));
}

/** Returns the decoded profile, or throws with a readable message. */
export function decodeTransfer(code: string): Record<string, unknown> {
  const clean = code.replace(/\s+/g, '');
  if (!clean.startsWith(PREFIX)) throw new Error('That doesn’t look like a Daily Spark transfer code.');
  try {
    const data = JSON.parse(fromUtf8(fromBase64(clean.slice(PREFIX.length))));
    if (!data || typeof data !== 'object') throw new Error();
    return data as Record<string, unknown>;
  } catch {
    throw new Error('This code is incomplete or damaged. Copy it again in full.');
  }
}
