import CryptoJS from 'crypto-js';

const SECRET = "TWFyZ2FyZXRIYW1pbHRvbiA=";

export function base64UrlEncode(data) {
  // Match PHP: rtrim(strtr(base64_encode($data), "+/", "-_"), "=")
  const base64 = btoa(data);
  return base64
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=/g, '');
}

export function encodeJWT(payload) {
  const header = { alg: "HS256", typ: "JWT" };
  
  const headerEncoded = base64UrlEncode(JSON.stringify(header));
  const payloadEncoded = base64UrlEncode(JSON.stringify(payload));
  
  // Create signature input exactly like PHP
  const signatureInput = `${headerEncoded}.${payloadEncoded}`;
  
  // HMAC-SHA256 with raw binary output (matching PHP's hash_hmac with true)
  const signature = CryptoJS.HmacSHA256(signatureInput, SECRET);
  const signatureRaw = signature.toString(CryptoJS.enc.Latin1); // Raw binary
  
  // Encode the raw signature and make URL-safe
  const signatureEncoded = base64UrlEncode(signatureRaw);
  
  return `${headerEncoded}.${payloadEncoded}.${signatureEncoded}`;
}
