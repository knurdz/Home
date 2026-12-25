import { Prisma } from "@prisma/client";

/** Missing table, DB unreachable, or unknown database — common on first Hostinger deploy before migrate. */
export function isDbSchemaOrConnectionError(error: unknown): boolean {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    return (
      error.code === "P2021" || // table does not exist
      error.code === "P1001" || // can't reach server
      error.code === "P1003" || // database does not exist
      error.code === "P1017" // connection closed
    );
  }
  return false;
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