import { FastifyRequest } from "fastify";
import { Controller, IResponse } from "../interfaces/IController";
import { ListLeadsUseCase } from "../useCases/ListLeadsUseCase";

export class ListLeadsController implements Controller {
  constructor(private readonly listLeadsUseCase: ListLeadsUseCase) {}

  async handle(request: FastifyRequest): Promise<IResponse> {
    const leads = await this.listLeadsUseCase.execute();

    return {
      statusCode: 200,
      body: leads,
    };
  }
}
