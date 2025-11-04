import "@fastify/jwt";
import "fastify";
import { preHandlerHookHandler } from "fastify";

declare module "fastify" {
  interface FastifyInstance {
    authenticate: (
      request: FastifyRequest,
      reply: FastifyReply
    ) => Promise<void>;
    authorize: (allowedRoles: string[]) => preHandlerHookHandler;
  }
}

declare module "@fastify/jwt" {
  interface FastifyJWT {
    payload: {
      account: {
        id: string;
        role: string;
      };
    };
    user: {
      account: {
        id: string;
        role: string;
      };
      iat: number;
      exp: number;
    };
  }
}
