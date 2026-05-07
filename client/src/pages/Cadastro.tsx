import { useState } from "react";
import { useLocation } from "wouter";
import { toast } from "sonner";
import CadastroStepper from "@/components/cadastro/CadastroStepper";
import CadastroPasso1 from "@/components/cadastro/CadastroPasso1";
import CadastroPasso2 from "@/components/cadastro/CadastroPasso2";
import CadastroPasso3 from "@/components/cadastro/CadastroPasso3";
import CadastroPasso4 from "@/components/cadastro/CadastroPasso4";
import CadastroSucesso from "@/components/cadastro/CadastroSucesso";
import { trpc } from "@/lib/trpc";

const PASSOS = [
  { numero: 1, label: "Dados pessoais", icone: "👤" },
  { numero: 2, label: "Contato e endereço", icone: "📍" },
  { numero: 3, label: "Perfil profissional", icone: "💼" },
  { numero: 4, label: "Finalização", icone: "✅" },
];

export default function CadastroPage() {
  const [, navigate] = useLocation();
  const [passo, setPasso] = useState(1);
  const [dados, setDados] = useState<any>({});
  const [carregando, setCarregando] = useState(false);
  const [sucesso, setSucesso] = useState(false);

  const cadastroMutation = trpc.auth.cadastro.useMutation({
    onSuccess: () => {
      setSucesso(true);
      setTimeout(() => navigate("/login"), 3000);
    },
    onError: (error: any) => {
      toast.error(error.message || "Erro ao criar conta");
      setCarregando(false);
    },
  });

  function avancar(dadosPasso: any) {
    setDados((prev: any) => ({ ...prev, ...dadosPasso }));
    setPasso((prev) => prev + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function voltar() {
    setPasso((prev: number) => prev - 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function finalizar(dadosPasso4: any) {
    const dadosCompletos = { ...dados, ...dadosPasso4 };
    setCarregando(true);
    
    try {
      await cadastroMutation.mutateAsync(dadosCompletos);
    } catch (error) {
      console.error("Erro no cadastro:", error);
    }
  }

  if (sucesso) {
    return <CadastroSucesso />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EBF2FB] to-white py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <img src="/logo-grandy.jpg" alt="Grandy" className="h-8 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-gray-900">Criar Conta</h1>
          <p className="text-gray-600 mt-2">Preencha seus dados para começar a aprender</p>
        </div>

        {/* Stepper */}
        <div className="mb-12">
          <CadastroStepper passos={PASSOS} passoAtual={passo} />
        </div>

        {/* Conteúdo dos Passos */}
        <div className="grandy-card p-8 shadow-lg">
          {passo === 1 && <CadastroPasso1 dados={dados} onAvancar={avancar} />}
          {passo === 2 && (
            <CadastroPasso2 dados={dados} onAvancar={avancar} onVoltar={voltar} />
          )}
          {passo === 3 && (
            <CadastroPasso3 dados={dados} onAvancar={avancar} onVoltar={voltar} />
          )}
          {passo === 4 && (
            <CadastroPasso4
              dados={dados}
              onFinalizar={finalizar}
              onVoltar={voltar}
              carregando={carregando}
            />
          )}
        </div>

        {/* Link para login */}
        <div className="text-center mt-8">
          <p className="text-gray-600">
            Já tem uma conta?{" "}
            <a href="/login" className="text-[#1A5DAE] font-semibold hover:underline">
              Faça login aqui
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
