import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import { PrismaClient } from "../generated/prisma/client";
import type { DatabaseHealthStatus } from "../types";
import { validateDatabaseEnv } from "./env";

const globalForPrisma = globalThis as unknown as {
  prismaPool: Pool | undefined;
  prismaClient: PrismaClient | undefined;
};

/**
 * Error thrown when Prisma Client cannot be initialized due to invalid configuration.
 */
export class DatabaseConfigurationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "DatabaseConfigurationError";
  }
}

/**
 * Returns the shared PostgreSQL connection pool and Prisma 7 Client singleton.
 * Uses @prisma/adapter-pg as required by Prisma 7 for PostgreSQL.
 */
export function getPrismaClient(): PrismaClient {
  if (globalForPrisma.prismaClient) {
    return globalForPrisma.prismaClient;
  }

  const envCheck = validateDatabaseEnv();
  if (!envCheck.ok) {
    throw new DatabaseConfigurationError(envCheck.message);
  }

  const pool =
    globalForPrisma.prismaPool ??
    new Pool({
      connectionString: envCheck.databaseUrl,
      max: 10,
      connectionTimeoutMillis: 5000,
    });

  const adapter = new PrismaPg(pool);
  const client = new PrismaClient({ adapter });

  if (process.env.NODE_ENV !== "production") {
    globalForPrisma.prismaPool = pool;
    globalForPrisma.prismaClient = client;
  }

  return client;
}

/**
 * Executes a non-destructive read-only query (`SELECT 1`) to verify PostgreSQL
 * connectivity without leaking credentials or connection strings.
 */
export async function verifyDatabaseConnection(): Promise<DatabaseHealthStatus> {
  const checkedAt = new Date().toISOString();
  const envCheck = validateDatabaseEnv();

  if (!envCheck.ok) {
    return {
      connected: false,
      configured: false,
      provider: "postgresql",
      message: envCheck.message,
      checkedAt,
    };
  }

  const startedAt = Date.now();

  try {
    const prisma = getPrismaClient();
    await prisma.$queryRaw`SELECT 1`;
    return {
      connected: true,
      configured: true,
      provider: "postgresql",
      latencyMs: Date.now() - startedAt,
      message: "PostgreSQL connection verified via Prisma 7.",
      checkedAt,
    };
  } catch (error) {
    const safeErrorCode =
      typeof error === "object" && error !== null && "code" in error
        ? String((error as { code: unknown }).code)
        : undefined;

    console.error("[IDS Database Health Check Error]", {
      code: safeErrorCode ?? "UNKNOWN",
      name: error instanceof Error ? error.name : "Error",
    });

    return {
      connected: false,
      configured: true,
      provider: "postgresql",
      latencyMs: Date.now() - startedAt,
      message:
        "Unable to connect to the PostgreSQL database. Verify that PostgreSQL is running, the database exists, and credentials in .env are accurate.",
      checkedAt,
    };
  }
}
