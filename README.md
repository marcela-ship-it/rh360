# RH 360 - Da Execução à Estratégia

![RH 360 Logo](./client/public/logo-grandy.jpg)

Plataforma de Educação a Distância (EAD) especializada em **Desenvolvimento em Recursos Humanos**, conectando o operacional ao pensamento estratégico. Desenvolvida com tecnologias modernas e arquitetura escalável.

## 📋 Índice

- [Visão Geral](#visão-geral)
- [Características](#características)
- [Stack Tecnológico](#stack-tecnológico)
- [Arquitetura](#arquitetura)
- [Instalação](#instalação)
- [Configuração](#configuração)
- [Uso](#uso)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [API tRPC](#api-trpc)
- [Banco de Dados](#banco-de-dados)
- [Autenticação](#autenticação)
- [Funcionalidades](#funcionalidades)
- [Desenvolvimento](#desenvolvimento)
- [Deploy](#deploy)
- [Contribuição](#contribuição)

## 🎯 Visão Geral

O **RH 360** é uma plataforma completa de aprendizagem que oferece uma experiência integrada para alunos e administradores. A plataforma foi desenvolvida com foco em:

- **Experiência do Usuário:** Interface intuitiva e responsiva
- **Segurança:** Autenticação OAuth, validação de dados, controle de acesso por papel
- **Escalabilidade:** Arquitetura modular com tRPC e banco de dados relacional
- **Performance:** Otimização de componentes, lazy loading e cache inteligente

### Públicos-Alvo

| Perfil | Descrição |
|--------|-----------|
| **Alunos** | Profissionais de RH que desejam evoluir do operacional para a estratégia |
| **Administradores** | Gestores da plataforma responsáveis por conteúdo e relatórios |
| **Instrutores** | Criadores de cursos e gerenciadores de módulos |

## ✨ Características

### Para Alunos

- ✅ **Dashboard Personalizado:** Visualização de progresso, módulos em andamento e próximos passos
- ✅ **Trilha de Aprendizagem:** Módulos sequenciais com desbloqueio progressivo
- ✅ **Player de Videoaula:** Reprodução de vídeos com controle de progresso e playlist
- ✅ **Materiais de Apoio:** Download de PDFs, slides e recursos complementares
- ✅ **Sistema de Provas:** Questões de múltipla escolha com correção automática
- ✅ **Certificação:** Emissão automática de certificados ao atingir 70% de aprovação
- ✅ **Chat da Turma:** Comunicação com colegas e instrutores por módulo
- ✅ **Perfil Editável:** Gestão de dados pessoais e foto de perfil
- ✅ **Relatório de Progresso:** Gráficos e estatísticas de desempenho

### Para Administradores

- ✅ **Dashboard Executivo:** KPIs gerais da plataforma e atividade recente
- ✅ **Gestão de Usuários:** Tabela completa com busca, filtros e ações
- ✅ **Editor de Módulos:** CRUD com drag-and-drop para reordenação
- ✅ **Banco de Questões:** Gerenciamento completo de questões por módulo
- ✅ **Análise de Desempenho:** Gráficos de progressão e distribuição de notas
- ✅ **Moderação de Chat:** Visualização e gerenciamento de mensagens
- ✅ **Relatórios:** Exportação de dados de alunos e desempenho

## 🛠 Stack Tecnológico

### Frontend

| Tecnologia | Versão | Propósito |
|-----------|--------|----------|
| **React** | 19.2.1 | Framework UI |
| **TypeScript** | 5.9.3 | Tipagem estática |
| **Tailwind CSS** | 4.1.14 | Estilização e design system |
| **Vite** | 7.1.7 | Build tool e dev server |
| **React Hook Form** | 7.64.0 | Gerenciamento de formulários |
| **Zod** | 4.1.12 | Validação de schemas |
| **Wouter** | 3.3.5 | Roteamento leve |
| **Recharts** | 2.15.2 | Gráficos e visualizações |
| **Lucide React** | 0.453.0 | Ícones |
| **Radix UI** | Múltiplas | Componentes acessíveis |

### Backend

| Tecnologia | Versão | Propósito |
|-----------|--------|----------|
| **Express** | 4.21.2 | Framework web |
| **tRPC** | 11.6.0 | RPC type-safe |
| **Node.js** | 22.13.0 | Runtime |
| **Drizzle ORM** | 0.44.5 | ORM e migrations |
| **MySQL** | 3.15.0 | Driver de banco |
| **Jose** | 6.1.0 | JWT e segurança |

### Banco de Dados

| Tecnologia | Propósito |
|-----------|----------|
| **MySQL/TiDB** | Banco de dados relacional |
| **Drizzle Kit** | Gerenciamento de migrations |

### DevTools

| Tecnologia | Propósito |
|-----------|----------|
| **Vitest** | Testes unitários |
| **Prettier** | Formatação de código |
| **TypeScript Compiler** | Verificação de tipos |
| **pnpm** | Gerenciador de pacotes |

## 🏗 Arquitetura

### Diagrama de Camadas

```
┌─────────────────────────────────────────────────────────┐
│                    Frontend (React)                      │
│  ┌──────────────────────────────────────────────────┐   │
│  │  Pages (Home, Cadastro, Aluno, Admin)           │   │
│  │  Components (UI, Forms, Charts)                 │   │
│  │  Contexts (Auth, Theme)                         │   │
│  └──────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│                  tRPC Client Layer                       │
│  ┌──────────────────────────────────────────────────┐   │
│  │  trpc.auth, trpc.users, trpc.modules, etc.      │   │
│  │  Hooks: useQuery, useMutation                   │   │
│  └──────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│                  Backend (Express)                       │
│  ┌──────────────────────────────────────────────────┐   │
│  │  tRPC Routers                                   │   │
│  │  ├── auth (login, logout, register)             │   │
│  │  ├── users (CRUD de usuários)                   │   │
│  │  ├── modules (CRUD de módulos)                  │   │
│  │  ├── lessons (CRUD de aulas)                    │   │
│  │  ├── questions (CRUD de questões)               │   │
│  │  ├── progress (progresso do aluno)              │   │
│  │  ├── exams (provas e tentativas)                │   │
│  │  ├── chat (mensagens)                           │   │
│  │  └── certificates (certificados)                │   │
│  └──────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│                  Banco de Dados (MySQL)                 │
│  ┌──────────────────────────────────────────────────┐   │
│  │  Tabelas:                                       │   │
│  │  ├── users (perfis de usuários)                 │   │
│  │  ├── modules (módulos do curso)                 │   │
│  │  ├── lessons (aulas)                            │   │
│  │  ├── materials (materiais de apoio)             │   │
│  │  ├── questions (banco de questões)              │   │
│  │  ├── user_progress (progresso do aluno)         │   │
│  │  ├── exam_attempts (tentativas de prova)        │   │
│  │  ├── chat_messages (mensagens)                  │   │
│  │  └── certificates (certificados)                │   │
│  └──────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

### Fluxo de Autenticação

```
1. Usuário clica em "Login" → Redireciona para Manus OAuth
2. Manus OAuth → Callback para /api/oauth/callback
3. Backend valida token e cria sessão
4. Frontend recebe cookie de sessão
5. tRPC inclui sessão em cada requisição
6. Backend valida sessão e injeta ctx.user
7. Procedimentos protegidos verificam ctx.user.role
```

## 📦 Instalação

### Pré-requisitos

- Node.js 22.13.0 ou superior
- pnpm 10.15.1 ou superior
- MySQL 8.0 ou TiDB

### Passos

1. **Clone o repositório:**

```bash
git clone https://github.com/marcela-ship-it/rh360.git
cd rh360
```

2. **Instale as dependências:**

```bash
pnpm install
```

3. **Configure as variáveis de ambiente:**

Crie um arquivo `.env.local` na raiz do projeto:

```env
# Banco de Dados
DATABASE_URL=mysql://user:password@localhost:3306/grandy_lms

# Autenticação
JWT_SECRET=seu_jwt_secret_super_seguro
VITE_APP_ID=seu_app_id_manus
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://portal.manus.im

# Informações do Proprietário
OWNER_OPEN_ID=seu_open_id
OWNER_NAME=Seu Nome

# APIs Internas
BUILT_IN_FORGE_API_URL=https://forge.manus.im
BUILT_IN_FORGE_API_KEY=sua_api_key
VITE_FRONTEND_FORGE_API_URL=https://forge.manus.im
VITE_FRONTEND_FORGE_API_KEY=sua_frontend_api_key

# Analytics
VITE_ANALYTICS_ENDPOINT=https://analytics.manus.im
VITE_ANALYTICS_WEBSITE_ID=seu_website_id
```

4. **Configure o banco de dados:**

```bash
pnpm drizzle-kit generate
pnpm drizzle-kit migrate
```

5. **Inicie o servidor de desenvolvimento:**

```bash
pnpm dev
```

O servidor estará disponível em `http://localhost:3000`

## ⚙️ Configuração

### Variáveis de Ambiente

| Variável | Tipo | Descrição |
|----------|------|-----------|
| `DATABASE_URL` | string | URL de conexão com o banco de dados |
| `JWT_SECRET` | string | Secret para assinar JWTs |
| `VITE_APP_ID` | string | ID da aplicação no Manus OAuth |
| `OAUTH_SERVER_URL` | string | URL do servidor OAuth |
| `VITE_OAUTH_PORTAL_URL` | string | URL do portal OAuth para frontend |
| `OWNER_OPEN_ID` | string | OpenID do proprietário da plataforma |
| `OWNER_NAME` | string | Nome do proprietário |
| `BUILT_IN_FORGE_API_URL` | string | URL da API interna |
| `BUILT_IN_FORGE_API_KEY` | string | Chave de acesso da API interna |
| `VITE_FRONTEND_FORGE_API_URL` | string | URL da API para frontend |
| `VITE_FRONTEND_FORGE_API_KEY` | string | Chave de acesso para frontend |
| `VITE_ANALYTICS_ENDPOINT` | string | Endpoint de analytics |
| `VITE_ANALYTICS_WEBSITE_ID` | string | ID do website no analytics |

### Tailwind CSS Customização

O projeto usa cores customizadas da identidade Grandy. Para modificar, edite `client/src/index.css`:

```css
@layer base {
  :root {
    --grandy-primary: #1A5DAE;
    --grandy-primary-dark: #134A8E;
    --grandy-light: #EBF2FB;
    /* ... mais cores */
  }
}
```

## 🚀 Uso

### Iniciar Desenvolvimento

```bash
# Terminal 1: Servidor de desenvolvimento
pnpm dev

# Terminal 2 (opcional): Monitorar tipos
pnpm check
```

### Build para Produção

```bash
pnpm build
pnpm start
```

### Testes

```bash
# Executar testes
pnpm test

# Modo watch
pnpm test --watch

# Cobertura
pnpm test --coverage
```

### Formatação

```bash
# Formatar código
pnpm format

# Verificar tipos
pnpm check
```

## 📁 Estrutura do Projeto

```
rh360/
├── client/                          # Frontend React
│   ├── public/                      # Arquivos estáticos
│   │   └── logo-grandy.jpg         # Logo da marca
│   ├── src/
│   │   ├── pages/                  # Páginas principais
│   │   │   ├── Home.tsx            # Landing page
│   │   │   ├── Cadastro.tsx        # Cadastro em 4 etapas
│   │   │   ├── aluno/              # Páginas do aluno
│   │   │   │   ├── Dashboard.tsx
│   │   │   │   ├── Modulos.tsx
│   │   │   │   ├── ModuloDetalhes.tsx
│   │   │   │   ├── Prova.tsx
│   │   │   │   ├── Chat.tsx
│   │   │   │   ├── Progresso.tsx
│   │   │   │   └── Perfil.tsx
│   │   │   └── admin/              # Páginas do admin
│   │   │       ├── Dashboard.tsx
│   │   │       ├── Usuarios.tsx
│   │   │       ├── Modulos.tsx
│   │   │       └── Questoes.tsx
│   │   ├── components/             # Componentes reutilizáveis
│   │   │   ├── ui/                 # Componentes Radix UI
│   │   │   ├── cadastro/           # Componentes do cadastro
│   │   │   └── ErrorBoundary.tsx
│   │   ├── layouts/                # Layouts
│   │   │   ├── AlunoLayout.tsx     # Layout do aluno
│   │   │   └── AdminLayout.tsx     # Layout do admin
│   │   ├── contexts/               # React Contexts
│   │   │   └── ThemeContext.tsx
│   │   ├── hooks/                  # Custom hooks
│   │   │   └── useAuth.ts
│   │   ├── lib/                    # Utilitários
│   │   │   └── trpc.ts
│   │   ├── App.tsx                 # Router principal
│   │   ├── main.tsx                # Entry point
│   │   └── index.css               # Estilos globais
│   ├── index.html
│   └── vite.config.ts
│
├── server/                          # Backend Express + tRPC
│   ├── _core/                      # Infraestrutura
│   │   ├── index.ts                # Servidor Express
│   │   ├── context.ts              # Contexto tRPC
│   │   ├── trpc.ts                 # Configuração tRPC
│   │   ├── oauth.ts                # Autenticação OAuth
│   │   ├── cookies.ts              # Gerenciamento de cookies
│   │   ├── env.ts                  # Variáveis de ambiente
│   │   ├── llm.ts                  # Integração LLM
│   │   ├── imageGeneration.ts      # Geração de imagens
│   │   ├── voiceTranscription.ts   # Transcrição de áudio
│   │   ├── notification.ts         # Notificações
│   │   ├── map.ts                  # Integração de mapas
│   │   └── systemRouter.ts         # Router de sistema
│   ├── db.ts                       # Funções de banco de dados
│   ├── routers.ts                  # Routers tRPC principais
│   └── auth.logout.test.ts         # Testes de exemplo
│
├── drizzle/                         # Schema e migrations
│   ├── schema.ts                   # Definição de tabelas
│   └── migrations/                 # Arquivos SQL gerados
│
├── shared/                          # Código compartilhado
│   └── const.ts                    # Constantes
│
├── storage/                         # Helpers de armazenamento
│   └── s3.ts                       # Integração S3
│
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
├── vite.config.ts
├── vitest.config.ts
├── drizzle.config.ts
├── components.json
└── README.md
```

## 🔌 API tRPC

### Estrutura de Routers

O projeto usa tRPC para criar uma API type-safe. Os routers são organizados por domínio:

#### Auth Router

```typescript
// Login e autenticação
trpc.auth.me.useQuery()              // Obter usuário atual
trpc.auth.logout.useMutation()       // Fazer logout
trpc.auth.register.useMutation()     // Registrar novo usuário
```

#### Users Router

```typescript
// Gestão de usuários (admin)
trpc.users.list.useQuery()           // Listar usuários
trpc.users.getById.useQuery(id)      // Obter usuário por ID
trpc.users.update.useMutation()      // Atualizar usuário
trpc.users.delete.useMutation()      // Deletar usuário
```

#### Modules Router

```typescript
// Gestão de módulos
trpc.modules.list.useQuery()         // Listar módulos
trpc.modules.getById.useQuery(id)    // Obter módulo
trpc.modules.create.useMutation()    // Criar módulo
trpc.modules.update.useMutation()    // Atualizar módulo
trpc.modules.delete.useMutation()    // Deletar módulo
```

#### Progress Router

```typescript
// Progresso do aluno
trpc.progress.getUserProgress.useQuery(userId)
trpc.progress.markLessonComplete.useMutation()
trpc.progress.getModuleProgress.useQuery(moduleId)
```

#### Exams Router

```typescript
// Provas e tentativas
trpc.exams.getQuestions.useQuery(moduleId)
trpc.exams.submitAttempt.useMutation()
trpc.exams.getAttempts.useQuery(userId)
```

### Exemplo de Uso

```typescript
// Frontend
import { trpc } from '@/lib/trpc';

function MyComponent() {
  // Query
  const { data: user, isLoading } = trpc.auth.me.useQuery();
  
  // Mutation
  const updateMutation = trpc.users.update.useMutation({
    onSuccess: () => {
      // Invalidar cache
      trpc.useUtils().users.getById.invalidate();
    }
  });
  
  return (
    <button onClick={() => updateMutation.mutate({ id: 1, name: 'Novo Nome' })}>
      Atualizar
    </button>
  );
}
```

## 🗄 Banco de Dados

### Schema

#### Tabela: users

```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  openId VARCHAR(64) UNIQUE NOT NULL,
  name TEXT,
  email VARCHAR(320),
  loginMethod VARCHAR(64),
  role ENUM('user', 'admin') DEFAULT 'user',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  lastSignedIn TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### Tabela: modules

```sql
CREATE TABLE modules (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  order INT,
  active BOOLEAN DEFAULT true,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

#### Tabela: lessons

```sql
CREATE TABLE lessons (
  id INT AUTO_INCREMENT PRIMARY KEY,
  moduleId INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  videoUrl VARCHAR(500),
  duration INT,
  order INT,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (moduleId) REFERENCES modules(id)
);
```

#### Tabela: questions

```sql
CREATE TABLE questions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  moduleId INT NOT NULL,
  enunciado TEXT NOT NULL,
  optionA VARCHAR(500),
  optionB VARCHAR(500),
  optionC VARCHAR(500),
  optionD VARCHAR(500),
  correctAnswer ENUM('A', 'B', 'C', 'D'),
  difficulty ENUM('easy', 'medium', 'hard'),
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (moduleId) REFERENCES modules(id)
);
```

#### Tabela: exam_attempts

```sql
CREATE TABLE exam_attempts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  userId INT NOT NULL,
  moduleId INT NOT NULL,
  score DECIMAL(5, 2),
  status ENUM('pending', 'completed', 'failed'),
  attemptNumber INT,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id),
  FOREIGN KEY (moduleId) REFERENCES modules(id)
);
```

#### Tabela: certificates

```sql
CREATE TABLE certificates (
  id INT AUTO_INCREMENT PRIMARY KEY,
  userId INT NOT NULL,
  moduleId INT NOT NULL,
  certificateUrl VARCHAR(500),
  issuedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id),
  FOREIGN KEY (moduleId) REFERENCES modules(id)
);
```

### Migrations

As migrations são gerenciadas com Drizzle Kit:

```bash
# Gerar migration a partir do schema
pnpm drizzle-kit generate

# Aplicar migrations
pnpm drizzle-kit migrate

# Visualizar status
pnpm drizzle-kit studio
```

## 🔐 Autenticação

### Fluxo OAuth

O projeto usa **Manus OAuth** para autenticação:

1. **Login:** Usuário clica em "Login" e é redirecionado para o portal Manus
2. **Callback:** Após autenticação, Manus redireciona para `/api/oauth/callback`
3. **Sessão:** Backend cria uma sessão segura com JWT
4. **Cookie:** Frontend recebe um cookie de sessão `app_session_id`
5. **Requisições:** Cada requisição tRPC inclui o cookie automaticamente

### Controle de Acesso

O projeto implementa **Role-Based Access Control (RBAC)**:

```typescript
// Backend
const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== 'admin') {
    throw new TRPCError({ code: 'FORBIDDEN' });
  }
  return next({ ctx });
});

// Frontend
function AdminPanel() {
  const { user } = useAuth();
  
  if (user?.role !== 'admin') {
    return <Navigate to="/" />;
  }
  
  return <AdminContent />;
}
```

## 🎓 Funcionalidades Principais

### 1. Cadastro em 4 Etapas

**Etapa 1: Dados Pessoais**
- Upload de foto (preview com FileReader)
- CPF com máscara (999.999.999-99)
- Senha com indicador de força
- Validação com React Hook Form + Zod

**Etapa 2: Contato e Endereço**
- Email e telefone
- Busca automática de CEP via ViaCEP
- Preenchimento automático de endereço
- Validação de CEP

**Etapa 3: Perfil Profissional**
- Empresa
- Cargo
- Setor de atuação (select)
- Nível de formação (select)

**Etapa 4: Finalização**
- Aceite de termos e condições
- Resumo de todos os dados
- Botão de confirmação

### 2. Trilha de Aprendizagem

- **Desbloqueio Sequencial:** Próximo módulo liberado após ≥70% na prova anterior
- **Status Visual:** Concluído (verde), Em andamento (azul), Bloqueado (cinza)
- **Progresso:** Barra de progresso por módulo
- **Recomendações:** Sugestões de próximos passos

### 3. Player de Videoaula

- **Reprodução:** Vídeo 16:9 responsivo
- **Playlist:** Lista lateral com aulas do módulo
- **Controles:** Play, pause, volume, fullscreen
- **Progresso:** Barra de progresso com timestamp
- **Materiais:** Download de PDFs e slides

### 4. Sistema de Provas

- **Questões:** Múltipla escolha com 4 alternativas
- **Correção:** Automática com cálculo de nota
- **Aprovação:** ≥70% para aprovação
- **Certificado:** Emissão automática ao aprovar
- **Tentativas:** Histórico de todas as tentativas

### 5. Chat da Turma

- **Mensagens:** Por módulo/turma
- **Histórico:** Carregamento de mensagens anteriores
- **Notificações:** Indicador de novas mensagens
- **Moderação:** Admin pode deletar/fixar mensagens

### 6. Relatórios e Analytics

- **Dashboard:** KPIs gerais da plataforma
- **Gráficos:** Progressão por módulo, distribuição de notas
- **Tabelas:** Listagem de alunos com filtros
- **Exportação:** Dados em CSV/PDF (em desenvolvimento)

## 💻 Desenvolvimento

### Adicionar Nova Funcionalidade

1. **Atualizar Schema (se necessário):**

```typescript
// drizzle/schema.ts
export const myTable = mysqlTable('my_table', {
  id: int('id').autoincrement().primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  createdAt: timestamp('createdAt').defaultNow(),
});
```

2. **Gerar Migration:**

```bash
pnpm drizzle-kit generate
```

3. **Criar Procedimento tRPC:**

```typescript
// server/routers.ts
export const appRouter = router({
  myFeature: router({
    list: publicProcedure.query(async ({ ctx }) => {
      const db = await getDb();
      return db.select().from(myTable);
    }),
    create: protectedProcedure
      .input(z.object({ name: z.string() }))
      .mutation(async ({ ctx, input }) => {
        // Implementação
      }),
  }),
});
```

4. **Usar no Frontend:**

```typescript
// client/src/pages/MyPage.tsx
import { trpc } from '@/lib/trpc';

export default function MyPage() {
  const { data } = trpc.myFeature.list.useQuery();
  const createMutation = trpc.myFeature.create.useMutation();
  
  return (
    <div>
      {/* Implementação */}
    </div>
  );
}
```

5. **Testar:**

```typescript
// server/myFeature.test.ts
import { describe, it, expect } from 'vitest';
import { appRouter } from './routers';

describe('myFeature', () => {
  it('should list items', async () => {
    const caller = appRouter.createCaller({});
    const result = await caller.myFeature.list();
    expect(result).toBeDefined();
  });
});
```

### Boas Práticas

- ✅ Use TypeScript para tudo
- ✅ Valide inputs com Zod
- ✅ Escreva testes para lógica crítica
- ✅ Use componentes Radix UI para consistência
- ✅ Mantenha componentes pequenos e focados
- ✅ Documente funções complexas
- ✅ Use hooks customizados para lógica reutilizável
- ✅ Optimize queries com caching
- ✅ Implemente error boundaries

## 🚀 Deploy

### Plataforma Recomendada: Manus

O projeto foi desenvolvido para rodar na plataforma **Manus**, que oferece:

- ✅ Deploy automático
- ✅ Banco de dados gerenciado
- ✅ SSL/HTTPS automático
- ✅ Domínio customizado
- ✅ Variáveis de ambiente seguras
- ✅ Logs e monitoramento

### Deploy Manual

Para deploy em outro servidor:

1. **Build:**

```bash
pnpm build
```

2. **Configurar Variáveis:**

```bash
export DATABASE_URL=...
export JWT_SECRET=...
# ... outras variáveis
```

3. **Iniciar:**

```bash
pnpm start
```

### Checklist de Deploy

- [ ] Todas as variáveis de ambiente configuradas
- [ ] Banco de dados migrado
- [ ] Build sem erros
- [ ] Testes passando
- [ ] SSL/HTTPS habilitado
- [ ] Backup do banco de dados configurado
- [ ] Logs centralizados
- [ ] Monitoramento ativo
- [ ] Plano de recuperação de desastres

## 🤝 Contribuição

### Como Contribuir

1. Fork o repositório
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

### Padrões de Código

- Siga o estilo do Prettier
- Use TypeScript strict mode
- Adicione tipos explícitos
- Escreva testes para novas funcionalidades
- Documente funções públicas

## 📝 Licença

Este projeto está licenciado sob a Licença MIT - veja o arquivo LICENSE para detalhes.

## 📧 Suporte

Para suporte, entre em contato com:

- **Email:** marcela@grandy.com
- **GitHub Issues:** https://github.com/marcela-ship-it/rh360/issues
- **Documentação:** https://github.com/marcela-ship-it/rh360/wiki

## 🙏 Agradecimentos

- Desenvolvido com ❤️ para a plataforma Grandy
- Inspirado em melhores práticas de EAD
- Construído com tecnologias modernas e escaláveis

---

**Versão:** 1.0.0  
**Última Atualização:** Maio 2026  
**Status:** Em Desenvolvimento Ativo ✨
