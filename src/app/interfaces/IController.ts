import { FastifyRequest } from "fastify";

export interface IResponse {
  statusCode: number;
  body: Record<string, any> | null;
}

export abstract class Controller {
  abstract handle(request: FastifyRequest): Promise<IResponse>;
}
