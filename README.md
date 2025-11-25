<<<<<<< HEAD

# Nevora Events - Ready Scaffold

Este é um scaffold completo do backend + frontend estático para **Nevora Events**.
Ele contém:
- API Express com rotas: /api/status, /api/auth, /api/events, /api/checkout
- Módulos: tokenModels (carteira off-chain), financeCore (resumo financeiro)
- Frontend estático simples em /public (para testes locais)
- Arquivo .env para configuração

## Como usar localmente (Windows)

1. Abra o terminal no VS Code (Terminal → New Terminal).
2. Instale dependências:
   ```
   npm install
   ```
3. Crie arquivo `.env` (na raiz) com conteúdo:
   ```
   PORT=3000
   JWT_SECRET=seu_segredo_jwt_aqui
   ```
4. Rodar servidor:
   ```
   node server.js
   ```
   ou para desenvolvimento com reload automático:
   ```
   npm run dev
   ```
5. Testar endpoints:
   - `GET http://localhost:3000/` -> página inicial
   - `GET http://localhost:3000/api/status`
   - `POST http://localhost:3000/api/auth/signup` (JSON body: name,email,password)
   - `POST http://localhost:3000/api/auth/login` (JSON body: email,password)
   - `GET http://localhost:3000/api/events`
   - `POST http://localhost:3000/api/checkout` (mock checkout)

## Subir para o GitHub

1. Crie repositório no GitHub (nome sugerido: nevora-events).
2. No terminal:
   ```
   git init
   git add .
   git commit -m "Scaffold Nevora Events"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/nevora-events.git
   git push -u origin main
   ```

## Observações
- Este scaffold usa armazenamento em memória (arrays). Para produção, substitua por um banco (Postgres, Supabase, MongoDB).
- O token JWT padrão está em `.env` (JWT_SECRET). Mude para uma string forte.
- Posso fornecer passo a passo para migrar para Supabase e deploy no Vercel/Render.
=======
# nevora-events
Official repository for NEVORA EVENTS — AI-powered Web3 ticketing, marketplace, affiliates, escrow, payouts, offline validation and Nevora Wallet.
>>>>>>> 2c51f5f3db9c9b0027495a59035e11cd88823559
