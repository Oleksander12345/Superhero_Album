import { z } from "zod";

export const PaginationQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(5)
});

export function getPagination(query: unknown) {
  const { page, limit } = PaginationQuerySchema.parse(query ?? {});
  const skip = (page - 1) * limit;
  return { page, limit, skip };
}

export function getTotalPages(total: number, limit: number) {
  return Math.max(1, Math.ceil(total / limit));
}
