import { FastifyInstance } from "fastify";
import { JwtProvider } from "../app/providers/JwtProvider";
import { SigninUseCase } from "../app/useCases/SigninUseCase";

export function makeSignInUseCase(fastify: FastifyInstance) {
  const jwtProvider = new JwtProvider(fastify);
  return new SigninUseCase(jwtProvider);
}
