import { Users, BookOpen, CheckCircle, TrendingUp } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

export default function AdminDashboard() {
  // Mock data
  const stats = [
    { label: "Total de Alunos", valor: "487", icon: Users, cor: "bg-blue-50 text-blue-600" },
    { label: "Módulos Ativos", valor: "4", icon: BookOpen, cor: "bg-green-50 text-green-600" },
    { label: "Provas Realizadas", valor: "1.245", icon: CheckCircle, cor: "bg-purple-50 text-purple-600" },
    { label: "Taxa de Conclusão", valor: "68%", icon: TrendingUp, cor: "bg-orange-50 text-orange-600" },
  ];

  const progressaoAlunos = [
    { modulo: "Módulo 1", concluidos: 450, em_andamento: 30, bloqueados: 7 },
    { modulo: "Módulo 2", concluidos: 380, em_andamento: 80, bloqueados: 27 },
    { modulo: "Módulo 3", concluidos: 120, em_andamento: 200, bloqueados: 167 },
    { modulo: "Módulo 4", concluidos: 45, em_andamento: 100, bloqueados: 342 },
  ];

  const distribuicaoNotas = [
    { name: "90-100%", value: 234, fill: "#10b981" },
    { name: "80-89%", value: 189, fill: "#3b82f6" },
    { name: "70-79%", value: 156, fill: "#f59e0b" },
    { name: "Abaixo 70%", value: 98, fill: "#ef4444" },
  ];

  const atividadeRecente = [
    { data: "Hoje", cadastros: 12, provas: 45, certificados: 8 },
    { data: "Ontem", cadastros: 8, provas: 38, certificados: 5 },
    { data: "Há 2 dias", cadastros: 15, provas: 52, certificados: 11 },
    { data: "Há 3 dias", cadastros: 10, provas: 41, certificados: 7 },
  ];

  return (
    <div className="flex-1 overflow-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white p-8">
        <h1 className="text-4xl font-bold mb-2">Dashboard Admin</h1>
        <p className="text-gray-300">Visão geral da plataforma Grandy</p>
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

        {/* Gráficos */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Progressão por Módulo */}
          <div className="grandy-card p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              Progressão por Módulo
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={progressaoAlunos}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="modulo" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="concluidos" fill="#10b981" name="Concluídos" />
                <Bar dataKey="em_andamento" fill="#3b82f6" name="Em andamento" />
                <Bar dataKey="bloqueados" fill="#ef4444" name="Bloqueados" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Distribuição de Notas */}
          <div className="grandy-card p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              Distribuição de Notas
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={distribuicaoNotas}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {distribuicaoNotas.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Atividade Recente */}
        <div className="grandy-card p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            Atividade Recente
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={atividadeRecente}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="data" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="cadastros" fill="#3b82f6" name="Cadastros" />
              <Bar dataKey="provas" fill="#8b5cf6" name="Provas realizadas" />
              <Bar dataKey="certificados" fill="#10b981" name="Certificados" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
