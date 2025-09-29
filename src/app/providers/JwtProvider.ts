import { FastifyInstance } from "fastify";
import { IJwtProvider } from "../interfaces/IJwtProvider";

export class JwtProvider implements IJwtProvider {
  constructor(private readonly fastify: FastifyInstance) {}

  sign(
    payload: object | string | Buffer,
    options: { expiresIn?: string | number } = {}
  ): string {
    if (!this.fastify.jwt) {
      throw new Error("@fastify/jwt plugin not registered");
    }

    return this.fastify.jwt.sign(payload, options);
  }
}
