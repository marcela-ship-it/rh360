import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const SETORES = [
  "RH Generalista",
  "Recrutamento & Seleção",
  "T&D",
  "DHO",
  "Benefícios",
  "Remuneração",
  "SST",
  "DP",
  "Outro",
];

const TEMPO_RH = [
  "Menos de 1 ano",
  "1 a 2 anos",
  "3 a 5 anos",
  "6 a 10 anos",
  "Mais de 10 anos",
];

const FORMACAO = [
  "Cursando graduação",
  "Graduação completa",
  "Especialização/MBA",
  "Mestrado",
  "Doutorado",
];

const schema = z.object({
  empresa: z.string().min(2, "Informe sua empresa"),
  cargo: z.string().min(2, "Informe seu cargo"),
  setor: z.string().min(1, "Selecione o setor"),
  tempoRh: z.string().min(1, "Selecione o tempo na área"),
  nivelFormacao: z.string().min(1, "Selecione o nível de formação"),
  areaFormacao: z.string().min(2, "Informe sua área de formação"),
});

type FormData = z.infer<typeof schema>;

export default function CadastroPasso3({
  dados,
  onAvancar,
  onVoltar,
}: {
  dados: any;
  onAvancar: (d: any) => void;
  onVoltar: () => void;
}) {
  const { register, handleSubmit, formState: { errors }, setValue } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: dados,
  });

  return (
    <form onSubmit={handleSubmit(onAvancar)} className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">💼 Perfil Profissional</h2>

      {/* Empresa */}
      <div>
        <Label htmlFor="empresa">Empresa onde trabalha *</Label>
        <Input
          id="empresa"
          placeholder="Nome da empresa"
          {...register("empresa")}
          className={errors.empresa ? "border-red-400" : ""}
        />
        {errors.empresa && (
          <p className="text-red-600 text-xs mt-1">{errors.empresa.message}</p>
        )}
      </div>

      {/* Cargo e Setor */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="cargo">Cargo atual *</Label>
          <Input
            id="cargo"
            placeholder="Ex: Analista de RH"
            {...register("cargo")}
            className={errors.cargo ? "border-red-400" : ""}
          />
          {errors.cargo && (
            <p className="text-red-600 text-xs mt-1">{errors.cargo.message}</p>
          )}
        </div>
        <div>
          <Label htmlFor="setor">Setor de atuação *</Label>
          <Select onValueChange={(value) => setValue("setor", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Selecione" />
            </SelectTrigger>
            <SelectContent>
              {SETORES.map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.setor && (
            <p className="text-red-600 text-xs mt-1">{errors.setor.message}</p>
          )}
        </div>
      </div>

      {/* Tempo na área e Nível de formação */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="tempoRh">Tempo na área de RH *</Label>
          <Select onValueChange={(value) => setValue("tempoRh", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Selecione" />
            </SelectTrigger>
            <SelectContent>
              {TEMPO_RH.map((t) => (
                <SelectItem key={t} value={t}>
                  {t}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.tempoRh && (
            <p className="text-red-600 text-xs mt-1">{errors.tempoRh.message}</p>
          )}
        </div>
        <div>
          <Label htmlFor="nivelFormacao">Nível de formação *</Label>
          <Select onValueChange={(value) => setValue("nivelFormacao", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Selecione" />
            </SelectTrigger>
            <SelectContent>
              {FORMACAO.map((f) => (
                <SelectItem key={f} value={f}>
                  {f}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.nivelFormacao && (
            <p className="text-red-600 text-xs mt-1">{errors.nivelFormacao.message}</p>
          )}
        </div>
      </div>

      {/* Área de formação */}
      <div>
        <Label htmlFor="areaFormacao">Área de formação *</Label>
        <Input
          id="areaFormacao"
          placeholder="Ex: Psicologia, Administração..."
          {...register("areaFormacao")}
          className={errors.areaFormacao ? "border-red-400" : ""}
        />
        {errors.areaFormacao && (
          <p className="text-red-600 text-xs mt-1">{errors.areaFormacao.message}</p>
        )}
      </div>

      {/* Botões */}
      <div className="flex gap-3 pt-4">
        <Button type="button" onClick={onVoltar} variant="outline" className="flex-1">
          ← Voltar
        </Button>
        <Button type="submit" className="grandy-btn-primary flex-1">
          Continuar →
        </Button>
      </div>
    </form>
  );
}
