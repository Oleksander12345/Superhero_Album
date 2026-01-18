import { app } from "./app";
import { env } from "./config/env";
import { prisma } from "./db/connect";

async function bootstrap() {
  // optional ping
  await prisma.$queryRaw`SELECT 1`;
  app.listen(env.PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`API on http://localhost:${env.PORT}`);
  });
}

bootstrap().catch((e) => {
  // eslint-disable-next-line no-console
  console.error(e);
  process.exit(1);
});
