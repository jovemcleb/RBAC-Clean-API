import { FastifyInstance } from "fastify";
import fp from "fastify-plugin";

import { routeAdapter } from "../adapters/routeAdapter";
import { makeListLeadsController } from "../factories/makeListLeadsController";
import { makeSignInController } from "../factories/makeSignInController";
import { makeSignUpController } from "../factories/makeSignUpController";

export const routesPlugin = fp(
  async (fastify: FastifyInstance) => {
    fastify.post("/sign-up", routeAdapter(makeSignUpController()));
    fastify.post("/sign-in", routeAdapter(makeSignInController(fastify)));

    fastify.get(
      "/leads",
      { schema: { tags: ["leads"], summary: "List all leads" }, preHandler: fastify.authenticate },
      routeAdapter(makeListLeadsController())
    );

    fastify.post(
      "/leads",
      { preHandler: [fastify.authenticate, fastify.authorize(["ADMIN"])] },
      async (request, reply) => {
        return reply.status(201).send({ created: true });
      }
    );
  },
  {
    name: "routes-plugin",
    dependencies: ["authenticate-plugin", "authorization-plugin"],
  }
);
