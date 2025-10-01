import { SignPayloadType } from "@fastify/jwt";
import { FastifyInstance } from "fastify";
import { IJwtAdapter } from "../../app/interfaces/IJwtProvider";

export class JwtAdapter implements IJwtAdapter {
  constructor(private readonly fastify: FastifyInstance) {}

  sign(
    payload: SignPayloadType,
    options: { expiresIn?: string | number } = {}
  ): string {
    if (!this.fastify.jwt) {
      throw new Error("@fastify/jwt plugin not registered");
    }

    return this.fastify.jwt.sign(payload, options);
  }
}
