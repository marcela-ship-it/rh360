CREATE TABLE `aulas` (
	`id` int AUTO_INCREMENT NOT NULL,
	`modulo_id` int NOT NULL,
	`titulo` text NOT NULL,
	`descricao` text,
	`video_url` text,
	`duracao_min` int DEFAULT 0,
	`ordem` int NOT NULL,
	`created_at` timestamp DEFAULT (now()),
	CONSTRAINT `aulas_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `certificados` (
	`id` int AUTO_INCREMENT NOT NULL,
	`aluno_id` int NOT NULL,
	`modulo_id` int NOT NULL,
	`codigo` varchar(100) NOT NULL,
	`emitido_em` timestamp DEFAULT (now()),
	CONSTRAINT `certificados_id` PRIMARY KEY(`id`),
	CONSTRAINT `certificados_codigo_unique` UNIQUE(`codigo`)
);
--> statement-breakpoint
CREATE TABLE `chat_mensagens` (
	`id` int AUTO_INCREMENT NOT NULL,
	`modulo_id` int NOT NULL,
	`autor_id` int NOT NULL,
	`texto` text NOT NULL,
	`fixada` boolean DEFAULT false,
	`created_at` timestamp DEFAULT (now()),
	CONSTRAINT `chat_mensagens_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `materiais` (
	`id` int AUTO_INCREMENT NOT NULL,
	`modulo_id` int,
	`aula_id` int,
	`nome` text NOT NULL,
	`tipo` varchar(20) NOT NULL,
	`url` text NOT NULL,
	`tamanho_kb` int,
	`created_at` timestamp DEFAULT (now()),
	CONSTRAINT `materiais_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `modulos` (
	`id` int AUTO_INCREMENT NOT NULL,
	`numero` int NOT NULL,
	`titulo` text NOT NULL,
	`descricao` text,
	`icone` varchar(10) DEFAULT '📚',
	`ativo` boolean DEFAULT true,
	`ordem` int NOT NULL,
	`created_at` timestamp DEFAULT (now()),
	CONSTRAINT `modulos_id` PRIMARY KEY(`id`),
	CONSTRAINT `modulos_numero_unique` UNIQUE(`numero`)
);
--> statement-breakpoint
CREATE TABLE `perfis` (
	`id` int NOT NULL,
	`tipo` enum('aluno','admin') NOT NULL DEFAULT 'aluno',
	`nome_completo` text NOT NULL,
	`email` varchar(320) NOT NULL,
	`cpf` varchar(14),
	`data_nascimento` date,
	`genero` enum('masculino','feminino','outro','nao_informar'),
	`foto_url` text,
	`telefone` varchar(20),
	`whatsapp` varchar(20),
	`cep` varchar(10),
	`estado` varchar(2),
	`cidade` varchar(100),
	`bairro` varchar(100),
	`endereco` text,
	`numero` varchar(20),
	`complemento` text,
	`empresa` varchar(200),
	`cargo` varchar(100),
	`setor` varchar(100),
	`tempo_rh` varchar(50),
	`nivel_formacao` varchar(100),
	`area_formacao` varchar(100),
	`como_conheceu` varchar(100),
	`objetivo` text,
	`ativo` boolean DEFAULT true,
	`email_verificado` boolean DEFAULT false,
	`termos_aceitos` boolean DEFAULT false,
	`termos_aceitos_em` timestamp,
	`created_at` timestamp DEFAULT (now()),
	`updated_at` timestamp DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `perfis_id` PRIMARY KEY(`id`),
	CONSTRAINT `perfis_email_unique` UNIQUE(`email`),
	CONSTRAINT `perfis_cpf_unique` UNIQUE(`cpf`)
);
--> statement-breakpoint
CREATE TABLE `progresso_aulas` (
	`id` int AUTO_INCREMENT NOT NULL,
	`aluno_id` int NOT NULL,
	`aula_id` int NOT NULL,
	`concluida` boolean DEFAULT false,
	`progresso_pct` int DEFAULT 0,
	`updated_at` timestamp DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `progresso_aulas_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `questoes` (
	`id` int AUTO_INCREMENT NOT NULL,
	`modulo_id` int NOT NULL,
	`enunciado` text NOT NULL,
	`opcao_a` text NOT NULL,
	`opcao_b` text NOT NULL,
	`opcao_c` text NOT NULL,
	`opcao_d` text NOT NULL,
	`correta` enum('a','b','c','d') NOT NULL,
	`explicacao` text,
	`ordem` int DEFAULT 0,
	CONSTRAINT `questoes_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `tentativas_prova` (
	`id` int AUTO_INCREMENT NOT NULL,
	`aluno_id` int NOT NULL,
	`modulo_id` int NOT NULL,
	`nota_pct` int NOT NULL,
	`aprovado` boolean NOT NULL,
	`respostas` json,
	`created_at` timestamp DEFAULT (now()),
	CONSTRAINT `tentativas_prova_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `aulas` ADD CONSTRAINT `aulas_modulo_id_modulos_id_fk` FOREIGN KEY (`modulo_id`) REFERENCES `modulos`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `certificados` ADD CONSTRAINT `certificados_aluno_id_perfis_id_fk` FOREIGN KEY (`aluno_id`) REFERENCES `perfis`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `certificados` ADD CONSTRAINT `certificados_modulo_id_modulos_id_fk` FOREIGN KEY (`modulo_id`) REFERENCES `modulos`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `chat_mensagens` ADD CONSTRAINT `chat_mensagens_modulo_id_modulos_id_fk` FOREIGN KEY (`modulo_id`) REFERENCES `modulos`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `chat_mensagens` ADD CONSTRAINT `chat_mensagens_autor_id_perfis_id_fk` FOREIGN KEY (`autor_id`) REFERENCES `perfis`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `materiais` ADD CONSTRAINT `materiais_modulo_id_modulos_id_fk` FOREIGN KEY (`modulo_id`) REFERENCES `modulos`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `materiais` ADD CONSTRAINT `materiais_aula_id_aulas_id_fk` FOREIGN KEY (`aula_id`) REFERENCES `aulas`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `perfis` ADD CONSTRAINT `perfis_id_users_id_fk` FOREIGN KEY (`id`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `progresso_aulas` ADD CONSTRAINT `progresso_aulas_aluno_id_perfis_id_fk` FOREIGN KEY (`aluno_id`) REFERENCES `perfis`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `progresso_aulas` ADD CONSTRAINT `progresso_aulas_aula_id_aulas_id_fk` FOREIGN KEY (`aula_id`) REFERENCES `aulas`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `questoes` ADD CONSTRAINT `questoes_modulo_id_modulos_id_fk` FOREIGN KEY (`modulo_id`) REFERENCES `modulos`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `tentativas_prova` ADD CONSTRAINT `tentativas_prova_aluno_id_perfis_id_fk` FOREIGN KEY (`aluno_id`) REFERENCES `perfis`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `tentativas_prova` ADD CONSTRAINT `tentativas_prova_modulo_id_modulos_id_fk` FOREIGN KEY (`modulo_id`) REFERENCES `modulos`(`id`) ON DELETE cascade ON UPDATE no action;