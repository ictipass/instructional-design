import { connection, NextResponse } from "next/server";
import { verifyDatabaseConnection } from "../../../lib/prisma";
import type { ApiResponse, DatabaseHealthStatus } from "../../../types";

/**
 * Server-side health check endpoint verifying PostgreSQL connectivity via Prisma 7.
 * Never exposes database credentials or connection strings in responses.
 */
export async function GET(): Promise<NextResponse<ApiResponse<DatabaseHealthStatus>>> {
  await connection();

  const dbStatus = await verifyDatabaseConnection();
  const payload: ApiResponse<DatabaseHealthStatus> = {
    status: dbStatus.connected ? "ok" : "degraded",
    data: dbStatus,
    timestamp: dbStatus.checkedAt,
  };

  return NextResponse.json(payload, {
    status: dbStatus.connected ? 200 : 503,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}
