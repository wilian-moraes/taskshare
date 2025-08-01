# 🛠️ Backend - TaskShare API

API RESTful para a aplicação TaskShare. Construída com Node.js, Express, Prisma e TypeScript.

## 🚀 Tecnologias Principais
- Node.js & Express
- Prisma ORM
- JSON Web Tokens (JWT) para autenticação
- Bcrypt para hashing de senhas

## ⚙️ Setup e Execução

### 📋 1. Pré-requisitos
- Node.js (v18+)
- PostgreSQL

### 📦 2. Instalação
```bash
# Crie o arquivo .env a partir do .env.example
# e preencha as variáveis de ambiente necessárias.
cp .env.example .env

# Instale as dependências
npm install
```

### 🗄️ 3. Banco de Dados
Para criar as tabelas e a estrutura do banco, rode o comando:
```bash
npx prisma migrate dev
```

### 🟢 4. Rodando o Servidor
Para iniciar o servidor em modo de desenvolvimento, execute:
```bash
npm run dev
# O servidor iniciará em http://localhost:3333
```