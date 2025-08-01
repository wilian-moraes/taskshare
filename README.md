# 📦 TaskShare - Aplicação de Gerenciamento de Tarefas

Aplicação web full-stack para gerenciamento colaborativo de tarefas, permitindo que usuários criem listas, adicionem tarefas e compartilhem o acesso com outros usuários.

## 📚 Tecnologias Utilizadas

| Categoria          | Tecnologia                                                  |
| ------------------ | ----------------------------------------------------------- |
| **Frontend**       | React, Vite, TypeScript, Tailwind CSS, Framer Motion, Axios |
| **Backend**        | Node.js, Express, TypeScript, Prisma, JWT, Bcrypt, CORS     |
| **Banco de Dados** | PostgreSQL                                                  |

## 🧱 Estrutura do Projeto

O projeto é um monorepo com duas pastas principais:
-   `/frontend`: Contém a aplicação de cliente (React).
-   `/backend`: Contém a API RESTful (Node.js/Express).

## 📋 Pré-requisitos

-   Node.js (v18+)
-   NPM ou Yarn
-   PostgreSQL instalado.

## 🚀 Setup e Execução Completa

Siga os passos abaixo para configurar e rodar o projeto localmente.

### 1. Backend Setup

```bash
# Navegue para a pasta do backend
cd backend

# Crie seu arquivo .env a partir do exemplo
# e preencha a DATABASE_URL e o JWT_SECRET
cp .env.example .env

# Instale as dependências
npm install

# Aplique as migrations para criar a estrutura do banco
npx prisma migrate dev
```

### 2. Frontend Setup

```bash
# Navegue para a pasta do frontend (a partir da raiz)
cd frontend

# Crie seu arquivo .env a partir do exemplo
# e verifique se a VITE_API_URL aponta para o seu backend
cp .env.example .env

# Instale as dependências
npm install
```

### 3. Rodando a Aplicação

Abra **dois terminais** na raiz do projeto.

**Terminal 1 (Backend):**
```bash
cd backend
npm run dev
# O servidor estará rodando em http://localhost:3333
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
# A aplicação estará disponível em http://localhost:5173
```

Acesse **http://localhost:5173** no seu navegador para usar a aplicação.

## 💡 Documentação da API

Para detalhes sobre os endpoints da API, consulte o arquivo `API.md`

## 👤 Autor

Desenvolvido por [Wilian Moraes](https://github.com/wilian-moraes)