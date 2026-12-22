function hexToBytes(hex: string): Uint8Array<ArrayBuffer> {
    const bytes = new Uint8Array(hex.length / 2);
    for (let i = 0; i < bytes.length; i++) {
        bytes[i] = parseInt(hex.substring(i * 2, i * 2 + 2), 16);
    }
    return bytes;
}

function bytesToHex(bytes: Uint8Array): string {
    return Array.from(bytes, b => b.toString(16).padStart(2, "0")).join("");
}

export async function computeHmac(keyHex: string, message: string): Promise<string> {
    const key = await crypto.subtle.importKey(
        "raw", hexToBytes(keyHex), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]
    );

    const data = new TextEncoder().encode(message);

    const signature = await crypto.subtle.sign("HMAC", key, data);

    return bytesToHex(new Uint8Array(signature));
}