import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const COMO_CONHECEU = [
  "Instagram/Redes sociais",
  "Indicação de colega",
  "Google/Internet",
  "LinkedIn",
  "Evento ou palestra",
  "E-mail marketing",
  "Outro",
];

const schema = z.object({
  comoConheceu: z.string().min(1, "Selecione como nos conheceu"),
  objetivo: z.string().min(20, "Conte-nos um pouco mais (mínimo 20 caracteres)"),
  termosAceitos: z.boolean().refine((val) => val === true, {
    message: "Você precisa aceitar os termos para continuar",
  }),
});

type FormData = z.infer<typeof schema>;

export default function CadastroPasso4({
  dados,
  onFinalizar,
  onVoltar,
  carregando,
}: {
  dados: any;
  onFinalizar: (d: any) => void;
  onVoltar: () => void;
  carregando: boolean;
}) {
  const { register, handleSubmit, formState: { errors }, setValue } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: dados,
  });

  return (
    <form onSubmit={handleSubmit(onFinalizar)} className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">✅ Finalização</h2>

      {/* Como conheceu */}
      <div>
        <Label htmlFor="comoConheceu">Como nos conheceu? *</Label>
        <Select onValueChange={(value) => setValue("comoConheceu", value)}>
          <SelectTrigger>
            <SelectValue placeholder="Selecione" />
          </SelectTrigger>
          <SelectContent>
            {COMO_CONHECEU.map((c) => (
              <SelectItem key={c} value={c}>
                {c}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.comoConheceu && (
          <p className="text-red-600 text-xs mt-1">{errors.comoConheceu.message}</p>
        )}
      </div>

      {/* Objetivo */}
      <div>
        <Label htmlFor="objetivo">Qual é o seu principal objetivo com este curso? *</Label>
        <Textarea
          id="objetivo"
          placeholder="Conte-nos o que espera aprender e como isso ajudará na sua carreira..."
          rows={4}
          {...register("objetivo")}
          className={errors.objetivo ? "border-red-400" : ""}
        />
        {errors.objetivo && (
          <p className="text-red-600 text-xs mt-1">{errors.objetivo.message}</p>
        )}
      </div>

      {/* Resumo dos dados */}
      <div className="bg-[#EBF2FB] border border-[#C8DEFA] rounded-lg p-4 text-sm">
        <p className="font-semibold text-[#1A5DAE] mb-3">📋 Revise seus dados principais:</p>
        <ul className="space-y-1 text-gray-700">
          <li>
            <strong>Nome:</strong> {dados.nomeCompleto}
          </li>
          <li>
            <strong>E-mail:</strong> {dados.email}
          </li>
          <li>
            <strong>Cidade:</strong> {dados.cidade}/{dados.estado}
          </li>
          <li>
            <strong>Empresa:</strong> {dados.empresa} · {dados.cargo}
          </li>
        </ul>
      </div>

      {/* Aceite de termos */}
      <div className="space-y-3">
        <div className="flex items-start gap-3">
          <Checkbox
            id="termosAceitos"
            {...register("termosAceitos")}
            className="mt-1"
          />
          <label htmlFor="termosAceitos" className="text-sm text-gray-600 cursor-pointer">
            Li e aceito os{" "}
            <a href="/termos" target="_blank" className="text-[#1A5DAE] underline font-semibold">
              Termos de Uso
            </a>{" "}
            e a{" "}
            <a href="/privacidade" target="_blank" className="text-[#1A5DAE] underline font-semibold">
              Política de Privacidade
            </a>{" "}
            da Grandy Psicologia Empresarial.
          </label>
        </div>
        {errors.termosAceitos && (
          <p className="text-red-600 text-xs">{errors.termosAceitos.message}</p>
        )}
      </div>

      {/* Botões */}
      <div className="flex gap-3 pt-4">
        <Button type="button" onClick={onVoltar} variant="outline" className="flex-1" disabled={carregando}>
          ← Voltar
        </Button>
        <Button type="submit" className="grandy-btn-primary flex-1" disabled={carregando}>
          {carregando ? (
            <>
              <span className="animate-spin mr-2">⟳</span> Criando conta...
            </>
          ) : (
            "🎓 Criar minha conta"
          )}
        </Button>
      </div>
    </form>
  );
}
