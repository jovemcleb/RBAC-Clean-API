import { prismaClient } from "../../infra/lib/prismaClient";

interface IInput {
  roleId: string;
}

interface IOutput {
  permissionsCodes: string[];
}

export class GetRolePermissionsUseCase {
  async execute({ roleId }: IInput): Promise<IOutput> {
    const permissionsCodes = await prismaClient.rolePermission
      .findMany({
        where: { roleId },
        select: { permissionCode: true },
      })
      .then((results) => results.map(({ permissionCode }) => permissionCode));

    return { permissionsCodes };
  }
}
