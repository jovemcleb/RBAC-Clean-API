import { FastifySchema } from "fastify";

export class SchemaRoute<SchemaCompiler extends FastifySchema = FastifySchema> {
  constructor(private readonly schema: SchemaCompiler) {}

}