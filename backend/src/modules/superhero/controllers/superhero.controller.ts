import { Request, Response } from "express";
import { SuperheroService } from "../services/superhero.service";
import { ApiError } from "../../../shared/errors/ApiError";

export class SuperheroController {
  constructor(private service = new SuperheroService()) {}

  list = async (req: Request, res: Response) => {
    const page = Number(req.query.page ?? 1);
    const limit = Number(req.query.limit ?? 5);
    const data = await this.service.list(page, limit);
    res.json(data);
  };

  details = async (req: Request, res: Response) => {
    const data = await this.service.getDetails(req.params.id);
    res.json(data);
  };

  create = async (req: Request, res: Response) => {
    const data = await this.service.create(req.body);
    res.status(201).json(data);
  };

  update = async (req: Request, res: Response) => {
    const data = await this.service.update(req.params.id, req.body);
    res.json(data);
  };

  deleteHero = async (req: Request, res: Response) => {
    const data = await this.service.deleteHero(req.params.id);
    res.json(data);
  };

  addImages = async (req: Request, res: Response) => {
    // upload.fields -> files can be in req.files as object
    const anyFiles = req.files as
      | Record<string, Express.Multer.File[]>
      | Express.Multer.File[]
      | undefined;

    let files: Express.Multer.File[] = [];

    if (Array.isArray(anyFiles)) files = anyFiles;
    else if (anyFiles) files = [...(anyFiles.images ?? []), ...(anyFiles.files ?? [])];

    if (!files.length) throw ApiError.badRequest("No files uploaded");

    const data = await this.service.addImages(req.params.id, files);
    res.status(201).json(data);
  };

  deleteImage = async (req: Request, res: Response) => {
    const data = await this.service.deleteImage(req.params.id, req.params.imageId);
    res.json(data);
  };
}
