# Guia de Desenvolvimento - Grandy LMS

## 🎯 Antes de Começar

1. Leia [SETUP.md](./SETUP.md) para configurar o ambiente
2. Leia [ARCHITECTURE.md](./ARCHITECTURE.md) para entender a estrutura
3. Instale as extensões recomendadas para VS Code (veja abaixo)

## 🔧 Setup do Ambiente de Desenvolvimento

### VS Code Extensions

Instale as seguintes extensões para melhor experiência:

```
- ES7+ React/Redux/React-Native snippets (dsznajder.es7-react-js-snippets)
- Prettier - Code formatter (esbenp.prettier-vscode)
- ESLint (dbaeumer.vscode-eslint)
- TypeScript Vue Plugin (Vue) (Vue.vscode-typescript-vue-plugin)
- Tailwind CSS IntelliSense (bradlc.vscode-tailwindcss)
- Thunder Client (rangav.vscode-thunder-client)
- MySQL (cweijan.vscode-mysql)
- GitLens (eamodio.gitlens)
```

### Configuração do VS Code

Crie `.vscode/settings.json`:

```json
{
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "[typescript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[typescriptreact]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "typescript.tsdk": "node_modules/typescript/lib",
  "typescript.enablePromptUseWorkspaceTsdk": true,
  "tailwindCSS.experimental.classRegex": [
    ["cva\\(([^)]*)\\)", "(?:'|\"|`)([^']*)(?:'|\"|`)"]
  ]
}
```

## 📝 Workflow de Desenvolvimento

### 1. Criar uma Nova Branch

```bash
# Atualizar main
git checkout main
git pull origin main

# Criar nova branch
git checkout -b feature/minha-feature
# ou
git checkout -b fix/meu-bug
# ou
git checkout -b docs/melhorias-doc
```

### 2. Fazer Mudanças

```bash
# Servidor de desenvolvimento
pnpm dev

# Em outro terminal, monitorar tipos
pnpm check --watch

# Ou executar testes
pnpm test --watch
```

### 3. Commit e Push

```bash
# Ver mudanças
git status
git diff

# Adicionar arquivos
git add .

# Commit com mensagem descritiva
git commit -m "feat: adicionar novo componente de dashboard"

# Push
git push origin feature/minha-feature
```

### 4. Criar Pull Request

1. Vá para [GitHub](https://github.com/marcela-ship-it/rh360)
2. Clique em "New Pull Request"
3. Selecione sua branch
4. Preencha a descrição
5. Clique em "Create Pull Request"

### 5. Code Review e Merge

- Aguarde revisão
- Faça ajustes se necessário
- Merge para main

## 🏗️ Adicionar Nova Funcionalidade

### Exemplo: Adicionar Página de "Certificados"

#### Passo 1: Criar Schema (se necessário)

Edite `drizzle/schema.ts`:

```typescript
export const certificates = mysqlTable('certificates', {
  id: int('id').autoincrement().primaryKey(),
  userId: int('userId').notNull().references(() => users.id),
  moduleId: int('moduleId').notNull().references(() => modules.id),
  certificateUrl: varchar('certificateUrl', { length: 500 }),
  issuedAt: timestamp('issuedAt').defaultNow(),
});

export type Certificate = typeof certificates.$inferSelect;
export type InsertCertificate = typeof certificates.$inferInsert;
```

Gere migration:

```bash
pnpm drizzle-kit generate
pnpm drizzle-kit migrate
```

#### Passo 2: Criar Query no Backend

Edite `server/db.ts`:

```typescript
export async function getUserCertificates(userId: number) {
  const db = await getDb();
  if (!db) return [];
  
  return db
    .select()
    .from(certificates)
    .where(eq(certificates.userId, userId))
    .orderBy(desc(certificates.issuedAt));
}
```

#### Passo 3: Criar Router tRPC

Edite `server/routers.ts`:

```typescript
export const appRouter = router({
  // ... routers existentes
  
  certificates: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      return getUserCertificates(ctx.user.id);
    }),
    
    getById: protectedProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: 'INTERNAL_SERVER_ERROR' });
        
        return db
          .select()
          .from(certificates)
          .where(eq(certificates.id, input.id))
          .limit(1)
          .then(r => r[0]);
      }),
  }),
});
```

#### Passo 4: Criar Página no Frontend

Crie `client/src/pages/aluno/Certificados.tsx`:

```typescript
import { trpc } from '@/lib/trpc';
import { Button } from '@/components/ui/button';
import { Download, Award } from 'lucide-react';

export default function Certificados() {
  const { data: certificates, isLoading } = 
    trpc.certificates.list.useQuery();

  if (isLoading) return <div>Carregando...</div>;

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">Meus Certificados</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {certificates?.map((cert) => (
          <div key={cert.id} className="grandy-card p-6">
            <div className="flex items-center gap-3 mb-4">
              <Award size={24} className="text-[#1A5DAE]" />
              <h3 className="font-bold text-gray-900">Certificado</h3>
            </div>
            
            <p className="text-sm text-gray-600 mb-4">
              Emitido em {new Date(cert.issuedAt).toLocaleDateString('pt-BR')}
            </p>
            
            <Button className="w-full grandy-btn-primary">
              <Download size={16} className="mr-2" />
              Baixar
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
```

#### Passo 5: Adicionar Rota

Edite `client/src/App.tsx`:

```typescript
<Route path="/aluno/certificados" component={Certificados} />
```

#### Passo 6: Adicionar ao Menu

Edite `client/src/layouts/AlunoLayout.tsx`:

```typescript
const NAV = [
  // ... itens existentes
  { to: "/aluno/certificados", label: "Certificados", icon: Award },
];
```

#### Passo 7: Testar

```bash
# Servidor rodando
pnpm dev

# Ir para http://localhost:3000/aluno/certificados
# Verificar se funciona
```

#### Passo 8: Escrever Testes

Crie `server/certificates.test.ts`:

```typescript
import { describe, it, expect } from 'vitest';
import { appRouter } from './routers';

describe('certificates', () => {
  it('should list user certificates', async () => {
    const caller = appRouter.createCaller({
      user: { id: 1, role: 'user' }
    });
    
    const result = await caller.certificates.list();
    expect(Array.isArray(result)).toBe(true);
  });
});
```

Rode testes:

```bash
pnpm test
```

## 📋 Padrões de Código

### Nomeação

```typescript
// Componentes: PascalCase
MyComponent.tsx

// Funções: camelCase
function getUserData() {}

// Constantes: UPPER_SNAKE_CASE
const MAX_RETRIES = 3;

// Variáveis: camelCase
let userData = {};

// Tipos: PascalCase
interface User {}
type Status = 'active' | 'inactive';
```

### Estrutura de Componente React

```typescript
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { trpc } from '@/lib/trpc';

interface MyComponentProps {
  title: string;
  onClose?: () => void;
}

export default function MyComponent({ title, onClose }: MyComponentProps) {
  const [isOpen, setIsOpen] = useState(false);
  const mutation = trpc.myRouter.myProcedure.useMutation();

  async function handleClick() {
    try {
      await mutation.mutateAsync({ /* data */ });
    } catch (error) {
      console.error('Erro:', error);
    }
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">{title}</h2>
      <Button onClick={handleClick} disabled={mutation.isPending}>
        {mutation.isPending ? 'Carregando...' : 'Clique'}
      </Button>
    </div>
  );
}
```

### Estrutura de Router tRPC

```typescript
export const appRouter = router({
  myFeature: router({
    // Query (leitura)
    list: publicProcedure
      .query(async ({ ctx }) => {
        // Implementação
      }),

    // Query com input
    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input, ctx }) => {
        // Implementação
      }),

    // Mutation (escrita)
    create: protectedProcedure
      .input(z.object({ name: z.string() }))
      .mutation(async ({ input, ctx }) => {
        // Implementação
      }),

    // Mutation com autorização
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input, ctx }) => {
        // Implementação
      }),
  }),
});
```

### Tratamento de Erros

```typescript
// Backend
import { TRPCError } from '@trpc/server';

throw new TRPCError({
  code: 'UNAUTHORIZED',
  message: 'Você não tem permissão',
});

// Frontend
const mutation = trpc.myRouter.myProcedure.useMutation({
  onError: (error) => {
    if (error.data?.code === 'UNAUTHORIZED') {
      // Redirecionar para login
    } else {
      console.error(error.message);
    }
  },
});
```

### Validação com Zod

```typescript
import { z } from 'zod';

// Schema
const userSchema = z.object({
  name: z.string().min(3, 'Mínimo 3 caracteres'),
  email: z.string().email('Email inválido'),
  age: z.number().min(18, 'Deve ter 18 anos ou mais'),
});

// Usar em tRPC
export const appRouter = router({
  users: router({
    create: protectedProcedure
      .input(userSchema)
      .mutation(async ({ input }) => {
        // input está tipado e validado
      }),
  }),
});

// Usar em React Hook Form
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

function MyForm() {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(userSchema),
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('name')} />
      {errors.name && <span>{errors.name.message}</span>}
    </form>
  );
}
```

## 🎨 Estilização com Tailwind

### Cores Grandy

```typescript
// Usar cores customizadas
<div className="bg-[#1A5DAE] text-white">
  Conteúdo
</div>

// Ou usar classes customizadas
<div className="grandy-card">
  Conteúdo
</div>
```

### Componentes Reutilizáveis

```typescript
// Criar componente com variantes
import { cva } from 'class-variance-authority';

const buttonVariants = cva('px-4 py-2 rounded-lg font-semibold', {
  variants: {
    intent: {
      primary: 'bg-[#1A5DAE] text-white hover:bg-[#134A8E]',
      secondary: 'bg-gray-200 text-gray-900 hover:bg-gray-300',
    },
  },
  defaultVariants: {
    intent: 'primary',
  },
});

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  intent?: 'primary' | 'secondary';
}

export function MyButton({ intent, ...props }: ButtonProps) {
  return <button className={buttonVariants({ intent })} {...props} />;
}
```

## 🧪 Testes

### Executar Testes

```bash
# Todos os testes
pnpm test

# Modo watch
pnpm test --watch

# Cobertura
pnpm test --coverage

# Teste específico
pnpm test auth.logout.test.ts
```

### Estrutura de Teste

```typescript
import { describe, it, expect, beforeEach, afterEach } from 'vitest';

describe('MyFeature', () => {
  let setup: any;

  beforeEach(() => {
    // Setup antes de cada teste
  });

  afterEach(() => {
    // Cleanup após cada teste
  });

  it('should do something', async () => {
    // Arrange
    const input = { /* dados */ };

    // Act
    const result = await myFunction(input);

    // Assert
    expect(result).toBe(expected);
  });

  it('should handle errors', async () => {
    expect(() => myFunction(invalid)).toThrow();
  });
});
```

## 🔍 Debugging

### Console Logs

```typescript
// Simples
console.log('Valor:', value);

// Com contexto
console.log('User data:', { id: user.id, name: user.name });

// Diferentes níveis
console.warn('Aviso:', message);
console.error('Erro:', error);
console.info('Info:', message);
```

### DevTools

1. Abra DevTools (F12)
2. Vá para Network para ver requisições
3. Vá para Console para ver logs
4. Vá para Application → Cookies para ver sessão

### Debugger do VS Code

Crie `.vscode/launch.json`:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Debug Backend",
      "program": "${workspaceFolder}/node_modules/.bin/tsx",
      "args": ["watch", "server/_core/index.ts"],
      "console": "integratedTerminal",
      "internalConsoleOptions": "neverOpen"
    }
  ]
}
```

## 📚 Recursos Úteis

- [React Docs](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [tRPC Documentation](https://trpc.io/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Radix UI](https://www.radix-ui.com/docs/primitives/overview/introduction)
- [Drizzle ORM](https://orm.drizzle.team/docs/overview)

## ✅ Checklist Antes de Fazer PR

- [ ] Código formatado (`pnpm format`)
- [ ] Tipos verificados (`pnpm check`)
- [ ] Testes passando (`pnpm test`)
- [ ] Build sem erros (`pnpm build`)
- [ ] Sem console.log de debug
- [ ] Sem arquivos não utilizados
- [ ] Documentação atualizada
- [ ] Commit messages descritivas
- [ ] Branch atualizada com main

## 🚀 Deploy Local

```bash
# Build
pnpm build

# Start
pnpm start

# Acesse http://localhost:3000
```

---

**Última Atualização:** Maio 2026  
**Versão:** 1.0.0
