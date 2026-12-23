// ESTE ARQUIVO CONECTA A API AO BANCO DE DADOS.
const { PrismaClient } = require("@prisma/client"); // permite usar o banco com JavaScript
const { PrismaPg } = require("@prisma/adapter-pg"); // "cabo" entre o Prisma e o PostgreSQL

// Usa o endereço do banco que está no .env.
const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL,
});

module.exports = new PrismaClient({ adapter });