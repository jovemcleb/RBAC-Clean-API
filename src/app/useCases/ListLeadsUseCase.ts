import { prismaClient } from "../../infra/lib/prismaClient";

export class ListLeadsUseCase {
  async execute() {
    const leads = await prismaClient.account.findMany();

    return leads;
  }
}
