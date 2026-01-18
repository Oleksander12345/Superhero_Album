import { Router } from "express";
import { superheroRouter } from "./modules/superhero/routes/superhero.routes";

export const router = Router();

router.use("/superheroes", superheroRouter);
