import { FastifyInstance } from "fastify";
import { SignInController } from "../../app/controllers/SignInController";
import { makeSignInUseCase } from "./makeSignInUseCase";

export function makeSignInController(fastify: FastifyInstance) {
  const signInUseCase = makeSignInUseCase(fastify);
  return new SignInController(signInUseCase);
}
