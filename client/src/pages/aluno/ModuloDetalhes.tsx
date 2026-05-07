import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Download, ChevronDown, FileText, Play } from "lucide-react";

export default function AlunoModuloDetalhes() {
  const [aulaAtiva, setAulaAtiva] = useState(1);

  // Mock data
  const modulo = {
    id: 2,
    numero: 2,
    titulo: "Gestão de Talentos",
    descricao: "Estratégias de desenvolvimento e retenção de talentos",
  };

  const aulas = [
    {
      id: 1,
      numero: 1,
      titulo: "Introdução à Gestão de Talentos",
      duracao: "12:34",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      concluida: true,
    },
    {
      id: 2,
      numero: 2,
      titulo: "Mapeamento de Competências",
      duracao: "18:45",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      concluida: true,
    },
    {
      id: 3,
      numero: 3,
      titulo: "Planos de Desenvolvimento Individual",
      duracao: "15:20",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      concluida: false,
    },
    {
      id: 4,
      numero: 4,
      titulo: "Retenção e Engajamento",
      duracao: "14:10",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      concluida: false,
    },
  ];

  const materiais = [
    {
      id: 1,
      nome: "Slides - Introdução à Gestão de Talentos",
      tipo: "PDF",
      tamanho: "2.4 MB",
    },
    {
      id: 2,
      nome: "Exercício - Mapeamento de Competências",
      tipo: "XLSX",
      tamanho: "1.2 MB",
    },
    {
      id: 3,
      nome: "Template - PDI",
      tipo: "DOCX",
      tamanho: "0.8 MB",
    },
  ];

  const aulaAtualizada = aulas.find((a) => a.id === aulaAtiva);

  return (
    <div className="flex-1 overflow-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#1A5DAE] to-[#134A8E] text-white p-8">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-sm font-bold uppercase tracking-wider opacity-80">
            Módulo {modulo.numero}
          </span>
        </div>
        <h1 className="text-4xl font-bold">{modulo.titulo}</h1>
      </div>

      {/* Conteúdo */}
      <div className="p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Player + Playlist */}
        <div className="lg:col-span-2 space-y-6">
          {/* Player */}
          <div className="grandy-card overflow-hidden">
            <div className="aspect-video bg-black flex items-center justify-center">
              <iframe
                width="100%"
                height="100%"
                src={aulaAtualizada?.videoUrl}
                title={aulaAtualizada?.titulo}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="p-6 bg-white">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Aula {aulaAtualizada?.numero}: {aulaAtualizada?.titulo}
              </h2>
              <p className="text-gray-600">
                Duração: {aulaAtualizada?.duracao}
              </p>
            </div>
          </div>

          {/* Materiais */}
          <div className="grandy-card p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <FileText size={20} className="text-[#1A5DAE]" />
              Materiais da Aula
            </h3>
            <div className="space-y-3">
              {materiais.map((material) => (
                <div
                  key={material.id}
                  className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{material.nome}</p>
                    <p className="text-xs text-gray-500">
                      {material.tipo} • {material.tamanho}
                    </p>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    className="ml-3 flex-shrink-0"
                  >
                    <Download size={16} className="mr-1" />
                    Download
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar - Playlist */}
        <div className="space-y-6">
          {/* Progresso do módulo */}
          <div className="grandy-card p-6">
            <h3 className="font-bold text-gray-900 mb-3">Progresso do Módulo</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Aulas concluídas</span>
                <span className="font-bold text-[#1A5DAE]">2 de 4</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-[#1A5DAE] h-3 rounded-full"
                  style={{ width: "50%" }}
                />
              </div>
            </div>
          </div>

          {/* Playlist */}
          <div className="grandy-card overflow-hidden">
            <div className="p-4 bg-gradient-to-r from-[#EBF2FB] to-white border-b border-gray-200">
              <h3 className="font-bold text-gray-900">Aulas do Módulo</h3>
            </div>
            <div className="space-y-0 max-h-96 overflow-y-auto">
              {aulas.map((aula) => (
                <button
                  key={aula.id}
                  onClick={() => setAulaAtiva(aula.id)}
                  className={`w-full text-left px-4 py-3 border-b border-gray-100 transition-colors
                    ${
                      aulaAtiva === aula.id
                        ? "bg-[#EBF2FB] border-l-4 border-l-[#1A5DAE]"
                        : "hover:bg-gray-50"
                    }
                  `}
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 mt-0.5">
                      {aula.concluida ? (
                        <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center text-white text-xs">
                          ✓
                        </div>
                      ) : (
                        <div className="w-6 h-6 rounded-full border-2 border-gray-300 flex items-center justify-center">
                          <Play size={12} className="text-gray-400" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p
                        className={`text-sm font-medium truncate ${
                          aulaAtiva === aula.id
                            ? "text-[#1A5DAE]"
                            : "text-gray-900"
                        }`}
                      >
                        Aula {aula.numero}
                      </p>
                      <p className="text-xs text-gray-500 truncate">
                        {aula.duracao}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Botões de ação */}
          <div className="space-y-3">
            <Button className="grandy-btn-primary w-full">
              Marcar como concluída
            </Button>
            <Button variant="outline" className="w-full">
              Ir para prova
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
