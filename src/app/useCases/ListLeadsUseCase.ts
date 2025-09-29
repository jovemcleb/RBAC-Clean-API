import { prismaClient } from "../lib/prismaClient";

export class ListLeadsUseCase {
  async execute() {
    const leads = await prismaClient.account.findMany();

    return leads;
  }
}
