import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import { cakes as defaultCakes } from "@/data/cakes";
import type { Cake } from "@/types/cake";

export type ServerUser = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: "customer" | "admin";
  createdAt: string;
};

export type ServerSession = {
  id: string;
  userId: string;
  createdAt: string;
};

export type ServerOrder = {
  id: string;
  userId: string;
  customerName: string;
  customerEmail: string;
  phone: string;
  deliveryDate: string;
  location: string;
  instructions: string;
  paymentMethod: "M-Pesa";
  items: Array<{
    key: string;
    cakeId: string;
    name: string;
    image: string;
    flavor: string;
    size: { label: string; servings: string; price: number };
    quantity: number;
  }>;
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: "pending" | "completed" | "cancelled";
  createdAt: string;
};

type DatabaseShape = {
  users: ServerUser[];
  sessions: ServerSession[];
  customCakes: Cake[];
  orders: ServerOrder[];
};

const DB_DIRECTORY = path.join(process.cwd(), "data");
const DB_FILE = path.join(DB_DIRECTORY, "db.json");

const EMPTY_DB: DatabaseShape = {
  users: [],
  sessions: [],
  customCakes: [],
  orders: [],
};

let writeQueue: Promise<void> = Promise.resolve();

async function ensureDbExists() {
  await mkdir(DB_DIRECTORY, { recursive: true });
  try {
    await readFile(DB_FILE, "utf-8");
  } catch {
    await writeFile(DB_FILE, JSON.stringify(EMPTY_DB, null, 2), "utf-8");
  }
}

export async function readDb(): Promise<DatabaseShape> {
  await ensureDbExists();
  const content = await readFile(DB_FILE, "utf-8");
  try {
    const parsed = JSON.parse(content) as Partial<DatabaseShape>;
    return {
      users: parsed.users ?? [],
      sessions: parsed.sessions ?? [],
      customCakes: parsed.customCakes ?? [],
      orders: parsed.orders ?? [],
    };
  } catch {
    return EMPTY_DB;
  }
}

export async function writeDb(next: DatabaseShape) {
  writeQueue = writeQueue.then(async () => {
    await ensureDbExists();
    await writeFile(DB_FILE, JSON.stringify(next, null, 2), "utf-8");
  });
  await writeQueue;
}

export async function updateDb(
  updater: (current: DatabaseShape) => DatabaseShape,
): Promise<DatabaseShape> {
  const current = await readDb();
  const next = updater(current);
  await writeDb(next);
  return next;
}

export async function getAllCakes() {
  const db = await readDb();
  return [...defaultCakes, ...db.customCakes];
}
