import {
  FastifyInstance,
  FastifyPluginAsync,
  FastifyReply,
  FastifyRequest,
} from "fastify";
import fp from "fastify-plugin";
import { makeGetRolePermissionsUseCase } from "../factories/makeGetRolePermissionsUseCase";

const authorization: FastifyPluginAsync = async (fastify: FastifyInstance) => {
  fastify.decorate("authorize", (requiredPermissions: string[]) => {
    return async (request: FastifyRequest, reply: FastifyReply) => {
      if (!request.user.account) {
        return reply.status(403).send({
          statusCode: 403,
          body: { error: "Acesso negado" },
        });
      }
      const getRolePermissions = makeGetRolePermissionsUseCase();

      const roleId = request.user.account.role;

      const { permissionsCodes } = await getRolePermissions.execute({
        roleId,
      });

      const isAllowed = requiredPermissions.some((code) =>
        permissionsCodes.includes(code)
      );

      if (!isAllowed) {
        return reply.status(403).send({
          statusCode: 403,
          body: { error: "Acesso negado" },
        });
      }
    };
  });
};

export const authorizationPlugin = fp(authorization, {
  name: "authorization-plugin",
  dependencies: ["authenticate-plugin"],
});
