import Fastify from "fastify";

import { makeListLeadsController } from "../factories/makeListLeadsController";
import { makeSignInController } from "../factories/makeSignInController";
import { makeSignUpController } from "../factories/makeSignUpController";

import { routeAdapter } from "./adapters/routeAdapter";

const fastify = Fastify({
  logger: {
    transport: {
      target: "pino-pretty",
      options: {
        colorize: true,
        translateTime: "HH:MM:ss Z",
        ignore: "pid,hostname",
      },
    },
  },
});

fastify.post("/sign-up", routeAdapter(makeSignUpController()));

fastify.post("/sign-in", routeAdapter(makeSignInController()));

fastify.get("/leads", routeAdapter(makeListLeadsController()));

try {
  fastify.listen({ port: 3333, host: "0.0.0.0" }).then(() => {
    console.log("HTTP server running on http://localhost:3333");
  });
} catch (error) {
  fastify.log.error(error);
  process.exit(1);
}
