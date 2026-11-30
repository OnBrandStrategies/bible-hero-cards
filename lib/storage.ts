import { mkdir, readFile, rm, writeFile } from "fs/promises";
import path from "path";
import { hasSupabase } from "@/lib/config";
import { getSupabase } from "@/lib/db/supabase";

const BUCKET = "card-assets";

function localPath(key: string): string {
  if (!/^[a-z0-9/_-]+\.(png|jpe?g|webp|pdf)$/i.test(key)) {
    throw new Error("Invalid storage key");
  }
  const root = path.resolve(process.cwd(), ".data", "blobs");
  const full = path.resolve(root, key);
  if (!full.startsWith(root + path.sep)) throw new Error("Invalid storage key");
  return full;
}

export async function putObject(key: string, bytes: Buffer, contentType: string): Promise<void> {
  if (hasSupabase()) {
    const supabase = getSupabase();
    const { error } = await supabase.storage.from(BUCKET).upload(key, bytes, {
      contentType,
      upsert: true,
    });
    if (error) throw new Error(error.message);
    return;
  }
  const full = localPath(key);
  await mkdir(path.dirname(full), { recursive: true });
  await writeFile(full, bytes);
}

export async function getObject(key: string): Promise<Buffer | null> {
  if (hasSupabase()) {
    return readPrivate(key);
  }
  try {
    return await readFile(localPath(key));
  } catch {
    return null;
  }
}

/**
 * Kid photos and card files stay in a private bucket. The server reads them
 * through a signed URL that expires in a minute, then discards the URL.
 */
async function readPrivate(key: string): Promise<Buffer | null> {
  const supabase = getSupabase();
  const signed = await supabase.storage.from(BUCKET).createSignedUrl(key, 60);
  if (!signed.error && signed.data?.signedUrl) {
    const response = await fetch(signed.data.signedUrl);
    if (response.ok) return Buffer.from(await response.arrayBuffer());
  }
  const downloaded = await supabase.storage.from(BUCKET).download(key);
  if (downloaded.error || !downloaded.data) return null;
  return Buffer.from(await downloaded.data.arrayBuffer());
}

export async function deleteObject(key: string): Promise<void> {
  if (hasSupabase()) {
    await getSupabase().storage.from(BUCKET).remove([key]);
    return;
  }
  try {
    await rm(localPath(key), { force: true });
  } catch {
    /* already gone */
  }
}
