import { BarChart3, BookOpen, Award, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function AlunoDashboard() {
  // Mock data - será substituído por dados reais do banco
  const stats = [
    {
      label: "Módulos Completos",
      valor: "3",
      icon: Award,
      cor: "bg-green-50 text-green-600",
    },
    {
      label: "Em Andamento",
      valor: "1",
      icon: BookOpen,
      cor: "bg-blue-50 text-blue-600",
    },
    {
      label: "Progresso Geral",
      valor: "65%",
      icon: TrendingUp,
      cor: "bg-purple-50 text-purple-600",
    },
    {
      label: "Certificados",
      valor: "3",
      icon: Award,
      cor: "bg-yellow-50 text-yellow-600",
    },
  ];

  const moduloEmAndamento = {
    id: 1,
    titulo: "Módulo 1: Fundamentos de RH",
    descricao: "Aprenda os conceitos básicos de Recursos Humanos",
    progresso: 65,
    proximaAula: "Aula 5: Recrutamento e Seleção",
  };

  const proximosModulos = [
    {
      id: 2,
      numero: 2,
      titulo: "Gestão de Talentos",
      descricao: "Estratégias de desenvolvimento e retenção",
      status: "bloqueado",
    },
    {
      id: 3,
      numero: 3,
      titulo: "Psicologia Organizacional",
      descricao: "Comportamento organizacional e cultura",
      status: "bloqueado",
    },
  ];

  return (
    <div className="flex-1 overflow-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#1A5DAE] to-[#134A8E] text-white p-8">
        <h1 className="text-4xl font-bold mb-2">Bem-vindo à Grandy!</h1>
        <p className="text-blue-100">Continue sua jornada de aprendizagem</p>
      </div>

      {/* Conteúdo */}
      <div className="p-8 space-y-8">
        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="grandy-card p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{stat.valor}</p>
                  </div>
                  <div className={`p-3 rounded-lg ${stat.cor}`}>
                    <Icon size={24} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Módulo em Andamento */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Módulo em Andamento</h2>
          <div className="grandy-card p-8 bg-gradient-to-r from-blue-50 to-white border-l-4 border-[#1A5DAE]">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900">{moduloEmAndamento.titulo}</h3>
                <p className="text-gray-600 mt-1">{moduloEmAndamento.descricao}</p>
              </div>
              <span className="inline-block bg-[#EBF2FB] text-[#1A5DAE] text-xs font-bold px-3 py-1 rounded-full">
                Em andamento
              </span>
            </div>

            {/* Barra de progresso */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">Progresso</span>
                <span className="text-sm font-bold text-[#1A5DAE]">{moduloEmAndamento.progresso}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-[#1A5DAE] h-3 rounded-full transition-all duration-300"
                  style={{ width: `${moduloEmAndamento.progresso}%` }}
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-600">
                <span className="font-semibold">Próxima aula:</span> {moduloEmAndamento.proximaAula}
              </p>
              <Link to="/aluno/modulos">
                <Button className="grandy-btn-primary">Continuar</Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Próximos Módulos */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Próximos Módulos</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {proximosModulos.map((modulo) => (
              <div key={modulo.id} className="grandy-card p-6 opacity-60">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <span className="text-xs font-bold text-[#1A5DAE] uppercase">
                      Módulo {modulo.numero}
                    </span>
                    <h3 className="text-lg font-bold text-gray-900 mt-1">{modulo.titulo}</h3>
                  </div>
                  <span className="inline-block bg-gray-100 text-gray-600 text-xs font-bold px-2 py-1 rounded">
                    🔒 Bloqueado
                  </span>
                </div>
                <p className="text-gray-600 text-sm">{modulo.descricao}</p>
                <p className="text-xs text-gray-500 mt-3">
                  Desbloqueado após aprovação no módulo anterior
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
