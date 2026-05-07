import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const schema = z.object({
  telefone: z.string().regex(/^\(\d{2}\)\s\d{4,5}-\d{4}$/, "Telefone inválido"),
  whatsapp: z.string().regex(/^\(\d{2}\)\s\d{4,5}-\d{4}$/, "WhatsApp inválido"),
  cep: z.string().regex(/^\d{5}-\d{3}$/, "CEP inválido"),
  estado: z.string().min(2, "Informe o estado"),
  cidade: z.string().min(2, "Informe a cidade"),
  bairro: z.string().min(2, "Informe o bairro"),
  endereco: z.string().min(5, "Informe o endereço"),
  numero: z.string().min(1, "Informe o número"),
  complemento: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export default function CadastroPasso2({
  dados,
  onAvancar,
  onVoltar,
}: {
  dados: any;
  onAvancar: (d: any) => void;
  onVoltar: () => void;
}) {
  const [buscandoCep, setBuscandoCep] = useState(false);

  const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: dados,
  });

  async function buscarCep(cep: string) {
    const cepLimpo = cep.replace(/\D/g, "");
    if (cepLimpo.length !== 8) return;
    
    setBuscandoCep(true);
    try {
      const res = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
      const data = await res.json();
      if (!data.erro) {
        setValue("estado", data.uf);
        setValue("cidade", data.localidade);
        setValue("bairro", data.bairro);
        setValue("endereco", data.logradouro);
      }
    } catch (error) {
      console.error("Erro ao buscar CEP:", error);
    } finally {
      setBuscandoCep(false);
    }
  }

  function handleCEPChange(e: React.ChangeEvent<HTMLInputElement>) {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 8) value = value.slice(0, 8);
    if (value.length === 5) {
      value = value + "-";
    } else if (value.length > 5) {
      value = value.slice(0, 5) + "-" + value.slice(5, 8);
    }
    setValue("cep", value);
    if (value.length === 9) {
      buscarCep(value);
    }
  }

  function handleTelefoneChange(e: React.ChangeEvent<HTMLInputElement>, field: string) {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 11) value = value.slice(0, 11);
    if (value.length >= 10) {
      value = value.replace(/(\d{2})(\d{4,5})(\d{4})/, "($1) $2-$3");
    } else if (value.length >= 6) {
      value = value.replace(/(\d{2})(\d{4})/, "($1) $2");
    } else if (value.length >= 2) {
      value = value.replace(/(\d{2})/, "($1) ");
    }
    setValue(field as any, value);
  }

  return (
    <form onSubmit={handleSubmit(onAvancar)} className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">📍 Contato e Endereço</h2>

      {/* Telefone e WhatsApp */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="telefone">Telefone *</Label>
          <Input
            id="telefone"
            placeholder="(00) 00000-0000"
            {...register("telefone")}
            onChange={(e) => handleTelefoneChange(e, "telefone")}
            className={errors.telefone ? "border-red-400" : ""}
          />
          {errors.telefone && (
            <p className="text-red-600 text-xs mt-1">{errors.telefone.message}</p>
          )}
        </div>
        <div>
          <Label htmlFor="whatsapp">WhatsApp *</Label>
          <Input
            id="whatsapp"
            placeholder="(00) 00000-0000"
            {...register("whatsapp")}
            onChange={(e) => handleTelefoneChange(e, "whatsapp")}
            className={errors.whatsapp ? "border-red-400" : ""}
          />
          {errors.whatsapp && (
            <p className="text-red-600 text-xs mt-1">{errors.whatsapp.message}</p>
          )}
        </div>
      </div>

      {/* CEP */}
      <div>
        <Label htmlFor="cep">CEP *</Label>
        <div className="relative">
          <Input
            id="cep"
            placeholder="00000-000"
            {...register("cep")}
            onChange={handleCEPChange}
            className={errors.cep ? "border-red-400" : ""}
          />
          {buscandoCep && (
            <span className="absolute right-3 top-3 text-xs text-[#1A5DAE] animate-pulse">
              Buscando...
            </span>
          )}
        </div>
        {errors.cep && (
          <p className="text-red-600 text-xs mt-1">{errors.cep.message}</p>
        )}
      </div>

      {/* Estado e Cidade */}
      <div className="grid grid-cols-3 gap-4">
        <div>
          <Label htmlFor="estado">Estado *</Label>
          <Input
            id="estado"
            placeholder="UF"
            {...register("estado")}
            className={errors.estado ? "border-red-400" : ""}
          />
          {errors.estado && (
            <p className="text-red-600 text-xs mt-1">{errors.estado.message}</p>
          )}
        </div>
        <div className="col-span-2">
          <Label htmlFor="cidade">Cidade *</Label>
          <Input
            id="cidade"
            placeholder="Sua cidade"
            {...register("cidade")}
            className={errors.cidade ? "border-red-400" : ""}
          />
          {errors.cidade && (
            <p className="text-red-600 text-xs mt-1">{errors.cidade.message}</p>
          )}
        </div>
      </div>

      {/* Bairro */}
      <div>
        <Label htmlFor="bairro">Bairro *</Label>
        <Input
          id="bairro"
          placeholder="Seu bairro"
          {...register("bairro")}
          className={errors.bairro ? "border-red-400" : ""}
        />
        {errors.bairro && (
          <p className="text-red-600 text-xs mt-1">{errors.bairro.message}</p>
        )}
      </div>

      {/* Endereço e Número */}
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2">
          <Label htmlFor="endereco">Endereço *</Label>
          <Input
            id="endereco"
            placeholder="Rua, avenida, etc"
            {...register("endereco")}
            className={errors.endereco ? "border-red-400" : ""}
          />
          {errors.endereco && (
            <p className="text-red-600 text-xs mt-1">{errors.endereco.message}</p>
          )}
        </div>
        <div>
          <Label htmlFor="numero">Número *</Label>
          <Input
            id="numero"
            placeholder="123"
            {...register("numero")}
            className={errors.numero ? "border-red-400" : ""}
          />
          {errors.numero && (
            <p className="text-red-600 text-xs mt-1">{errors.numero.message}</p>
          )}
        </div>
      </div>

      {/* Complemento */}
      <div>
        <Label htmlFor="complemento">Complemento</Label>
        <Input
          id="complemento"
          placeholder="Apto, sala, bloco..."
          {...register("complemento")}
        />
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
