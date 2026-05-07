import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";

export default function CadastroSucesso() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EBF2FB] to-white flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-lg p-10 max-w-md w-full text-center">
        <div className="text-6xl mb-6 animate-bounce">🎉</div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Cadastro realizado com sucesso!
        </h2>
        <p className="text-gray-600 mb-2">
          Enviamos um e-mail de confirmação para o seu endereço.
        </p>
        <p className="text-sm text-[#1A5DAE] font-semibold mb-8">
          Por favor, verifique sua caixa de entrada.
        </p>
        <p className="text-gray-600 mb-6">
          Após confirmar o e-mail, você já pode acessar a plataforma!
        </p>
        <Button
          onClick={() => navigate("/login")}
          className="grandy-btn-primary w-full"
        >
          Ir para o Login
        </Button>
      </div>
    </div>
  );
}
