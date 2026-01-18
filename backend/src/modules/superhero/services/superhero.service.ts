import path from "path";
import { prisma } from "../../../core/db/connect";
import { env } from "../../../core/config/env";
import { ApiError } from "../../../shared/errors/ApiError";
import { safeUnlink } from "../../../shared/utils/file";
import { getTotalPages } from "../../../shared/utils/pagination";
import { SuperheroRepo } from "../repositories/superhero.repo";

export class SuperheroService {
  constructor(private repo = new SuperheroRepo()) {}

  async list(page: number, limit: number) {
    const skip = (page - 1) * limit;

    const [total, rows] = await Promise.all([
      this.repo.countAll(),
      this.repo.listWithLatestImage(skip, limit)
    ]);

    const items = rows.map((r) => ({
      id: r.id,
      nickname: r.nickname,
      catch_phrase: r.catch_phrase,
      image: r.images[0]?.url ?? null
    }));

    return {
      items,
      page,
      limit,
      total,
      totalPages: getTotalPages(total, limit)
    };
  }

  async getDetails(id: string) {
    const hero = await this.repo.getByIdWithImages(id);
    if (!hero) throw ApiError.notFound("Superhero not found");

    return {
      id: hero.id,
      nickname: hero.nickname,
      real_name: hero.real_name,
      origin_description: hero.origin_description,
      superpowers: hero.superpowers,
      catch_phrase: hero.catch_phrase ?? null,
      images: hero.images.map((img) => ({
        id: img.id,
        url: img.url,
        filename: img.filename,
        createdAt: img.createdAt
      }))
    };
  }

  async create(data: {
    nickname: string;
    real_name: string;
    origin_description: string;
    superpowers: string[];
    catch_phrase?: string;
  }) {
    const hero = await this.repo.create(data);
    return this.getDetails(hero.id);
  }

  async update(id: string, data: Partial<{
    nickname: string;
    real_name: string;
    origin_description: string;
    superpowers: string[];
    catch_phrase: string | null;
  }>) {
    // ensure exists
    const existing = await prisma.superhero.findUnique({ where: { id } });
    if (!existing) throw ApiError.notFound("Superhero not found");

    await this.repo.update(id, data);
    return this.getDetails(id);
  }

  async deleteHero(id: string) {
    // transaction: get filenames -> delete hero (cascade images)
    const filenamesToDelete = await prisma.$transaction(async (tx) => {
      const hero = await tx.superhero.findUnique({
        where: { id },
        include: { images: true }
      });
      if (!hero) throw ApiError.notFound("Superhero not found");

      const filenames = hero.images.map((i) => i.filename);
      await tx.superhero.delete({ where: { id } }); // cascade deletes images
      return filenames;
    });

    // best effort filesystem cleanup
    await Promise.all(
      filenamesToDelete.map((fn) => safeUnlink(path.resolve(env.UPLOAD_DIR, fn)))
    );

    return { ok: true };
  }

  async addImages(superheroId: string, files: Express.Multer.File[]) {
    if (!files?.length) throw ApiError.badRequest("No files uploaded");

    const hero = await prisma.superhero.findUnique({ where: { id: superheroId } });
    if (!hero) throw ApiError.notFound("Superhero not found");

    const images = files.map((f) => ({
      filename: f.filename,
      url: `/uploads/${f.filename}`
    }));

    await this.repo.addImages(superheroId, images);
    return this.getDetails(superheroId);
  }

  async deleteImage(superheroId: string, imageId: string) {
    const record = await prisma.$transaction(async (tx) => {
      const img = await tx.image.findFirst({ where: { id: imageId, superheroId } });
      if (!img) throw ApiError.notFound("Image not found");

      await tx.image.delete({ where: { id: imageId } });
      return img;
    });

    await safeUnlink(path.resolve(env.UPLOAD_DIR, record.filename));
    return this.getDetails(superheroId);
  }
}
