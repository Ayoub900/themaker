/**
 * Adds the catalogue pieces that are in prisma/data/products.ts but not yet in
 * the database — and nothing else. Unlike `db:seed` it never touches the admin
 * account, existing products, their order, orders or messages.
 *
 *   npx tsx scripts/add-new-products.ts
 */

import { PrismaClient } from "@prisma/client";
import { readFile } from "node:fs/promises";
import path from "node:path";

import { currency } from "../src/config/site.js";
import { productImages } from "../prisma/data/images.js";
import { products } from "../prisma/data/products.js";

const prisma = new PrismaClient();
const UPLOAD_DIR = path.resolve(process.env.UPLOAD_DIR ?? "uploads");

function pixelSize(bytes: Buffer): { width: number; height: number } | null {
  let at = 2;
  while (at + 9 < bytes.length && bytes[at] === 0xff) {
    const marker = bytes[at + 1];
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      return { width: bytes.readUInt16BE(at + 7), height: bytes.readUInt16BE(at + 5) };
    }
    at += 2 + bytes.readUInt16BE(at + 2);
  }
  return null;
}

async function main() {
  const existing = new Set(
    (await prisma.product.findMany({ select: { slug: true } })).map((p) => p.slug),
  );
  const last = await prisma.product.findFirst({
    orderBy: { sortIndex: "desc" },
    select: { sortIndex: true },
  });
  let next = (last?.sortIndex ?? -1) + 1;

  for (const product of products) {
    if (existing.has(product.slug)) continue;

    const images = [];
    for (const image of productImages[product.slug] ?? []) {
      const bytes = await readFile(path.join(UPLOAD_DIR, image.id)).catch(() => null);
      const size = bytes ? pixelSize(bytes) : null;
      if (size) images.push({ id: image.id, alt: image.alt, ...size });
      else console.warn(`  (no upload file for ${image.id})`);
    }

    await prisma.product.create({
      data: {
        slug: product.slug,
        name: product.name,
        reference: product.reference,
        material: product.material,
        collection: product.collection,
        summary: product.summary,
        description: product.description,
        priceCents: product.priceCents,
        currency: currency.code,
        stock: product.stock > 0 ? product.stock : null,
        leadTime: product.leadTime,
        dimensions: product.dimensions,
        weight: product.weight,
        care: product.care,
        imageSlot: product.imageSlot,
        specs: product.specs,
        status: "PUBLISHED",
        featured: product.featured,
        sortIndex: next++,
        seoTitle: `${product.name} — ${product.material}`,
        seoDescription: product.summary,
        images,
      },
    });
    console.log(`  added ${product.slug} (${images.length} photos)`);
  }
  console.log("done");
}

main().finally(() => prisma.$disconnect());
