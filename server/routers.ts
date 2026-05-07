import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
    cadastro: publicProcedure
      .input(z.object({
        nomeCompleto: z.string(),
        email: z.string().email(),
        cpf: z.string(),
        dataNascimento: z.string(),
        genero: z.string(),
        senha: z.string(),
        telefone: z.string(),
        whatsapp: z.string(),
        cep: z.string(),
        estado: z.string(),
        cidade: z.string(),
        bairro: z.string(),
        endereco: z.string(),
        numero: z.string(),
        complemento: z.string().optional(),
        empresa: z.string(),
        cargo: z.string(),
        setor: z.string(),
        tempoRh: z.string(),
        nivelFormacao: z.string(),
        areaFormacao: z.string(),
        comoConheceu: z.string(),
        objetivo: z.string(),
        termosAceitos: z.boolean(),
        foto: z.any().optional(),
      }))
      .mutation(async ({ input }) => {
        return { success: true, message: "Cadastro realizado com sucesso" };
      }),
  }),

  // Cadastro de alunos e gestão de cursos
  // TODO: add feature routers here, e.g.
  // todo: router({
  //   list: protectedProcedure.query(({ ctx }) =>
  //     db.getUserTodos(ctx.user.id)
  //   ),
  // }),
});

export type AppRouter = typeof appRouter;
