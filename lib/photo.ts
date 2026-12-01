import sharp from "sharp";

export async function normalizePhoto(dataUrl: string): Promise<Buffer> {
  const match = /^data:(image\/(?:jpeg|png|webp));base64,([a-z0-9+/=\r\n]+)$/i.exec(dataUrl.trim());
  if (!match) throw new Error("Upload a JPG, PNG, or WebP photo.");
  const bytes = Buffer.from(match[2], "base64");
  if (bytes.length < 32 || bytes.length > 5_000_000) {
    throw new Error("Use a photo under 5 MB.");
  }
  if (!looksLikeImage(bytes)) throw new Error("That file is not a photo we can use.");
  // Re-encode so GPS and other EXIF data are not stored.
  return sharp(bytes, { failOn: "error" })
    .rotate()
    .resize(800, 800, { fit: "cover" })
    .jpeg({ quality: 82 })
    .toBuffer();
}

function looksLikeImage(bytes: Buffer): boolean {
  if (bytes[0] === 0xff && bytes[1] === 0xd8) return true;
  if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) return true;
  const riff = bytes.subarray(0, 4).toString("ascii");
  const webp = bytes.subarray(8, 12).toString("ascii");
  return riff === "RIFF" && webp === "WEBP";
}
