import z from "zod";

export const signInSchema = {
  tags: ["Auth"],
  summary: "Autentica um usuário e retorna um token de acesso",
  description:
    "Endpoint para autenticação de usuários. Retorna um JWT token que deve ser usado no header Authorization das requisições protegidas.",
  body: z.object({
    email: z
      .string()
      .email({ message: "Email inválido" })
      .describe("Email do usuário"),
    password: z
      .string()
      .min(8, { message: "Senha deve ter no mínimo 8 caracteres" })
      .describe("Senha do usuário"),
  }),
  response: {
    200: z.object({
      accessToken: z.string().describe("Token JWT para autenticação"),
    }),
    401: z
      .object({
        statusCode: z.literal(401),
        error: z.literal("Unauthorized"),
        message: z.string(),
      })
      .describe("Credenciais inválidas"),
  },
};

export type SignInBody = z.infer<typeof signInSchema.body>;
export type SignInResponse = z.infer<(typeof signInSchema.response)["200"]>;
