import { z } from "zod";

export const IdParamSchema = z.object({
  params: z.object({
    id: z.string().uuid()
  })
});

export const ImageIdParamSchema = z.object({
  params: z.object({
    id: z.string().uuid(),
    imageId: z.string().uuid()
  })
});

export const ListQuerySchema = z.object({
  query: z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(5)
  })
});

export const SuperheroCreateSchema = z.object({
  body: z.object({
    nickname: z.string().min(1).max(120),
    real_name: z.string().min(1).max(200),
    origin_description: z.string().min(1).max(5000),
    superpowers: z.array(z.string().max(200)).default([]),
    catch_phrase: z.string().max(500).optional()
  })
});

export const SuperheroUpdateSchema = z.object({
  body: z.object({
    nickname: z.string().min(1).max(120).optional(),
    real_name: z.string().min(1).max(200).optional(),
    origin_description: z.string().min(1).max(5000).optional(),
    superpowers: z.array(z.string().max(200)).optional(),
    catch_phrase: z.string().max(500).nullable().optional()
  })
});
