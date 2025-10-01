import { compare } from "bcryptjs";
import { InvalidCredentials } from "../errors/InvalidCredentials";
import { IJwtProvider } from "../interfaces/IJwtProvider";
import { prismaClient } from "../lib/prismaClient";

interface IInput {
  email: string;
  password: string;
}

interface IOutput {
  accessToken: string;
}

export class SigninUseCase {
  constructor(private readonly jwtProvider: IJwtProvider) {}

  async execute({ email, password }: IInput): Promise<IOutput> {
    const account = await prismaClient.account.findUnique({
      where: { email },
    });

    if (!account) {
      throw new InvalidCredentials();
    }

    const isPasswordValid = await compare(password, account.password);

    if (!isPasswordValid) {
      throw new InvalidCredentials();
    }

    const accessToken = this.jwtProvider.sign(
      { account: { id: account.id, role: account.role } },
      {
        expiresIn: "1d",
      }
    );

    return { accessToken };
  }
}
