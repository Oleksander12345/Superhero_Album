import express from "express";
import cors from "cors";
import path from "path";
import { env } from "./config/env";
import { router } from "../router";
import { notFound } from "../shared/middlewares/notFound";
import { errorHandler } from "../shared/middlewares/errorHandler";

export const app = express();

app.use(express.json({ limit: "1mb" }));

app.use(
  cors({
    origin: env.CORS_ORIGIN,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type"]
  })
);

app.use("/uploads", express.static(path.resolve(env.UPLOAD_DIR)));

app.use("/api", router);

app.use(notFound);
app.use(errorHandler);
