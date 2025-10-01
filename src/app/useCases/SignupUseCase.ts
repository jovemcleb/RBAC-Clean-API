import { hash } from "bcryptjs";
import { AccountAlreadyExists } from "../errors/AccountAlreadyExists";
import { prismaClient } from "../lib/prismaClient";

interface IInput {
  name: string;
  email: string;
  password: string;
}

type IOutput = void;

export class SignupUseCase {
  constructor(private readonly salt: number) {}

  async execute({ name, email, password }: IInput): Promise<IOutput> {
    const emailExists = await prismaClient.account.findUnique({
      where: { email },
    });

    if (emailExists) {
      throw new AccountAlreadyExists();
    }

    const hashedPassword = await hash(password, this.salt);

    await prismaClient.account.create({
      data: { name, email, password: hashedPassword, role: "USER" },
    });
  }
}
