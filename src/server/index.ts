import Fastify from "fastify";

import { authenticationPlugin } from "./plugins/authenticate";
import { authorizationPlugin } from "./plugins/authorization";
import { routesPlugin } from "./plugins/routes";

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

fastify.register(authenticationPlugin);
fastify.register(authorizationPlugin);

fastify.register(routesPlugin);

try {
  fastify.listen({ port: 3333, host: "0.0.0.0" }).then(() => {
    console.log("HTTP server running on http://localhost:3333");
  });
} catch (error) {
  fastify.log.error(error);
  process.exit(1);
}
