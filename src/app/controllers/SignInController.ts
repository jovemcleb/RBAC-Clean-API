import { FastifyRequest } from "fastify";
import z from "zod";
import { SignInBody } from "../../main/schemas/auth/signInSchema";
import { InvalidCredentials } from "../errors/InvalidCredentials";
import { Controller, IResponse } from "../interfaces/IController";
import { SigninUseCase } from "../useCases/SigninUseCase";

const schema = z.object({
  email: z.email().min(1),
  password: z.string().min(8),
});

export class SignInController implements Controller {
  constructor(private readonly signInUseCase: SigninUseCase) {}

  async handle(
    request: FastifyRequest<{ Body: SignInBody }>
  ): Promise<IResponse> {
    try {
      const { email, password } = request.body;

      const { accessToken } = await this.signInUseCase.execute({
        email,
        password,
      });

      return {
        statusCode: 200,
        body: {
          accessToken,
        },
      };
    } catch (err) {
      if (err instanceof z.ZodError) {
        return {
          statusCode: 400,
          body: {
            message: "Validation error",
            errors: err.issues.map((issue) => issue.message),
          },
        };
      }

      if (err instanceof InvalidCredentials) {
        return {
          statusCode: 401,
          body: {
            error: "Invalid credentials",
          },
        };
      }

      throw err;
    }
  }
}
