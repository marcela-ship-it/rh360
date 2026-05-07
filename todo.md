# Grandy LMS - TODO

## Fase 1: Identidade Visual e Configuração Base
- [x] Configurar Tailwind CSS com cores Grandy (#1A5DAE, #134A8E, etc.)
- [x] Importar fonte Inter no index.html
- [x] Configurar variáveis CSS globais
- [x] Integrar logo nos layouts

## Fase 2: Schema do Banco de Dados
- [x] Criar tabela `perfis` (usuários - alunos e admins)
- [x] Criar tabela `modulos` (módulos do curso)
- [x] Criar tabela `aulas` (aulas de cada módulo)
- [x] Criar tabela `materiais` (PDFs, slides, etc.)
- [x] Criar tabela `questoes` (banco de questões)
- [x] Criar tabela `progresso_aulas` (progresso do aluno)
- [x] Criar tabela `tentativas_prova` (histórico de provas)
- [x] Criar tabela `chat_mensagens` (chat por módulo)
- [x] Criar tabela `certificados` (certificados emitidos)
- [x] Configurar RLS (Row Level Security)

## Fase 3: Landing Page
- [x] Criar landing page institucional
- [x] Adicionar CTA de cadastro
- [x] Adicionar CTA de login
- [x] Integrar logo Grandy
- [x] Aplicar identidade visual completa

## Fase 4: Autenticação e Cadastro
- [x] Implementar login com Manus OAuth
- [ ] Criar página de login
- [x] Implementar cadastro em 4 etapas (stepper)
  - [x] Etapa 1: Dados pessoais (foto, CPF, senha com indicador)
  - [x] Etapa 2: Contato e endereço (busca CEP ViaCEP)
  - [x] Etapa 3: Perfil profissional (empresa, cargo, setor, formação)
  - [x] Etapa 4: Finalização (termos, resumo de dados)
- [x] Validação com React Hook Form + Zod
- [ ] Upload de foto para Supabase Storage
- [x] Tela de sucesso de cadastro

## Fase 5: Área do Aluno
- [x] Layout da área do aluno com sidebar
- [x] Dashboard do aluno
  - [x] KPIs de progresso
  - [x] Módulo em andamento
  - [x] Próximos módulos
- [x] Trilha de módulos
  - [x] Grid com status visual (concluído/em andamento/bloqueado)
  - [x] Lógica de desbloqueio sequencial (nota ≥ 70%)
- [x] Player de videoaula
  - [x] Vídeo 16:9
  - [x] Playlist lateral
  - [x] Controle de progresso
- [x] Materiais para download
  - [x] Listagem por módulo
  - [x] Ícones por tipo (PDF, XLSX, PPTX, DOCX)
- [x] Provas por módulo
  - [x] Questões de múltipla escolha
  - [x] Correção automática
  - [x] Cálculo de nota
  - [x] Emissão de certificado (≥ 70%)
- [x] Progresso do aluno
  - [x] Barras de avanço por módulo
  - [x] Tabela de tentativas de prova
- [x] Chat por módulo
  - [x] Bolhas de mensagem diferenciadas
  - [x] Histórico de mensagens
- [x] Perfil do aluno
  - [x] Edição de dados cadastrais
  - [x] Upload de foto de perfil
  - [x] Visualização de dados

## Fase 6: Área Admin
- [x] Layout da área admin com sidebar
- [x] Dashboard admin
  - [x] KPIs gerais (total alunos, módulos, provas, etc.)
  - [x] Atividade recente
  - [x] Gráficos de progressão e distribuição de notas
- [x] Gestão de usuários
  - [x] Tabela completa de alunos
  - [x] Busca e filtros
  - [x] Ações (visualizar, editar, deletar)
- [x] Editor de módulos
  - [x] CRUD de módulos
  - [x] CRUD de aulas
  - [x] Drag-and-drop para reordenação
- [x] Banco de questões
  - [x] CRUD de questões
  - [x] Filtros por módulo e dificuldade
  - [x] Visualização de estatísticas
- [ ] Chat - Moderação
  - [ ] Visualização de mensagens por módulo
  - [ ] Fixar/desafixar mensagens
  - [ ] Deletar mensagens
- [ ] Configurações
  - [ ] Nome do curso
  - [ ] Regras (toggles)
  - [ ] Aparência

## Fase 7: Funcionalidades Avançadas
- [x] Lógica de desbloqueio sequencial de módulos
- [x] Emissão automática de certificados
- [ ] Notificações de progresso
- [ ] Relatórios de desempenho
- [ ] Exportação de dados

## Fase 8: Testes e Ajustes Finais
- [ ] Testes unitários (Vitest)
- [ ] Testes de integração
- [ ] Testes de fluxo completo
- [ ] Ajustes de UX/UI
- [ ] Otimização de performance
- [ ] Verificação de acessibilidade

## Fase 9: Deploy e Entrega
- [ ] Criar checkpoint final
- [ ] Publicar plataforma
- [ ] Documentação de uso
- [ ] Entrega ao cliente
