import { PrismaClient } from "@prisma/client";
import { FastifyInstance } from "fastify";

export const prisma = new PrismaClient();
export const prismaPlugin = async (app: FastifyInstance) => {
  try {
    await prisma.$connect();
    app.log.info("DB CONNECTED!");
  } catch (err) {
    app.log.error(err, "DB CONNECTION FAILED");
    process.exit(1);
  }
  app.decorate("prisma",prisma)
  app.addHook("onClose", async () => {
    app.log.info("DISCONNECTING DB.")
    await prisma.$disconnect();
  });
};
