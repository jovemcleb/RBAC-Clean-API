import fastifySwagger from "@fastify/swagger";
import scalarAPIReference from "@scalar/fastify-api-reference";
import "dotenv/config";
import Fastify from "fastify";

import { jsonSchemaTransform, serializerCompiler, validatorCompiler, ZodTypeProvider } from "fastify-type-provider-zod";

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
}).withTypeProvider<ZodTypeProvider>();


if (process.env.NODE_ENV === "development") {
  fastify.register(fastifySwagger, {
    openapi: {
      info: {
        title: "RBAC API",
        version: "1.0.0",
      },
    },
    transform: jsonSchemaTransform,
  });
  fastify.register(scalarAPIReference, {
    routePrefix: "/docs",
    configuration: {
      theme: "kepler",
    },
  });
}

fastify.setValidatorCompiler(validatorCompiler);
fastify.setSerializerCompiler(serializerCompiler);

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
