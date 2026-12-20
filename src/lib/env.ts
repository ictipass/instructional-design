/**
 * Server-side environment validation utilities.
 * Never exposes secret values or connection credentials in error messages.
 */

const PLACEHOLDER_MARKERS = [
  "CHANGE_ME",
  "your_password_here",
  "randompassword",
] as const;

export type DatabaseConfigValidation =
  | {
      ok: true;
      databaseUrl: string;
    }
  | {
      ok: false;
      reason: "missing" | "invalid" | "placeholder";
      message: string;
    };

/**
 * Validates the server-side `DATABASE_URL` environment variable safely.
 */
export function validateDatabaseEnv(): DatabaseConfigValidation {
  if (typeof window !== "undefined") {
    throw new Error(
      "validateDatabaseEnv() must only be called on the server."
    );
  }

  const rawUrl = process.env.DATABASE_URL?.trim();
  if (!rawUrl) {
    return {
      ok: false,
      reason: "missing",
      message:
        "DATABASE_URL is not set. Configure it in the server .env file before connecting to PostgreSQL.",
    };
  }

  const hasPlaceholder = PLACEHOLDER_MARKERS.some((marker) =>
    rawUrl.includes(marker)
  );
  if (hasPlaceholder) {
    return {
      ok: false,
      reason: "placeholder",
      message:
        "DATABASE_URL still uses a placeholder password. Update .env with your local PostgreSQL credentials.",
    };
  }

  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "postgresql:" && parsed.protocol !== "postgres:") {
      return {
        ok: false,
        reason: "invalid",
        message:
          "DATABASE_URL must use the postgresql:// or postgres:// protocol.",
      };
    }

    if (!parsed.pathname || parsed.pathname === "/") {
      return {
        ok: false,
        reason: "invalid",
        message:
          "DATABASE_URL must specify a target PostgreSQL database name.",
      };
    }

    return {
      ok: true,
      databaseUrl: rawUrl,
    };
  } catch {
    return {
      ok: false,
      reason: "invalid",
      message:
        "DATABASE_URL is not a valid PostgreSQL connection URI.",
    };
  }
}
