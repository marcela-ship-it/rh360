import { useState } from "react";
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

const schema = z.object({
  nomeCompleto: z.string().min(5, "Nome deve ter ao menos 5 caracteres"),
  email: z.string().email("E-mail inválido"),
  cpf: z.string().regex(/^\d{3}\.\d{3}\.\d{3}-\d{2}$/, "CPF inválido"),
  dataNascimento: z.string().min(1, "Informe sua data de nascimento"),
  genero: z.enum(["masculino", "feminino", "outro", "nao_informar"]),
  senha: z
    .string()
    .min(8, "Senha deve ter ao menos 8 caracteres")
    .regex(/[A-Z]/, "Deve conter letra maiúscula")
    .regex(/[0-9]/, "Deve conter um número"),
  confirmarSenha: z.string(),
}).refine((d) => d.senha === d.confirmarSenha, {
  message: "As senhas não coincidem",
  path: ["confirmarSenha"],
});

type FormData = z.infer<typeof schema>;

export default function CadastroPasso1({
  dados,
  onAvancar,
}: {
  dados: any;
  onAvancar: (d: any) => void;
}) {
  const [preview, setPreview] = useState<string | null>(null);
  const [foto, setFoto] = useState<File | null>(null);
  const [senha, setSenha] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: dados,
  });

  function handleFotoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      setFoto(file);
      setPreview(URL.createObjectURL(file));
    }
  }

  function handleCPFChange(e: React.ChangeEvent<HTMLInputElement>) {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 11) value = value.slice(0, 11);
    if (value.length >= 9) {
      value = value.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
    } else if (value.length >= 6) {
      value = value.replace(/(\d{3})(\d{3})(\d{3})/, "$1.$2.$3");
    } else if (value.length >= 3) {
      value = value.replace(/(\d{3})(\d{3})/, "$1.$2");
    }
    setValue("cpf", value);
  }

  const forcaSenha = () => {
    if (!senha) return 0;
    let forca = 0;
    if (/[A-Z]/.test(senha)) forca++;
    if (/[0-9]/.test(senha)) forca++;
    if (/[!@#$%^&*]/.test(senha)) forca++;
    if (senha.length >= 8) forca++;
    return forca;
  };

  const cores = ["", "bg-red-400", "bg-orange-400", "bg-yellow-400", "bg-green-500"];
  const labels = ["", "Fraca", "Média", "Boa", "Forte"];
  const forca = forcaSenha();

  return (
    <form onSubmit={handleSubmit((data) => onAvancar({ ...data, foto }))} className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">👤 Dados Pessoais</h2>

      {/* Foto de perfil */}
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-[#EBF2FB] border-2 border-[#1A5DAE] flex items-center justify-center overflow-hidden flex-shrink-0">
          {preview ? (
            <img src={preview} className="w-full h-full object-cover" alt="Foto" />
          ) : (
            <span className="text-2xl">👤</span>
          )}
        </div>
        <div>
          <label className="cursor-pointer">
            <span className="text-sm text-[#1A5DAE] font-semibold hover:underline">
              {preview ? "Alterar foto" : "Adicionar foto de perfil"}
            </span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFotoChange}
            />
          </label>
          <p className="text-xs text-gray-400 mt-0.5">JPG ou PNG · opcional</p>
        </div>
      </div>

      {/* Nome completo */}
      <div>
        <Label htmlFor="nomeCompleto">Nome completo *</Label>
        <Input
          id="nomeCompleto"
          placeholder="Seu nome completo"
          {...register("nomeCompleto")}
          className={errors.nomeCompleto ? "border-red-400" : ""}
        />
        {errors.nomeCompleto && (
          <p className="text-red-600 text-xs mt-1">{errors.nomeCompleto.message}</p>
        )}
      </div>

      {/* E-mail */}
      <div>
        <Label htmlFor="email">E-mail *</Label>
        <Input
          id="email"
          type="email"
          placeholder="seu@email.com"
          {...register("email")}
          className={errors.email ? "border-red-400" : ""}
        />
        {errors.email && (
          <p className="text-red-600 text-xs mt-1">{errors.email.message}</p>
        )}
      </div>

      {/* CPF */}
      <div>
        <Label htmlFor="cpf">CPF *</Label>
        <Input
          id="cpf"
          placeholder="000.000.000-00"
          {...register("cpf")}
          onChange={handleCPFChange}
          className={errors.cpf ? "border-red-400" : ""}
        />
        {errors.cpf && (
          <p className="text-red-600 text-xs mt-1">{errors.cpf.message}</p>
        )}
      </div>

      {/* Data de nascimento e gênero */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="dataNascimento">Data de nascimento *</Label>
          <Input
            id="dataNascimento"
            type="date"
            {...register("dataNascimento")}
            className={errors.dataNascimento ? "border-red-400" : ""}
          />
          {errors.dataNascimento && (
            <p className="text-red-600 text-xs mt-1">{errors.dataNascimento.message}</p>
          )}
        </div>
        <div>
          <Label htmlFor="genero">Gênero *</Label>
          <Select onValueChange={(value) => setValue("genero", value as any)}>
            <SelectTrigger>
              <SelectValue placeholder="Selecione" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="feminino">Feminino</SelectItem>
              <SelectItem value="masculino">Masculino</SelectItem>
              <SelectItem value="outro">Outro</SelectItem>
              <SelectItem value="nao_informar">Prefiro não informar</SelectItem>
            </SelectContent>
          </Select>
          {errors.genero && (
            <p className="text-red-600 text-xs mt-1">{errors.genero.message}</p>
          )}
        </div>
      </div>

      {/* Senha */}
      <div>
        <Label htmlFor="senha">Senha *</Label>
        <Input
          id="senha"
          type="password"
          placeholder="Mínimo 8 caracteres"
          {...register("senha")}
          onChange={(e) => {
            setSenha(e.target.value);
            register("senha").onChange?.(e);
          }}
          className={errors.senha ? "border-red-400" : ""}
        />
        {errors.senha && (
          <p className="text-red-600 text-xs mt-1">{errors.senha.message}</p>
        )}
        
        {/* Indicador de força */}
        {senha && (
          <div className="mt-3 space-y-1">
            <div className="flex gap-1">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className={`flex-1 h-1.5 rounded-full ${
                    i <= forca ? cores[forca] : "bg-gray-200"
                  }`}
                />
              ))}
            </div>
            <p className="text-xs text-gray-500">
              Força: <span className="font-semibold">{labels[forca]}</span>
            </p>
          </div>
        )}
      </div>

      {/* Confirmar senha */}
      <div>
        <Label htmlFor="confirmarSenha">Confirmar senha *</Label>
        <Input
          id="confirmarSenha"
          type="password"
          placeholder="Repita a senha"
          {...register("confirmarSenha")}
          className={errors.confirmarSenha ? "border-red-400" : ""}
        />
        {errors.confirmarSenha && (
          <p className="text-red-600 text-xs mt-1">{errors.confirmarSenha.message}</p>
        )}
      </div>

      <Button type="submit" className="grandy-btn-primary w-full">
        Continuar →
      </Button>
    </form>
  );
}
