import * as z from "zod";

export const addListSchema = z.object({
  name: z
    .string({ error: "Campo obrigatório" })
    .min(2, { error: "Máximo de 2 caracteres" })
    .max(20, { error: "Máximo de 20 caracteres" }),
  description: z
    .string()
    .max(220, { error: "Máximo de 220 caracteres" })
    .optional()
    .or(z.literal("")),
});

export type AddListSchema = z.infer<typeof addListSchema>;
