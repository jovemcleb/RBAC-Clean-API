import z from "zod";

export const signUpSchema = {
  body: z.object({
    name: z.string().min(2),
    email: z.string().email().min(1),
    password: z.string().min(8),
  }),
};

export type SignUpBody = z.infer<typeof signUpSchema.body>;
