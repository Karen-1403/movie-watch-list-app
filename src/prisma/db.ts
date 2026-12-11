import "dotenv/config";
import postgres from "@prisma/orm-postgres/runtime";
import { contractFromJson } from "@prisma/orm-postgres/static";
import type { Contract } from "./contract.d.js";
import contractJson from "./contract.json" with { type: "json" };

export const contract = contractFromJson<Contract>(contractJson);

export const db = postgres({
  contract,
  url: process.env["DATABASE_URL"]!,
  log: console,
});

export const connectDB = async () => {
  try {
    const connection = await db.runtime().connection();
    await connection.release();
    console.log("Database connection successful");
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error(`Database connection error: ${message}`);
    process.exit(1);
  }
};

export const disconnectDB = async () => {
  await db.close();
};
