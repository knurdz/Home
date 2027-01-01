import { Prisma } from "@prisma/client";

const CONNECTION_ERROR_CODES = new Set([
  "P1000", // authentication failed
  "P1001", // can't reach server
  "P1002", // server timeout
  "P1003", // database does not exist
  "P1017", // connection closed
  "P2021", // table does not exist
]);

function errorCode(error: unknown): string | undefined {
  if (typeof error === "object" && error !== null && "code" in error) {
    const code = (error as { code?: unknown }).code;
    return typeof code === "string" ? code : undefined;
  }
  if (typeof error === "object" && error !== null && "errorCode" in error) {
    const code = (error as { errorCode?: unknown }).errorCode;
    return typeof code === "string" ? code : undefined;
  }
  return undefined;
}

function errorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  return String(error ?? "");
}

/** Missing table, DB unreachable, or unknown database — common on first Hostinger deploy before migrate. */
export function isDbSchemaOrConnectionError(error: unknown): boolean {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    return CONNECTION_ERROR_CODES.has(error.code);
  }
  if (error instanceof Prisma.PrismaClientInitializationError) {
    return true;
  }

  const code = errorCode(error);
  if (code && CONNECTION_ERROR_CODES.has(code)) {
    return true;
  }

  const message = errorMessage(error);
  return (
    message.includes("Can't reach database server") ||
    message.includes("P1001") ||
    message.includes("ECONNREFUSED")
  );
}

export async function withDbFallback<T>(
  fn: () => Promise<T>,
  fallback: T,
): Promise<T> {
  try {
    return await fn();
  } catch (error) {
    if (isDbSchemaOrConnectionError(error)) {
      console.warn(
        "[safe-db] Database not ready (run npm run db:migrate && db:seed); using empty fallback.",
      );
      return fallback;
    }
    throw error;
  }
}