import { FastifyRequest } from "fastify";
import z, { ZodError } from "zod";
import { SignUpBody } from "../../main/schemas/auth/signUpSchema";
import { AccountAlreadyExists } from "../errors/AccountAlreadyExists";
import { Controller, IResponse } from "../interfaces/IController";
import { SignupUseCase } from "../useCases/SignupUseCase";

const schema = z.object({
  name: z.string().min(2),
  email: z.email().min(1),
  password: z.string().min(8),
});

export class SignUpController implements Controller {
  constructor(private readonly signUpUseCase: SignupUseCase) {}

  async handle(
    request: FastifyRequest<{ Body: SignUpBody }>
  ): Promise<IResponse> {
    try {
      const { email, name, password, roleId } = request.body;

      await this.signUpUseCase.execute({ email, name, password, roleId });

      return {
        statusCode: 204,
        body: null,
      };
    } catch (err) {
      if (err instanceof ZodError) {
        return {
          statusCode: 400,
          body: {
            message: "Validation error",
            errors: err.issues.map((issue) => ({
              field: issue.path,
              message: issue.message,
            })),
          },
        };
      }

      if (err instanceof AccountAlreadyExists) {
        return {
          statusCode: 409,
          body: {
            error: "Email is already in use",
          },
        };
      }

      throw err;
    }
  }
}
