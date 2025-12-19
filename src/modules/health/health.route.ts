import { FastifyInstance } from "fastify";
import healthCheck from "./health.controller";

const healthRoutes = async (app: FastifyInstance) => {
  app.get("/health", async () => healthCheck());
};

export { healthRoutes };
