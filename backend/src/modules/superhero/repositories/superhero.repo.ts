import { prisma } from "../../../core/db/connect";

export class SuperheroRepo {
  async create(data: {
    nickname: string;
    real_name: string;
    origin_description: string;
    superpowers: string[];
    catch_phrase?: string;
  }) {
    return prisma.superhero.create({ data });
  }

  async update(id: string, data: Partial<{
    nickname: string;
    real_name: string;
    origin_description: string;
    superpowers: string[];
    catch_phrase: string | null;
  }>) {
    return prisma.superhero.update({ where: { id }, data });
  }

  async delete(id: string) {
    return prisma.superhero.delete({ where: { id } });
  }

  async getByIdWithImages(id: string) {
    return prisma.superhero.findUnique({
      where: { id },
      include: { images: { orderBy: { createdAt: "asc" } } }
    });
  }

  async countAll() {
    return prisma.superhero.count();
  }

  async listWithLatestImage(skip: number, take: number) {
    // latest image = orderBy createdAt desc, take 1
    return prisma.superhero.findMany({
      skip,
      take,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        nickname: true,
        catch_phrase: true,
        images: {
          orderBy: { createdAt: "desc" },
          take: 1,
          select: { url: true }
        }
      }
    });
  }

  async addImages(superheroId: string, images: Array<{ url: string; filename: string }>) {
    return prisma.image.createMany({
      data: images.map((img) => ({ ...img, superheroId }))
    });
  }

  async findImage(superheroId: string, imageId: string) {
    return prisma.image.findFirst({ where: { id: imageId, superheroId } });
  }

  async deleteImage(imageId: string) {
    return prisma.image.delete({ where: { id: imageId } });
  }

  async listImagesForHero(superheroId: string) {
    return prisma.image.findMany({ where: { superheroId } });
  }
}
