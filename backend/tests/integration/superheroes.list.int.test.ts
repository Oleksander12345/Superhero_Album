import request from "supertest";
import { app } from "../../src/core/app";
import { prisma } from "../../src/core/db/connect";
import "dotenv/config";

describe("GET /api/superheroes", () => {
  beforeAll(async () => {
    await prisma.image.deleteMany();
    await prisma.superhero.deleteMany();

    await prisma.superhero.createMany({
      data: [
        {
          nickname: "Batman",
          real_name: "Bruce Wayne",
          origin_description: "Gotham vigilante",
          superpowers: ["strategy"],
          catch_phrase: "I am Batman",
        },
        {
          nickname: "Superman",
          real_name: "Clark Kent",
          origin_description: "Man of Steel",
          superpowers: ["flight", "strength"],
          catch_phrase: null,
        },
      ],
    });
  });

  afterAll(async () => {
    await prisma.image.deleteMany();
    await prisma.superhero.deleteMany();
    await prisma.$disconnect();
  });

  it("returns paginated list", async () => {
    const res = await request(app)
      .get("/api/superheroes?page=1&limit=5")
      .expect(200);

    expect(res.body).toHaveProperty("items");
    expect(Array.isArray(res.body.items)).toBe(true);
    expect(res.body.items.length).toBeGreaterThan(0);
    expect(res.body).toHaveProperty("total");
    expect(res.body).toHaveProperty("totalPages");
  });
});
