import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, boolean, json, date } from "drizzle-orm/mysql-core";
import { relations } from "drizzle-orm";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// Perfis estendidos (dados do aluno)
export const perfis = mysqlTable("perfis", {
  id: int("id").primaryKey().references(() => users.id),
  tipo: mysqlEnum("tipo", ["aluno", "admin"]).default("aluno").notNull(),
  nomeCompleto: text("nome_completo").notNull(),
  email: varchar("email", { length: 320 }).notNull().unique(),
  cpf: varchar("cpf", { length: 14 }).unique(),
  dataNascimento: date("data_nascimento"),
  genero: mysqlEnum("genero", ["masculino", "feminino", "outro", "nao_informar"]),
  fotoUrl: text("foto_url"),
  telefone: varchar("telefone", { length: 20 }),
  whatsapp: varchar("whatsapp", { length: 20 }),
  cep: varchar("cep", { length: 10 }),
  estado: varchar("estado", { length: 2 }),
  cidade: varchar("cidade", { length: 100 }),
  bairro: varchar("bairro", { length: 100 }),
  endereco: text("endereco"),
  numero: varchar("numero", { length: 20 }),
  complemento: text("complemento"),
  empresa: varchar("empresa", { length: 200 }),
  cargo: varchar("cargo", { length: 100 }),
  setor: varchar("setor", { length: 100 }),
  tempoRh: varchar("tempo_rh", { length: 50 }),
  nivelFormacao: varchar("nivel_formacao", { length: 100 }),
  areaFormacao: varchar("area_formacao", { length: 100 }),
  comoConheceu: varchar("como_conheceu", { length: 100 }),
  objetivo: text("objetivo"),
  ativo: boolean("ativo").default(true),
  emailVerificado: boolean("email_verificado").default(false),
  termosAceitos: boolean("termos_aceitos").default(false),
  termosAceitosEm: timestamp("termos_aceitos_em"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow(),
});

export type Perfil = typeof perfis.$inferSelect;
export type InsertPerfil = typeof perfis.$inferInsert;

// Módulos do curso
export const modulos = mysqlTable("modulos", {
  id: int("id").autoincrement().primaryKey(),
  numero: int("numero").notNull().unique(),
  titulo: text("titulo").notNull(),
  descricao: text("descricao"),
  icone: varchar("icone", { length: 10 }).default("📚"),
  ativo: boolean("ativo").default(true),
  ordem: int("ordem").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export type Modulo = typeof modulos.$inferSelect;
export type InsertModulo = typeof modulos.$inferInsert;

// Aulas de cada módulo
export const aulas = mysqlTable("aulas", {
  id: int("id").autoincrement().primaryKey(),
  moduloId: int("modulo_id").notNull().references(() => modulos.id, { onDelete: "cascade" }),
  titulo: text("titulo").notNull(),
  descricao: text("descricao"),
  videoUrl: text("video_url"),
  duracaoMin: int("duracao_min").default(0),
  ordem: int("ordem").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export type Aula = typeof aulas.$inferSelect;
export type InsertAula = typeof aulas.$inferInsert;

// Materiais (PDFs, slides, etc)
export const materiais = mysqlTable("materiais", {
  id: int("id").autoincrement().primaryKey(),
  moduloId: int("modulo_id").references(() => modulos.id, { onDelete: "cascade" }),
  aulaId: int("aula_id").references(() => aulas.id, { onDelete: "cascade" }),
  nome: text("nome").notNull(),
  tipo: varchar("tipo", { length: 20 }).notNull(),
  url: text("url").notNull(),
  tamanhoKb: int("tamanho_kb"),
  createdAt: timestamp("created_at").defaultNow(),
});

export type Material = typeof materiais.$inferSelect;
export type InsertMaterial = typeof materiais.$inferInsert;

// Questões das provas
export const questoes = mysqlTable("questoes", {
  id: int("id").autoincrement().primaryKey(),
  moduloId: int("modulo_id").notNull().references(() => modulos.id, { onDelete: "cascade" }),
  enunciado: text("enunciado").notNull(),
  opcaoA: text("opcao_a").notNull(),
  opcaoB: text("opcao_b").notNull(),
  opcaoC: text("opcao_c").notNull(),
  opcaoD: text("opcao_d").notNull(),
  correta: mysqlEnum("correta", ["a", "b", "c", "d"]).notNull(),
  explicacao: text("explicacao"),
  ordem: int("ordem").default(0),
});

export type Questao = typeof questoes.$inferSelect;
export type InsertQuestao = typeof questoes.$inferInsert;

// Progresso do aluno por aula
export const progressoAulas = mysqlTable("progresso_aulas", {
  id: int("id").autoincrement().primaryKey(),
  alunoId: int("aluno_id").notNull().references(() => perfis.id, { onDelete: "cascade" }),
  aulaId: int("aula_id").notNull().references(() => aulas.id, { onDelete: "cascade" }),
  concluida: boolean("concluida").default(false),
  progressoPct: int("progresso_pct").default(0),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow(),
});

export type ProgressoAula = typeof progressoAulas.$inferSelect;
export type InsertProgressoAula = typeof progressoAulas.$inferInsert;

// Tentativas de prova
export const tentativasProva = mysqlTable("tentativas_prova", {
  id: int("id").autoincrement().primaryKey(),
  alunoId: int("aluno_id").notNull().references(() => perfis.id, { onDelete: "cascade" }),
  moduloId: int("modulo_id").notNull().references(() => modulos.id, { onDelete: "cascade" }),
  notaPct: int("nota_pct").notNull(),
  aprovado: boolean("aprovado").notNull(),
  respostas: json("respostas"),
  createdAt: timestamp("created_at").defaultNow(),
});

export type TentativaProva = typeof tentativasProva.$inferSelect;
export type InsertTentativaProva = typeof tentativasProva.$inferInsert;

// Mensagens do chat
export const chatMensagens = mysqlTable("chat_mensagens", {
  id: int("id").autoincrement().primaryKey(),
  moduloId: int("modulo_id").notNull().references(() => modulos.id, { onDelete: "cascade" }),
  autorId: int("autor_id").notNull().references(() => perfis.id, { onDelete: "cascade" }),
  texto: text("texto").notNull(),
  fixada: boolean("fixada").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export type ChatMensagem = typeof chatMensagens.$inferSelect;
export type InsertChatMensagem = typeof chatMensagens.$inferInsert;

// Certificados emitidos
export const certificados = mysqlTable("certificados", {
  id: int("id").autoincrement().primaryKey(),
  alunoId: int("aluno_id").notNull().references(() => perfis.id, { onDelete: "cascade" }),
  moduloId: int("modulo_id").notNull().references(() => modulos.id, { onDelete: "cascade" }),
  codigo: varchar("codigo", { length: 100 }).notNull().unique(),
  emitisoEm: timestamp("emitido_em").defaultNow(),
});

export type Certificado = typeof certificados.$inferSelect;
export type InsertCertificado = typeof certificados.$inferInsert;