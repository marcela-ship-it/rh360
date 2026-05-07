import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from "recharts";

export default function AlunoProgresso() {
  // Mock data
  const progressoModulos = [
    { modulo: "Módulo 1", progresso: 100, nota: 85 },
    { modulo: "Módulo 2", progresso: 65, nota: null },
    { modulo: "Módulo 3", progresso: 0, nota: null },
    { modulo: "Módulo 4", progresso: 0, nota: null },
  ];

  const evolucaoTempo = [
    { semana: "Sem 1", horas: 8, modulos: 0 },
    { semana: "Sem 2", horas: 12, modulos: 1 },
    { semana: "Sem 3", horas: 10, modulos: 1 },
    { semana: "Sem 4", horas: 15, modulos: 0 },
  ];

  const tentativasProva = [
    {
      modulo: "Módulo 1",
      tentativa: 1,
      data: "15/04/2026",
      nota: 85,
      status: "Aprovado",
    },
    {
      modulo: "Módulo 1",
      tentativa: 2,
      data: "16/04/2026",
      nota: 92,
      status: "Aprovado",
    },
  ];

  return (
    <div className="flex-1 overflow-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#1A5DAE] to-[#134A8E] text-white p-8">
        <h1 className="text-4xl font-bold mb-2">Meu Progresso</h1>
        <p className="text-blue-100">Acompanhe sua evolução no curso</p>
      </div>

      {/* Conteúdo */}
      <div className="p-8 space-y-8">
        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="grandy-card p-6">
            <p className="text-gray-600 text-sm font-medium">Horas de estudo</p>
            <p className="text-3xl font-bold text-[#1A5DAE] mt-2">45h</p>
            <p className="text-xs text-gray-500 mt-2">Neste mês</p>
          </div>
          <div className="grandy-card p-6">
            <p className="text-gray-600 text-sm font-medium">Módulos completos</p>
            <p className="text-3xl font-bold text-green-600 mt-2">1</p>
            <p className="text-xs text-gray-500 mt-2">De 4 módulos</p>
          </div>
          <div className="grandy-card p-6">
            <p className="text-gray-600 text-sm font-medium">Taxa média</p>
            <p className="text-3xl font-bold text-blue-600 mt-2">88%</p>
            <p className="text-xs text-gray-500 mt-2">Média de notas</p>
          </div>
          <div className="grandy-card p-6">
            <p className="text-gray-600 text-sm font-medium">Certificados</p>
            <p className="text-3xl font-bold text-purple-600 mt-2">1</p>
            <p className="text-xs text-gray-500 mt-2">Emitidos</p>
          </div>
        </div>

        {/* Gráfico de Progresso por Módulo */}
        <div className="grandy-card p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            Progresso por Módulo
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={progressoModulos}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="modulo" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="progresso" fill="#1A5DAE" name="Progresso (%)" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Gráfico de Evolução */}
        <div className="grandy-card p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            Evolução de Estudo
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={evolucaoTempo}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="semana" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="horas"
                stroke="#1A5DAE"
                name="Horas de estudo"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Tabela de Tentativas */}
        <div className="grandy-card p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            Histórico de Provas
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">
                    Módulo
                  </th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">
                    Tentativa
                  </th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">
                    Data
                  </th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">
                    Nota
                  </th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {tentativasProva.map((tentativa, idx) => (
                  <tr
                    key={idx}
                    className="border-b border-gray-100 hover:bg-gray-50"
                  >
                    <td className="py-3 px-4 text-gray-900">
                      {tentativa.modulo}
                    </td>
                    <td className="py-3 px-4 text-gray-600">
                      Tentativa {tentativa.tentativa}
                    </td>
                    <td className="py-3 px-4 text-gray-600">
                      {tentativa.data}
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-bold text-[#1A5DAE]">
                        {tentativa.nota}%
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="inline-block bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full">
                        {tentativa.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Progresso Detalhado */}
        <div className="grandy-card p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            Progresso Detalhado por Módulo
          </h2>
          <div className="space-y-6">
            {progressoModulos.map((m, idx) => (
              <div key={idx}>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-900">{m.modulo}</span>
                  <span className="text-sm font-bold text-[#1A5DAE]">
                    {m.progresso}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-[#1A5DAE] h-3 rounded-full transition-all duration-300"
                    style={{ width: `${m.progresso}%` }}
                  />
                </div>
                {m.nota && (
                  <p className="text-xs text-gray-500 mt-1">
                    Nota na prova: <span className="font-bold">{m.nota}%</span>
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
