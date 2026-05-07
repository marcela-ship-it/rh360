import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Edit2, Trash2, Search, Eye } from "lucide-react";

export default function AdminQuestoes() {
  const [busca, setBusca] = useState("");
  const [filtroModulo, setFiltroModulo] = useState("todos");

  // Mock data
  const questoes = [
    {
      id: 1,
      enunciado: "Qual é o objetivo principal do mapeamento de competências?",
      modulo: "Módulo 2",
      tipo: "multipla_escolha",
      opcoes: 4,
      dificuldade: "Médio",
      usada: 245,
    },
    {
      id: 2,
      enunciado: "O que é um Plano de Desenvolvimento Individual (PDI)?",
      modulo: "Módulo 2",
      tipo: "multipla_escolha",
      opcoes: 4,
      dificuldade: "Fácil",
      usada: 189,
    },
    {
      id: 3,
      enunciado: "Qual estratégia é mais eficaz para reter talentos?",
      modulo: "Módulo 2",
      tipo: "multipla_escolha",
      opcoes: 4,
      dificuldade: "Médio",
      usada: 156,
    },
    {
      id: 4,
      enunciado: "O que significa engajamento no contexto organizacional?",
      modulo: "Módulo 2",
      tipo: "multipla_escolha",
      opcoes: 4,
      dificuldade: "Fácil",
      usada: 98,
    },
  ];

  const questoesFiltradas = questoes.filter((q) => {
    const matchBusca = q.enunciado.toLowerCase().includes(busca.toLowerCase());
    const matchModulo = filtroModulo === "todos" || q.modulo === filtroModulo;
    return matchBusca && matchModulo;
  });

  return (
    <div className="flex-1 overflow-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white p-8">
        <h1 className="text-4xl font-bold mb-2">Banco de Questões</h1>
        <p className="text-gray-300">Gerenciar questões das provas</p>
      </div>

      {/* Conteúdo */}
      <div className="p-8">
        {/* Filtros */}
        <div className="grandy-card p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-end">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Buscar questão
              </label>
              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-3 top-3 text-gray-400"
                />
                <Input
                  placeholder="Enunciado da questão..."
                  value={busca}
                  onChange={(e) => setBusca(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Módulo
              </label>
              <select
                value={filtroModulo}
                onChange={(e) => setFiltroModulo(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1A5DAE]"
              >
                <option value="todos">Todos</option>
                <option value="Módulo 1">Módulo 1</option>
                <option value="Módulo 2">Módulo 2</option>
                <option value="Módulo 3">Módulo 3</option>
                <option value="Módulo 4">Módulo 4</option>
              </select>
            </div>
            <Button className="grandy-btn-primary">
              <Plus size={16} className="mr-2" />
              Nova Questão
            </Button>
          </div>
        </div>

        {/* Tabela */}
        <div className="grandy-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b-2 border-gray-200">
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">
                    Enunciado
                  </th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">
                    Módulo
                  </th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">
                    Tipo
                  </th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">
                    Dificuldade
                  </th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">
                    Vezes Usada
                  </th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody>
                {questoesFiltradas.map((questao) => (
                  <tr
                    key={questao.id}
                    className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                  >
                    <td className="py-4 px-6">
                      <p className="text-gray-900 font-medium line-clamp-2">
                        {questao.enunciado}
                      </p>
                    </td>
                    <td className="py-4 px-6 text-gray-600 text-sm">
                      {questao.modulo}
                    </td>
                    <td className="py-4 px-6">
                      <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-semibold">
                        Múltipla Escolha
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <span
                        className={`text-xs font-semibold px-3 py-1 rounded-full ${
                          questao.dificuldade === "Fácil"
                            ? "bg-green-100 text-green-700"
                            : questao.dificuldade === "Médio"
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-red-100 text-red-700"
                        }`}
                      >
                        {questao.dificuldade}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-gray-600 text-sm font-medium">
                      {questao.usada}x
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="text-blue-600 border-blue-200 hover:bg-blue-50"
                        >
                          <Eye size={16} />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="text-gray-600 border-gray-200 hover:bg-gray-50"
                        >
                          <Edit2 size={16} />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="text-red-600 border-red-200 hover:bg-red-50"
                        >
                          <Trash2 size={16} />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Paginação */}
        <div className="mt-6 flex items-center justify-between">
          <p className="text-sm text-gray-600">
            Mostrando {questoesFiltradas.length} de {questoes.length} questões
          </p>
          <div className="flex gap-2">
            <Button variant="outline" disabled>
              ← Anterior
            </Button>
            <Button variant="outline">Próxima →</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
