import { FastifyInstance } from "fastify";
import fp from "fastify-plugin";

import { routeAdapter } from "../adapters/routeAdapter";
import { makeListLeadsController } from "../factories/makeListLeadsController";
import { makeSignInController } from "../factories/makeSignInController";
import { makeSignUpController } from "../factories/makeSignUpController";
import { signInSchema } from "../schemas/auth/signInSchema";
import { signUpSchema } from "../schemas/auth/signUpSchema";
import { leadsSchema } from "../schemas/leadsSchema";

export const routesPlugin = fp(
  async (fastify: FastifyInstance) => {
    fastify.post(
      "/sign-up",
      { schema: signUpSchema },
      routeAdapter(makeSignUpController())
    );
    fastify.post(
      "/sign-in",
      { schema: signInSchema },
      routeAdapter(makeSignInController(fastify))
    );

    fastify.get(
      "/leads",
      {
        schema: leadsSchema,
        preHandler: [fastify.authenticate, fastify.authorize(["leads:read"])],
      },
      routeAdapter(makeListLeadsController())
    );

    fastify.post(
      "/leads",
      {
        preHandler: [fastify.authenticate, fastify.authorize(["leads:write"])],
      },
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
