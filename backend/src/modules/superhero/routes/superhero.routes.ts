import { Router } from "express";
import { SuperheroController } from "../controllers/superhero.controller";
import { validate } from "../../../shared/middlewares/validate";
import {
  IdParamSchema,
  ImageIdParamSchema,
  ListQuerySchema,
  SuperheroCreateSchema,
  SuperheroUpdateSchema
} from "../validators/superhero.schema";
import { uploadImagesFields } from "../storage/upload.middleware";
import { asyncHandler } from "../../../shared/middlewares/asyncHandler";

export const superheroRouter = Router();
const c = new SuperheroController();
superheroRouter.post(
  "/:id/images",
  validate(IdParamSchema),
  uploadImagesFields,
  asyncHandler(c.addImages)   // ✅
);

// GET /api/superheroes?page=1&limit=5
superheroRouter.get("/", validate(ListQuerySchema), c.list);

// GET /api/superheroes/:id
superheroRouter.get("/:id", validate(IdParamSchema), c.details);

// POST /api/superheroes (JSON)
superheroRouter.post("/", validate(SuperheroCreateSchema), c.create);

// PUT /api/superheroes/:id (JSON)
superheroRouter.put("/:id", validate(IdParamSchema.merge(SuperheroUpdateSchema)), c.update);

// DELETE /api/superheroes/:id
superheroRouter.delete("/:id", validate(IdParamSchema), c.deleteHero);

// POST /api/superheroes/:id/images (multipart)
superheroRouter.post("/:id/images", validate(IdParamSchema), uploadImagesFields, c.addImages);

// DELETE /api/superheroes/:id/images/:imageId
superheroRouter.delete("/:id/images/:imageId", validate(ImageIdParamSchema), c.deleteImage);
