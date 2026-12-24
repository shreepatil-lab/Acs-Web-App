import Fastify from "fastify";
import healthRoutes from "./modules/health/health.routes.js";

export function createApp() {
  const app = Fastify({ logger: true });
  app.register(healthRoutes, { prefix: "/api/v1" });
  return app;
}
