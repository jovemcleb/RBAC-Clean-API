import z from "zod";

export const signUpSchema = {
  body: z.object({
    name: z.string().min(2),
    email: z.email(),
    password: z.string().min(8),
    roleId: z.cuid(),
  }),
};

export type SignUpBody = z.infer<typeof signUpSchema.body>;
