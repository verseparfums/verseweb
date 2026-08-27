import { createClient } from "@supabase/supabase-js";
import { env } from "@/lib/env";

const ALLOWED_IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

function sanitizeFileName(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9.-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function createStorageClient() {
  if (!env.SUPABASE_URL || !env.SUPABASE_SERVICE_ROLE_KEY) {
    return null;
  }

  return createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false },
  });
}

async function ensureBucketExists(bucket: string) {
  const client = createStorageClient();
  if (!client) {
    throw new Error("Supabase storage no configurado");
  }

  const { data: buckets, error: listError } = await client.storage.listBuckets();
  if (listError) {
    throw new Error("No se pudo consultar buckets de Supabase");
  }

  const exists = buckets?.some((item) => item.name === bucket);
  if (exists) return client;

  const { error: createError } = await client.storage.createBucket(bucket, {
    public: true,
    allowedMimeTypes: ["image/jpeg", "image/png", "image/webp"],
    fileSizeLimit: 5 * 1024 * 1024,
  });

  if (createError) {
    throw new Error("No se pudo crear bucket de imagenes");
  }

  return client;
}

export async function uploadProductImage(file: File): Promise<string> {
  if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
    throw new Error("Formato de imagen no permitido. Usa JPG, PNG o WEBP.");
  }

  const client = await ensureBucketExists(env.SUPABASE_STORAGE_BUCKET);
  const arrayBuffer = await file.arrayBuffer();
  const safeName = sanitizeFileName(file.name || "producto");
  const path = `products/${Date.now()}-${safeName}`;

  const { error: uploadError } = await client.storage
    .from(env.SUPABASE_STORAGE_BUCKET)
    .upload(path, Buffer.from(arrayBuffer), {
      contentType: file.type,
      upsert: false,
      cacheControl: "3600",
    });

  if (uploadError) {
    throw new Error("No se pudo subir imagen a Supabase Storage");
  }

  const { data } = client.storage.from(env.SUPABASE_STORAGE_BUCKET).getPublicUrl(path);
  if (!data.publicUrl) {
    throw new Error("No se pudo generar URL publica de la imagen");
  }

  return data.publicUrl;
}
