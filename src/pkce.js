export function base64urlEncode(str) {
  return btoa(String.fromCharCode(...str))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

export async function sha256(value) {
  const encoder = new TextEncoder();
  const data = encoder.encode(value);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return new Uint8Array(hash);
}

export async function generatePKCE() {
  const code_verifier = [...Array(64)]
    .map(() => Math.random().toString(36)[2])
    .join("");

  const hash = await sha256(code_verifier);
  const code_challenge = base64urlEncode(hash);

  return { code_verifier, code_challenge };
}
