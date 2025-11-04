import z from "zod";

export const signUpSchema = {
  tags: ["Auth"],
  summary: "Cria um novo usuário",
  description:
    "Endpoint para cadastro de novos usuários no sistema. Requer um roleId válido para definir as permissões do usuário.",
  body: z.object({
    name: z
      .string()
      .min(2, { message: "Nome deve ter no mínimo 2 caracteres" })
      .describe("Nome completo do usuário"),
    email: z
      .email({ message: "Email inválido" })
      .describe("Email do usuário (único no sistema)"),
    password: z
      .string()
      .min(8, { message: "Senha deve ter no mínimo 8 caracteres" })
      .describe("Senha do usuário (será armazenada com hash)"),
    roleId: z
      .string()
      .cuid({ message: "roleId deve ser um CUID válido" })
      .describe("ID da role/função do usuário"),
  }),
  response: {
    201: z.object({
      id: z.string().describe("ID do usuário criado"),
      name: z.string().describe("Nome do usuário"),
      email: z.string().describe("Email do usuário"),
    }),
    400: z
      .object({
        statusCode: z.literal(400),
        error: z.literal("Bad Request"),
        message: z.string(),
      })
      .describe("Dados inválidos ou email já cadastrado"),
  },
};

export type SignUpBody = z.infer<typeof signUpSchema.body>;
