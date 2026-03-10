import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { cakeCategories } from "@/data/cakes";
import { getUserFromRequest } from "@/lib/server/auth";
import { updateDb } from "@/lib/server/db";
import type { CakeCategory } from "@/types/cake";

const parseCommaValues = (value: string) =>
  value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

const normalizeName = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

async function saveUploadedImage(file: File) {
  const buffer = Buffer.from(await file.arrayBuffer());
  const extension = file.name.split(".").pop()?.toLowerCase() || "jpg";
  const safeExt = /^(png|jpg|jpeg|webp)$/i.test(extension) ? extension : "jpg";
  const filename = `cake-${Date.now()}-${randomUUID().slice(0, 6)}.${safeExt}`;
  const uploadDirectory = path.join(process.cwd(), "public", "uploads");
  await mkdir(uploadDirectory, { recursive: true });
  await writeFile(path.join(uploadDirectory, filename), buffer);
  return `/uploads/${filename}`;
}

export async function POST(request: NextRequest) {
  const user = await getUserFromRequest(request);
  if (!user || user.role !== "admin") {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const formData = await request.formData();
  const name = String(formData.get("name") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim() as CakeCategory;
  const description = String(formData.get("description") ?? "").trim();
  const flavorsInput = String(formData.get("flavors") ?? "").trim();
  const galleryInput = String(formData.get("gallery") ?? "").trim();
  const sizeLabel = String(formData.get("sizeLabel") ?? "").trim();
  const servings = String(formData.get("servings") ?? "").trim();
  const rating = Number(formData.get("rating"));
  const price = Number(formData.get("price"));
  const imageUrlInput = String(formData.get("imageUrl") ?? "").trim();
  const imageFile = formData.get("imageFile");

  if (
    !name ||
    !description ||
    !flavorsInput ||
    !sizeLabel ||
    !servings ||
    Number.isNaN(price) ||
    price <= 0 ||
    !cakeCategories.includes(category)
  ) {
    return NextResponse.json({ message: "Invalid form values." }, { status: 400 });
  }

  let image = imageUrlInput;
  if (imageFile instanceof File && imageFile.size > 0) {
    image = await saveUploadedImage(imageFile);
  }

  if (!image) {
    return NextResponse.json({ message: "Provide an image URL or upload a file." }, { status: 400 });
  }

  const flavors = parseCommaValues(flavorsInput);
  const gallery = parseCommaValues(galleryInput);
  const safeRating = Number.isNaN(rating) ? 4.5 : Math.min(5, Math.max(1, rating));
  const id = normalizeName(name) || `cake-${Date.now()}`;

  await updateDb((current) => ({
    ...current,
    customCakes: [
      ...current.customCakes,
      {
        id,
        name,
        category,
        image,
        gallery: [image, ...gallery],
        description,
        flavors: flavors.length ? flavors : ["Vanilla"],
        sizes: [{ label: sizeLabel, servings, price: Math.floor(price) }],
        rating: safeRating,
      },
    ],
  }));

  return NextResponse.json({ message: "Cake added successfully." });
}
