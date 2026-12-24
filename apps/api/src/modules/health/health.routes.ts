import type { HealthResponse } from "@acs/contracts";
import type { FastifyPluginAsync } from "fastify";

const healthRoutes: FastifyPluginAsync = async (app) => {
  app.get<{ Reply: HealthResponse }>("/health", async () => ({
    status: "ok",
  }));
};

export default healthRoutes;
