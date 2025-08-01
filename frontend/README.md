# 🎨 Frontend - TaskShare App

Interface de usuário para a aplicação TaskShare. Construída com React, Vite, e Tailwind CSS.

## 🚀 Tecnologias Principais
- React & Vite
- TypeScript
- Tailwind CSS
- Framer Motion para animações
- React Router para navegação

## ⚙️ Setup e Execução

### 📋 1. Pré-requisitos
- Node.js (v18+)
- Um servidor backend da API TaskShare rodando.

### 📦 2. Instalação
```bash
# Crie o arquivo .env a partir do .env.example
# e configure a VITE_API_URL para apontar para o backend.
cp .env.example .env

# Instale as dependências
npm install
```

### 🟢 3. Rodando em Desenvolvimento
Para iniciar o servidor de desenvolvimento, execute:
```bash
npm run dev
# A aplicação estará disponível em http://localhost:5173
```

### 🧱 4. Build de Produção
Para criar uma versão otimizada para produção, rode:
```bash
npm run build
```
O resultado estará na pasta `/dist`.