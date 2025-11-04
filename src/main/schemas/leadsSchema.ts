import z from "zod";

const leadsResponse = z.array(
  z.object({
    id: z.string().describe("ID único do lead"),
    name: z.string().describe("Nome do lead"),
    email: z.string().describe("Email do lead"),
    role: z
      .object({
        id: z.string().describe("ID da role"),
        name: z.string().describe("Nome da role"),
      })
      .describe("Função/papel do lead no sistema"),
  })
);

export const leadsSchema = {
  tags: ["Leads"],
  summary: "Lista todos os leads",
  description:
    "Retorna uma lista de todos os leads cadastrados no sistema. Requer autenticação e permissão 'leads:read'.",
  response: {
    200: leadsResponse,
    401: z
      .object({
        statusCode: z.literal(401),
        error: z.literal("Unauthorized"),
        message: z.string(),
      })
      .describe("Token de autenticação ausente ou inválido"),
    403: z
      .object({
        statusCode: z.literal(403),
        error: z.literal("Forbidden"),
        message: z.string(),
      })
      .describe("Usuário não possui permissão 'leads:read'"),
  },
};

export type LeadsResponse = z.infer<typeof leadsResponse>;
export type Lead = LeadsResponse[number];
