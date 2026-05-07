# Arquitetura do Grandy LMS

## 📐 Visão Geral da Arquitetura

O Grandy LMS segue uma arquitetura **client-server** com separação clara de responsabilidades:

```
┌─────────────────────────────────────────────────────────────────┐
│                         Frontend (React)                         │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  UI Layer (Pages, Components)                            │   │
│  │  State Management (React Hooks, Contexts)                │   │
│  │  Validation (React Hook Form, Zod)                       │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                    tRPC Client (Type-Safe RPC)                  │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Queries (useQuery)                                      │   │
│  │  Mutations (useMutation)                                 │   │
│  │  Subscriptions (opcional)                                │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                    Backend (Express + tRPC)                     │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Middleware (Auth, Logging, Error Handling)              │   │
│  │  Routers (Auth, Users, Modules, Progress, etc.)          │   │
│  │  Business Logic (Services)                               │   │
│  │  Database Layer (Drizzle ORM)                            │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                   Database (MySQL/TiDB)                         │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Relational Data Store                                   │   │
│  │  Transactions & ACID Compliance                          │   │
│  │  Indexes & Query Optimization                            │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

## 🎯 Princípios de Design

### 1. Type Safety (Segurança de Tipos)

O projeto prioriza segurança de tipos em todas as camadas:

- **Frontend:** TypeScript com strict mode
- **Backend:** TypeScript + Zod para validação
- **API:** tRPC garante tipos end-to-end
- **Banco:** Drizzle ORM com tipos gerados automaticamente

### 2. Separation of Concerns (Separação de Responsabilidades)

```
Frontend
├── Pages (Roteamento e layout)
├── Components (UI reutilizável)
├── Hooks (Lógica reutilizável)
├── Contexts (Estado global)
└── Lib (Utilitários)

Backend
├── Routers (Endpoints tRPC)
├── DB (Queries de banco)
├── Services (Lógica de negócio)
└── Middleware (Cross-cutting concerns)

Database
├── Schema (Definição de tabelas)
├── Migrations (Versionamento)
└── Indexes (Performance)
```

### 3. DRY (Don't Repeat Yourself)

- Componentes reutilizáveis
- Hooks customizados
- Utilitários compartilhados
- Validações centralizadas

### 4. SOLID Principles

- **S**ingle Responsibility: Cada componente tem uma responsabilidade
- **O**pen/Closed: Extensível sem modificar código existente
- **L**iskov Substitution: Componentes são intercambiáveis
- **I**nterface Segregation: Interfaces específicas
- **D**ependency Inversion: Depender de abstrações

## 🔄 Fluxo de Dados

### Fluxo de Leitura (Query)

```
1. Component monta
   ↓
2. useQuery() é chamado
   ↓
3. tRPC Client faz requisição HTTP
   ↓
4. Backend recebe em /api/trpc
   ↓
5. Middleware valida sessão
   ↓
6. Procedimento é executado
   ↓
7. Drizzle ORM executa SQL
   ↓
8. Banco retorna dados
   ↓
9. Procedimento retorna dados
   ↓
10. tRPC Client recebe resposta
   ↓
11. React Query atualiza cache
   ↓
12. Component re-renderiza com dados
```

### Fluxo de Escrita (Mutation)

```
1. Usuário interage (clica botão)
   ↓
2. useMutation() é chamado
   ↓
3. onMutate() - Atualização otimista
   ↓
4. tRPC Client faz requisição HTTP POST
   ↓
5. Backend recebe em /api/trpc
   ↓
6. Middleware valida sessão e autorização
   ↓
7. Validação com Zod
   ↓
8. Procedimento executa lógica
   ↓
9. Drizzle ORM executa transação
   ↓
10. Banco persiste dados
   ↓
11. Procedimento retorna resultado
   ↓
12. onSuccess() - Invalidar cache
   ↓
13. React Query refetch automático
   ↓
14. Component atualiza com novos dados
```

## 🗂️ Estrutura de Pastas Detalhada

### Frontend: `/client/src`

```
src/
├── pages/                          # Componentes de página (route-level)
│   ├── Home.tsx                   # Landing page
│   ├── Cadastro.tsx               # Cadastro em 4 etapas
│   ├── NotFound.tsx               # Página 404
│   ├── aluno/                     # Área do aluno
│   │   ├── Dashboard.tsx          # Dashboard do aluno
│   │   ├── Modulos.tsx            # Trilha de módulos
│   │   ├── ModuloDetalhes.tsx     # Detalhes e player
│   │   ├── Prova.tsx              # Sistema de provas
│   │   ├── Chat.tsx               # Chat da turma
│   │   ├── Progresso.tsx          # Relatório de progresso
│   │   └── Perfil.tsx             # Perfil do aluno
│   └── admin/                     # Área admin
│       ├── Dashboard.tsx          # Dashboard admin
│       ├── Usuarios.tsx           # Gestão de usuários
│       ├── Modulos.tsx            # Editor de módulos
│       └── Questoes.tsx           # Banco de questões
│
├── components/                     # Componentes reutilizáveis
│   ├── ui/                        # Componentes Radix UI
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   ├── input.tsx
│   │   ├── select.tsx
│   │   ├── tabs.tsx
│   │   ├── progress.tsx
│   │   └── ...
│   ├── cadastro/                  # Componentes do cadastro
│   │   ├── CadastroStepper.tsx
│   │   ├── CadastroPasso1.tsx
│   │   ├── CadastroPasso2.tsx
│   │   ├── CadastroPasso3.tsx
│   │   ├── CadastroPasso4.tsx
│   │   └── CadastroSucesso.tsx
│   ├── ErrorBoundary.tsx          # Error boundary
│   ├── DashboardLayout.tsx        # Layout dashboard
│   └── AIChatBox.tsx              # Chat com IA
│
├── layouts/                        # Layouts principais
│   ├── AlunoLayout.tsx            # Layout do aluno
│   └── AdminLayout.tsx            # Layout do admin
│
├── contexts/                       # React Contexts
│   └── ThemeContext.tsx           # Contexto de tema
│
├── hooks/                          # Custom hooks
│   ├── useAuth.ts                 # Hook de autenticação
│   └── useTheme.ts                # Hook de tema
│
├── lib/                            # Bibliotecas e utilitários
│   ├── trpc.ts                    # Cliente tRPC
│   └── utils.ts                   # Funções utilitárias
│
├── _core/                          # Core hooks e contextos
│   └── hooks/
│       └── useAuth.ts             # Hook de auth
│
├── App.tsx                         # Componente raiz
├── main.tsx                        # Entry point
└── index.css                       # Estilos globais
```

### Backend: `/server`

```
server/
├── _core/                          # Infraestrutura core
│   ├── index.ts                   # Servidor Express
│   ├── context.ts                 # Contexto tRPC com user
│   ├── trpc.ts                    # Configuração tRPC
│   ├── oauth.ts                   # Autenticação OAuth
│   ├── cookies.ts                 # Gerenciamento de cookies
│   ├── env.ts                     # Variáveis de ambiente
│   ├── llm.ts                     # Integração com LLM
│   ├── imageGeneration.ts         # Geração de imagens
│   ├── voiceTranscription.ts      # Transcrição de áudio
│   ├── notification.ts            # Sistema de notificações
│   ├── map.ts                     # Integração de mapas
│   └── systemRouter.ts            # Router de sistema
│
├── db.ts                           # Funções de banco de dados
│   ├── getDb()                    # Instância do Drizzle
│   ├── upsertUser()               # Upsert de usuário
│   ├── getUserByOpenId()          # Buscar usuário
│   └── ... (outras queries)
│
├── routers.ts                      # Routers tRPC principais
│   ├── auth.router                # Router de autenticação
│   ├── users.router               # Router de usuários
│   ├── modules.router             # Router de módulos
│   ├── lessons.router             # Router de aulas
│   ├── questions.router           # Router de questões
│   ├── progress.router            # Router de progresso
│   ├── exams.router               # Router de provas
│   ├── chat.router                # Router de chat
│   └── certificates.router        # Router de certificados
│
├── services/                       # Serviços (lógica de negócio)
│   ├── authService.ts             # Serviço de autenticação
│   ├── userService.ts             # Serviço de usuários
│   ├── moduleService.ts           # Serviço de módulos
│   ├── progressService.ts         # Serviço de progresso
│   ├── examService.ts             # Serviço de provas
│   └── certificateService.ts      # Serviço de certificados
│
├── middleware/                     # Middleware Express
│   ├── auth.ts                    # Middleware de autenticação
│   ├── errorHandler.ts            # Tratamento de erros
│   ├── logging.ts                 # Logging
│   └── cors.ts                    # CORS
│
└── auth.logout.test.ts            # Testes de exemplo
```

### Database: `/drizzle`

```
drizzle/
├── schema.ts                       # Definição de todas as tabelas
│   ├── users
│   ├── modules
│   ├── lessons
│   ├── materials
│   ├── questions
│   ├── userProgress
│   ├── examAttempts
│   ├── chatMessages
│   └── certificates
│
└── migrations/                     # Migrações SQL geradas
    ├── 0001_initial_schema.sql
    ├── 0002_add_features.sql
    └── ...
```

## 🔐 Segurança

### Autenticação

1. **OAuth 2.0:** Integração com Manus OAuth
2. **JWT:** Tokens assinados com HS256
3. **Sessão:** Cookies seguros com HttpOnly, Secure, SameSite
4. **CSRF:** Proteção automática com SameSite cookies

### Autorização

1. **Role-Based Access Control (RBAC):**
   - `user`: Aluno comum
   - `admin`: Administrador

2. **Procedimentos Protegidos:**

```typescript
// Apenas usuários autenticados
const protectedProcedure = baseProcedure
  .use(({ ctx, next }) => {
    if (!ctx.user) throw new TRPCError({ code: 'UNAUTHORIZED' });
    return next({ ctx });
  });

// Apenas administradores
const adminProcedure = protectedProcedure
  .use(({ ctx, next }) => {
    if (ctx.user.role !== 'admin') {
      throw new TRPCError({ code: 'FORBIDDEN' });
    }
    return next({ ctx });
  });
```

### Validação

1. **Input Validation:** Zod schemas
2. **SQL Injection:** Drizzle ORM com prepared statements
3. **XSS:** React escapa HTML automaticamente
4. **CORS:** Configurado para domínios específicos

### Dados Sensíveis

1. **Senhas:** Nunca armazenadas (OAuth)
2. **Tokens:** Armazenados em cookies HttpOnly
3. **Variáveis:** Carregadas de `.env`, nunca commitadas
4. **Logs:** Não incluem dados sensíveis

## 🎨 Design System

### Cores Grandy

```css
--grandy-primary: #1A5DAE;        /* Azul principal */
--grandy-primary-dark: #134A8E;   /* Azul escuro */
--grandy-light: #EBF2FB;          /* Azul claro */
--grandy-accent: #FF6B35;         /* Laranja */
--grandy-success: #10B981;        /* Verde */
--grandy-warning: #F59E0B;        /* Amarelo */
--grandy-error: #EF4444;          /* Vermelho */
```

### Tipografia

```css
font-family: 'Inter', sans-serif;

/* Sizes */
--text-xs: 0.75rem;       /* 12px */
--text-sm: 0.875rem;      /* 14px */
--text-base: 1rem;        /* 16px */
--text-lg: 1.125rem;      /* 18px */
--text-xl: 1.25rem;       /* 20px */
--text-2xl: 1.5rem;       /* 24px */
--text-3xl: 1.875rem;     /* 30px */
--text-4xl: 2.25rem;      /* 36px */

/* Weights */
--font-normal: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;
```

### Espaçamento

```css
/* Baseado em 4px */
--space-1: 0.25rem;   /* 4px */
--space-2: 0.5rem;    /* 8px */
--space-3: 0.75rem;   /* 12px */
--space-4: 1rem;      /* 16px */
--space-6: 1.5rem;    /* 24px */
--space-8: 2rem;      /* 32px */
--space-12: 3rem;     /* 48px */
--space-16: 4rem;     /* 64px */
```

## 📊 Padrões de Dados

### Usuário

```typescript
interface User {
  id: number;
  openId: string;
  name: string | null;
  email: string | null;
  role: 'user' | 'admin';
  createdAt: Date;
  updatedAt: Date;
  lastSignedIn: Date;
}
```

### Módulo

```typescript
interface Module {
  id: number;
  title: string;
  description: string | null;
  order: number;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```

### Progresso do Aluno

```typescript
interface UserProgress {
  id: number;
  userId: number;
  moduleId: number;
  lessonsCompleted: number;
  totalLessons: number;
  status: 'not_started' | 'in_progress' | 'completed';
  completedAt: Date | null;
}
```

### Tentativa de Prova

```typescript
interface ExamAttempt {
  id: number;
  userId: number;
  moduleId: number;
  score: number;
  status: 'pending' | 'completed' | 'failed';
  attemptNumber: number;
  answers: Record<string, string>;
  createdAt: Date;
}
```

## 🔄 Ciclo de Vida de uma Funcionalidade

### 1. Planejamento

- Definir requisitos
- Esboçar UI/UX
- Identificar dados necessários

### 2. Schema

- Criar/atualizar tabelas em `drizzle/schema.ts`
- Gerar migration: `pnpm drizzle-kit generate`
- Revisar SQL gerado

### 3. Backend

- Criar queries em `server/db.ts`
- Criar procedimentos em `server/routers.ts`
- Validar inputs com Zod
- Escrever testes

### 4. Frontend

- Criar página/componente
- Usar hooks tRPC (useQuery/useMutation)
- Implementar UI com Radix UI + Tailwind
- Adicionar validação com React Hook Form

### 5. Testes

- Testes unitários (Vitest)
- Testes de integração
- Testes E2E (manual)

### 6. Deploy

- Revisar código
- Fazer PR
- Merge para main
- Deploy automático

## 📈 Performance

### Otimizações Frontend

1. **Code Splitting:** Lazy loading de rotas
2. **Image Optimization:** Compressão automática
3. **Caching:** React Query cache
4. **Memoization:** useMemo, useCallback
5. **Virtual Lists:** Para listas grandes

### Otimizações Backend

1. **Database Indexes:** Índices em colunas frequentes
2. **Query Optimization:** Evitar N+1 queries
3. **Caching:** Redis (futuro)
4. **Pagination:** Limitar resultados
5. **Compression:** Gzip para respostas

### Monitoramento

1. **Logs:** Estruturados com timestamps
2. **Metrics:** Tempo de resposta, taxa de erro
3. **Alertas:** Notificações de anomalias
4. **APM:** Application Performance Monitoring

## 🧪 Testes

### Estratégia de Testes

```
Unit Tests (60%)
├── Components
├── Hooks
├── Utilities
└── Services

Integration Tests (30%)
├── Routers tRPC
├── Database queries
└── API endpoints

E2E Tests (10%)
├── Fluxos críticos
├── Cadastro completo
└── Prova completa
```

### Exemplo de Teste

```typescript
import { describe, it, expect } from 'vitest';
import { appRouter } from './routers';

describe('users.list', () => {
  it('should return list of users', async () => {
    const caller = appRouter.createCaller({
      user: { id: 1, role: 'admin' }
    });
    
    const result = await caller.users.list();
    expect(Array.isArray(result)).toBe(true);
  });
});
```

## 🚀 Escalabilidade

### Horizontal Scaling

1. **Stateless Backend:** Sem sessão em memória
2. **Load Balancer:** Distribuir requisições
3. **Database Replication:** Master-slave setup
4. **Cache Layer:** Redis para sessões

### Vertical Scaling

1. **Otimizar Queries:** Índices, joins
2. **Aumentar Recursos:** CPU, RAM
3. **Async Processing:** Jobs em background
4. **CDN:** Para assets estáticos

## 📚 Referências

- [tRPC Documentation](https://trpc.io/)
- [Drizzle ORM](https://orm.drizzle.team/)
- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Express.js](https://expressjs.com/)

---

**Última Atualização:** Maio 2026  
**Versão:** 1.0.0
