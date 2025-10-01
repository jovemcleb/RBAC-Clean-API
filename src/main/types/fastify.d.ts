import "@fastify/jwt";
import { Role } from "@prisma/client";
import "fastify";
import { preHandlerHookHandler } from "fastify";

declare module "fastify" {
  interface FastifyInstance {
    authenticate: (
      request: FastifyRequest,
      reply: FastifyReply
    ) => Promise<void>;
    authorize: (allowedRoles: Role[]) => preHandlerHookHandler;
  }
}

declare module "@fastify/jwt" {
  interface FastifyJWT {
    payload: {
      account: {
        id: string;
        role: Role;
      };
    };
    user: {
      account: {
        id: string;
        role: Role;
      };
      iat: number;
      exp: number;
    };
  }
}
