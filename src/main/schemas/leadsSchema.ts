import { Role } from "@prisma/client";
import z from "zod";

const leadsResponse = z.array(
  z.object({
    id: z.string(),
    name: z.string(),
    email: z.string(),
    role: z.enum(Role),
  })
);

export const leadsSchema = {
  tags: ["Leads"],
  summary: "Lista todos os leads",
  response: { 200: leadsResponse },
};
