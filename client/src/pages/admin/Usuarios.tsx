import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Edit2, Trash2, Eye, Plus } from "lucide-react";

export default function AdminUsuarios() {
  const [busca, setBusca] = useState("");
  const [filtroStatus, setFiltroStatus] = useState("todos");

  // Mock data
  const usuarios = [
    {
      id: 1,
      nome: "Maria Santos",
      email: "maria.santos@email.com",
      empresa: "Tech Solutions",
      cargo: "Analista de RH",
      status: "ativo",
      dataRegistro: "15/04/2026",
      progresso: 65,
    },
    {
      id: 2,
      nome: "Carlos Oliveira",
      email: "carlos.oliveira@email.com",
      empresa: "Inovação Ltda",
      cargo: "Gerente de RH",
      status: "ativo",
      dataRegistro: "14/04/2026",
      progresso: 100,
    },
    {
      id: 3,
      nome: "Ana Silva",
      email: "ana.silva@email.com",
      empresa: "Consultoria XYZ",
      cargo: "Especialista em T&D",
      status: "inativo",
      dataRegistro: "10/04/2026",
      progresso: 30,
    },
    {
      id: 4,
      nome: "João Pereira",
      email: "joao.pereira@email.com",
      empresa: "RH Consultoria",
      cargo: "Analista de Recrutamento",
      status: "ativo",
      dataRegistro: "12/04/2026",
      progresso: 45,
    },
    {
      id: 5,
      nome: "Fernanda Costa",
      email: "fernanda.costa@email.com",
      empresa: "Recursos Humanos Plus",
      cargo: "Diretora de RH",
      status: "ativo",
      dataRegistro: "08/04/2026",
      progresso: 80,
    },
  ];

  const usuariosFiltrados = usuarios.filter((u) => {
    const matchBusca =
      u.nome.toLowerCase().includes(busca.toLowerCase()) ||
      u.email.toLowerCase().includes(busca.toLowerCase());
    const matchStatus = filtroStatus === "todos" || u.status === filtroStatus;
    return matchBusca && matchStatus;
  });

  return (
    <div className="flex-1 overflow-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white p-8">
        <h1 className="text-4xl font-bold mb-2">Gestão de Usuários</h1>
        <p className="text-gray-300">Gerenciar alunos e administradores</p>
      </div>

      {/* Conteúdo */}
      <div className="p-8">
        {/* Filtros */}
        <div className="grandy-card p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-end">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Buscar usuário
              </label>
              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-3 top-3 text-gray-400"
                />
                <Input
                  placeholder="Nome ou e-mail..."
                  value={busca}
                  onChange={(e) => setBusca(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <select
                value={filtroStatus}
                onChange={(e) => setFiltroStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1A5DAE]"
              >
                <option value="todos">Todos</option>
                <option value="ativo">Ativos</option>
                <option value="inativo">Inativos</option>
              </select>
            </div>
            <Button className="grandy-btn-primary">
              <Plus size={16} className="mr-2" />
              Novo Usuário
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
                    Nome
                  </th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">
                    E-mail
                  </th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">
                    Empresa
                  </th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">
                    Progresso
                  </th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">
                    Status
                  </th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody>
                {usuariosFiltrados.map((usuario) => (
                  <tr
                    key={usuario.id}
                    className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                  >
                    <td className="py-4 px-6">
                      <div>
                        <p className="font-medium text-gray-900">
                          {usuario.nome}
                        </p>
                        <p className="text-xs text-gray-500">
                          {usuario.cargo}
                        </p>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-gray-600 text-sm">
                      {usuario.email}
                    </td>
                    <td className="py-4 px-6 text-gray-600 text-sm">
                      {usuario.empresa}
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-[#1A5DAE] h-2 rounded-full"
                            style={{ width: `${usuario.progresso}%` }}
                          />
                        </div>
                        <span className="text-xs font-semibold text-gray-600">
                          {usuario.progresso}%
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span
                        className={`inline-block text-xs font-bold px-3 py-1 rounded-full ${
                          usuario.status === "ativo"
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {usuario.status === "ativo" ? "Ativo" : "Inativo"}
                      </span>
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
            Mostrando {usuariosFiltrados.length} de {usuarios.length} usuários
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
