export async function computeHmac(keyHex: string, message: string): Promise<string> {
    const key = await crypto.subtle.importKey(
        "raw", Uint8Array.fromHex(keyHex), {name: "HMAC", hash: "SHA-256"}, false, ["sign"]
    );
    const data = new TextEncoder().encode(message);
    const signature = await crypto.subtle.sign("HMAC", key, data);
    return new Uint8Array(signature).toHex();
}