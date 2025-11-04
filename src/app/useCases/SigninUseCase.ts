import { compare } from "bcryptjs";
import { prismaClient } from "../../infra/lib/prismaClient";
import { InvalidCredentials } from "../errors/InvalidCredentials";
import { IJwtAdapter } from "../interfaces/IJwtAdapter";

interface IInput {
  email: string;
  password: string;
}

interface IOutput {
  accessToken: string;
}

export class SigninUseCase {
  constructor(private readonly jwtAdapter: IJwtAdapter) {}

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

    const accessToken = this.jwtAdapter.sign(
      { account: { id: account.id, role: account.roleId } },
      {
        expiresIn: "1d",
      }
    );

    return { accessToken };
  }
}
