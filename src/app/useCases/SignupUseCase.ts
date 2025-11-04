import { hash } from "bcryptjs";
import { prismaClient } from "../../infra/lib/prismaClient";
import { SignUpBody } from "../../main/schemas/auth/signUpSchema";
import { AccountAlreadyExists } from "../errors/AccountAlreadyExists";

type IOutput = void;

export class SignupUseCase {
  constructor(private readonly salt: number) {}

  async execute({
    name,
    email,
    password,
    roleId,
  }: SignUpBody): Promise<IOutput> {
    const emailExists = await prismaClient.account.findUnique({
      where: { email },
    });

    if (emailExists) {
      throw new AccountAlreadyExists();
    }

    const hashedPassword = await hash(password, this.salt);

    await prismaClient.account.create({
      data: { name, email, password: hashedPassword, roleId },
    });
  }
}
