import z from "zod";

export const signInSchema = {
  body: z.object({
    email: z.string().email().min(1),
    password: z.string().min(8),
  }),
  response: {
    200: z.object({ accessToken: z.string() }),
  },
};

export type SignInBody = z.infer<typeof signInSchema.body>;
export type SignInResponse = z.infer<(typeof signInSchema.response)["200"]>;
