import { FastifyInstance } from "fastify";
import { SigninUseCase } from "../../app/useCases/SigninUseCase";
import { JwtAdapter } from "../../infra/adapters/JwtAdapter";


export function makeSignInUseCase(fastify: FastifyInstance) {
  const jwtProvider = new JwtAdapter(fastify);
  return new SigninUseCase(jwtProvider);
}
