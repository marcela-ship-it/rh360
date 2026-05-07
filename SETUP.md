# Guia de Instalação e Setup - Grandy LMS

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js:** 22.13.0 ou superior ([Download](https://nodejs.org/))
- **pnpm:** 10.15.1 ou superior (`npm install -g pnpm`)
- **Git:** Qualquer versão recente ([Download](https://git-scm.com/))
- **MySQL:** 8.0 ou superior, ou acesso a TiDB
- **VS Code:** Recomendado para desenvolvimento ([Download](https://code.visualstudio.com/))

### Verificar Instalações

```bash
# Node.js
node --version
# Esperado: v22.13.0 ou superior

# pnpm
pnpm --version
# Esperado: 10.15.1 ou superior

# Git
git --version
# Esperado: git version 2.x.x ou superior
```

## 🚀 Instalação Rápida

### 1. Clone o Repositório

```bash
git clone https://github.com/marcela-ship-it/rh360.git
cd rh360
```

### 2. Instale as Dependências

```bash
pnpm install
```

Este comando irá:
- Instalar todas as dependências do `package.json`
- Criar o arquivo `pnpm-lock.yaml`
- Instalar dependências de desenvolvimento

### 3. Configure as Variáveis de Ambiente

Crie um arquivo `.env.local` na raiz do projeto:

```bash
cp .env.example .env.local  # Se existir
# Ou crie manualmente
touch .env.local
```

Adicione as variáveis necessárias (veja seção abaixo).

### 4. Configure o Banco de Dados

```bash
# Gerar migrations
pnpm drizzle-kit generate

# Aplicar migrations
pnpm drizzle-kit migrate
```

### 5. Inicie o Servidor de Desenvolvimento

```bash
pnpm dev
```

Acesse `http://localhost:3000` no seu navegador.

## 🔧 Configuração Detalhada

### Variáveis de Ambiente

Crie um arquivo `.env.local` com as seguintes variáveis:

```env
# ============================================
# BANCO DE DADOS
# ============================================
DATABASE_URL=mysql://user:password@localhost:3306/grandy_lms

# ============================================
# AUTENTICAÇÃO
# ============================================
JWT_SECRET=seu_jwt_secret_super_seguro_com_pelo_menos_32_caracteres
VITE_APP_ID=seu_app_id_do_manus
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://portal.manus.im

# ============================================
# INFORMAÇÕES DO PROPRIETÁRIO
# ============================================
OWNER_OPEN_ID=seu_open_id_do_manus
OWNER_NAME=Seu Nome Completo

# ============================================
# APIs INTERNAS (MANUS)
# ============================================
BUILT_IN_FORGE_API_URL=https://forge.manus.im
BUILT_IN_FORGE_API_KEY=sua_api_key_do_manus
VITE_FRONTEND_FORGE_API_URL=https://forge.manus.im
VITE_FRONTEND_FORGE_API_KEY=sua_frontend_api_key_do_manus

# ============================================
# ANALYTICS
# ============================================
VITE_ANALYTICS_ENDPOINT=https://analytics.manus.im
VITE_ANALYTICS_WEBSITE_ID=seu_website_id

# ============================================
# DESENVOLVIMENTO (Opcional)
# ============================================
NODE_ENV=development
DEBUG=grandy:*
```

### Obter Credenciais do Manus

1. Acesse o [Portal Manus](https://portal.manus.im)
2. Crie uma nova aplicação OAuth
3. Copie o `App ID`
4. Gere uma chave de API
5. Configure as URLs de callback para `http://localhost:3000/api/oauth/callback`

### Configurar Banco de Dados Local

#### Usando Docker (Recomendado)

```bash
# Criar e iniciar container MySQL
docker run --name grandy-mysql \
  -e MYSQL_ROOT_PASSWORD=root \
  -e MYSQL_DATABASE=grandy_lms \
  -e MYSQL_USER=grandy \
  -e MYSQL_PASSWORD=grandy123 \
  -p 3306:3306 \
  -d mysql:8.0

# Verificar se está rodando
docker ps | grep grandy-mysql
```

Então configure `.env.local`:

```env
DATABASE_URL=mysql://grandy:grandy123@localhost:3306/grandy_lms
```

#### Usando MySQL Instalado Localmente

```bash
# Conectar ao MySQL
mysql -u root -p

# Criar banco de dados
CREATE DATABASE grandy_lms;
CREATE USER 'grandy'@'localhost' IDENTIFIED BY 'grandy123';
GRANT ALL PRIVILEGES ON grandy_lms.* TO 'grandy'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

Então configure `.env.local`:

```env
DATABASE_URL=mysql://grandy:grandy123@localhost:3306/grandy_lms
```

#### Usando TiDB Cloud (Produção)

1. Crie uma conta em [TiDB Cloud](https://tidbcloud.com/)
2. Crie um novo cluster
3. Copie a connection string
4. Configure `.env.local`:

```env
DATABASE_URL=mysql://user:password@host:port/grandy_lms?ssl=true
```

### Migrations do Banco de Dados

#### Gerar Nova Migration

Após modificar `drizzle/schema.ts`:

```bash
pnpm drizzle-kit generate
```

Isso criará um arquivo SQL em `drizzle/migrations/`.

#### Aplicar Migrations

```bash
pnpm drizzle-kit migrate
```

#### Visualizar Status

```bash
pnpm drizzle-kit studio
```

Isso abrirá uma interface visual para explorar o banco.

#### Reverter Migration (Cuidado!)

```bash
# Não há comando de rollback automático
# Você precisa executar manualmente o SQL reverso
mysql -u grandy -p grandy_lms < drizzle/migrations/revert.sql
```

## 📦 Estrutura de Pastas Após Setup

```
rh360/
├── .env.local                 # ← Criar este arquivo
├── node_modules/              # ← Criado por pnpm install
├── client/
│   ├── src/
│   ├── public/
│   └── index.html
├── server/
│   ├── _core/
│   ├── routers.ts
│   └── db.ts
├── drizzle/
│   ├── schema.ts
│   └── migrations/            # ← Criado por drizzle-kit generate
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
└── README.md
```

## 🎯 Primeiros Passos Após Setup

### 1. Verificar Instalação

```bash
# Verificar tipos
pnpm check

# Executar testes
pnpm test

# Build
pnpm build
```

### 2. Explorar o Projeto

- Abra `client/src/App.tsx` para entender o roteamento
- Veja `server/routers.ts` para entender a API
- Explore `drizzle/schema.ts` para entender o banco

### 3. Criar Primeira Feature

Siga o guia em [DEVELOPMENT.md](./DEVELOPMENT.md)

### 4. Fazer Commit

```bash
git add .
git commit -m "Initial setup"
git push origin main
```

## 🔍 Troubleshooting

### Erro: "Cannot find module 'mysql2'"

```bash
# Solução: Reinstalar dependências
pnpm install
pnpm install mysql2 --save
```

### Erro: "DATABASE_URL is not set"

```bash
# Solução: Criar arquivo .env.local com DATABASE_URL
echo "DATABASE_URL=mysql://user:password@localhost:3306/grandy_lms" > .env.local
```

### Erro: "Connection refused" ao banco

```bash
# Verificar se MySQL está rodando
# Docker
docker ps | grep mysql

# Ou MySQL local
sudo systemctl status mysql

# Ou conectar manualmente
mysql -u grandy -p -h localhost
```

### Erro: "Port 3000 already in use"

```bash
# Encontrar processo na porta 3000
lsof -i :3000

# Matar processo
kill -9 <PID>

# Ou usar porta diferente
PORT=3001 pnpm dev
```

### Erro: "tRPC error: UNAUTHORIZED"

```bash
# Solução: Fazer login primeiro
# Clique em "Já tenho conta" na landing page
# Ou configure OWNER_OPEN_ID em .env.local
```

### Erro: "TypeScript errors"

```bash
# Verificar tipos
pnpm check

# Corrigir automaticamente
pnpm format
```

## 🐛 Debug

### Ativar Logs Detalhados

```bash
# Terminal
DEBUG=grandy:* pnpm dev

# Ou no código
console.log('Debug info:', data);
```

### Inspecionar Banco de Dados

```bash
# Abrir interface visual
pnpm drizzle-kit studio

# Ou conectar via MySQL CLI
mysql -u grandy -p grandy_lms
```

### Inspecionar Requisições tRPC

1. Abra DevTools (F12)
2. Vá para Network
3. Procure por requisições para `/api/trpc`
4. Veja payload e response

## 📚 Próximos Passos

- Leia [README.md](./README.md) para visão geral
- Leia [ARCHITECTURE.md](./ARCHITECTURE.md) para entender a arquitetura
- Leia [DEVELOPMENT.md](./DEVELOPMENT.md) para começar a desenvolver
- Leia [API.md](./API.md) para documentação da API tRPC

## 🆘 Suporte

Se encontrar problemas:

1. Verifique este guia novamente
2. Procure em [GitHub Issues](https://github.com/marcela-ship-it/rh360/issues)
3. Crie um novo issue com detalhes
4. Entre em contato: marcela@grandy.com

---

**Última Atualização:** Maio 2026  
**Versão:** 1.0.0
