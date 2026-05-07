import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { BookOpen, Lock, CheckCircle, Clock } from "lucide-react";

export default function AlunoModulos() {
  // Mock data - será substituído por dados reais
  const modulos = [
    {
      id: 1,
      numero: 1,
      titulo: "Fundamentos de RH",
      descricao: "Aprenda os conceitos básicos de Recursos Humanos",
      aulas: 8,
      progresso: 100,
      status: "concluido",
      nota: 85,
    },
    {
      id: 2,
      numero: 2,
      titulo: "Gestão de Talentos",
      descricao: "Estratégias de desenvolvimento e retenção de talentos",
      aulas: 10,
      progresso: 65,
      status: "em_andamento",
      nota: null,
    },
    {
      id: 3,
      numero: 3,
      titulo: "Psicologia Organizacional",
      descricao: "Comportamento organizacional e cultura empresarial",
      aulas: 7,
      progresso: 0,
      status: "bloqueado",
      nota: null,
    },
    {
      id: 4,
      numero: 4,
      titulo: "Recrutamento e Seleção",
      descricao: "Técnicas modernas de R&S",
      aulas: 9,
      progresso: 0,
      status: "bloqueado",
      nota: null,
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "concluido":
        return {
          icon: CheckCircle,
          label: "Concluído",
          cor: "bg-green-50 text-green-700 border-green-200",
        };
      case "em_andamento":
        return {
          icon: Clock,
          label: "Em andamento",
          cor: "bg-blue-50 text-blue-700 border-blue-200",
        };
      case "bloqueado":
        return {
          icon: Lock,
          label: "Bloqueado",
          cor: "bg-gray-50 text-gray-600 border-gray-200",
        };
      default:
        return {
          icon: BookOpen,
          label: "Disponível",
          cor: "bg-white text-gray-700 border-gray-200",
        };
    }
  };

  return (
    <div className="flex-1 overflow-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#1A5DAE] to-[#134A8E] text-white p-8">
        <h1 className="text-4xl font-bold mb-2">Trilha de Módulos</h1>
        <p className="text-blue-100">Siga a sequência de aprendizagem</p>
      </div>

      {/* Conteúdo */}
      <div className="p-8">
        {/* Legenda */}
        <div className="mb-8 flex flex-wrap gap-6">
          {[
            { icon: CheckCircle, label: "Concluído", cor: "text-green-600" },
            { icon: Clock, label: "Em andamento", cor: "text-blue-600" },
            { icon: Lock, label: "Bloqueado", cor: "text-gray-600" },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="flex items-center gap-2">
                <Icon size={20} className={item.cor} />
                <span className="text-sm text-gray-600">{item.label}</span>
              </div>
            );
          })}
        </div>

        {/* Grid de módulos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modulos.map((modulo) => {
            const badge = getStatusBadge(modulo.status);
            const BadgeIcon = badge.icon;
            const isDisabled = modulo.status === "bloqueado";

            return (
              <div
                key={modulo.id}
                className={`grandy-card overflow-hidden transition-all hover:shadow-lg ${
                  isDisabled ? "opacity-60" : ""
                }`}
              >
                {/* Header do card */}
                <div className="bg-gradient-to-r from-[#EBF2FB] to-white p-6 border-b border-gray-200">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <span className="text-xs font-bold text-[#1A5DAE] uppercase tracking-wider">
                        Módulo {modulo.numero}
                      </span>
                      <h3 className="text-lg font-bold text-gray-900 mt-1">
                        {modulo.titulo}
                      </h3>
                    </div>
                    <div className={`p-2 rounded-lg ${badge.cor} border`}>
                      <BadgeIcon size={18} />
                    </div>
                  </div>
                  <p className="text-sm text-gray-600">{modulo.descricao}</p>
                </div>

                {/* Conteúdo */}
                <div className="p-6 space-y-4">
                  {/* Aulas */}
                  <div className="flex items-center gap-2 text-sm">
                    <BookOpen size={16} className="text-[#1A5DAE]" />
                    <span className="text-gray-700">
                      <strong>{modulo.aulas}</strong> aulas
                    </span>
                  </div>

                  {/* Progresso */}
                  {modulo.status !== "bloqueado" && (
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-xs font-medium text-gray-600">
                          Progresso
                        </span>
                        <span className="text-xs font-bold text-[#1A5DAE]">
                          {modulo.progresso}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-[#1A5DAE] h-2 rounded-full transition-all duration-300"
                          style={{ width: `${modulo.progresso}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Nota (se concluído) */}
                  {modulo.status === "concluido" && modulo.nota && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                      <p className="text-xs text-gray-600">Nota final</p>
                      <p className="text-2xl font-bold text-green-600">
                        {modulo.nota}%
                      </p>
                    </div>
                  )}

                  {/* Bloqueado */}
                  {modulo.status === "bloqueado" && (
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-gray-600">
                        Desbloqueado após aprovação no módulo anterior
                      </p>
                    </div>
                  )}
                </div>

                {/* Footer */}
                <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
                  {modulo.status === "em_andamento" && (
                    <Link to={`/aluno/modulos/${modulo.id}`}>
                      <Button className="grandy-btn-primary w-full">
                        Continuar
                      </Button>
                    </Link>
                  )}
                  {modulo.status === "concluido" && (
                    <Link to={`/aluno/modulos/${modulo.id}`}>
                      <Button variant="outline" className="w-full">
                        Revisar
                      </Button>
                    </Link>
                  )}
                  {modulo.status === "bloqueado" && (
                    <Button disabled className="w-full opacity-50">
                      Bloqueado
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
