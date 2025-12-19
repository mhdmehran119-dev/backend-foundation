import Fastify from "fastify"
import {env} from "./config/env"
import { healthRoutes } from "./modules/health/health.route"
import {prismaPlugin} from "./plugins/prisma"
export const app = Fastify({
  logger: env.NODE_ENV !== "production"
})

app.register(healthRoutes)
app.register(prismaPlugin)