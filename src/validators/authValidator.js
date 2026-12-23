// CONFERE O FORMULÁRIO de cadastro e de login antes de aceitar.

const { z } = require("zod");

// Regras do cadastro. strictObject recusa campos que não estão na lista.
const registerSchema = z.strictObject({
  // texto, sem espaços nas pontas, de 2 a 100 letras
    name: z.string().trim().min(2, 'Mínimo de 2 caracteres').max(100),
    email: z.string().trim().toLowerCase().pipe(z.email('E-mail inválido')),
    password: z
        .string()
        .min(8, 'Mínimo de 8 caracteres')
        // o bcrypt ignora o que passa de 72 bytes, então não aceitamos mais que isso
        .refine((value) => Buffer.byteLength(value) <= 72, 'Máximo de 72 bytes'),
})

// Regras do login.
const loginSchema = z.strictObject({
  email: z.string().trim().toLowerCase(),
  password: z.string().min(1, 'Informe a senha'),
});

module.exports = { registerSchema, loginSchema };
