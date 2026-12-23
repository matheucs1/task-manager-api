const { z } = require("zod");

const registerSchema = z.strictObject({
    name: z.string().trim().min(2, 'Mínimo de 2 caracteres').max(100),
    email: z.string().trim().toLowerCase().pipe(z.email('E-mail inválido')),
    password: z
        .string()
        .min(8, 'Mínimo de 8 caracteres')
        .refine((value) => Buffer.byteLength(value) <= 72, 'Máximo de 72 bytes'),
})

const loginSchema = z.strictObject({
  email: z.string().trim().toLowerCase(),
  password: z.string().min(1, 'Informe a senha'),
});

module.exports = { registerSchema, loginSchema };
