import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Edit2, Trash2, GripVertical, ChevronDown } from "lucide-react";

export default function AdminModulos() {
  const [modulos, setModulos] = useState([
    {
      id: 1,
      numero: 1,
      titulo: "Fundamentos de RH",
      descricao: "Aprenda os conceitos básicos",
      aulas: 8,
      ativo: true,
      aulas_list: [
        { id: 1, titulo: "Introdução", duracao: "12:34" },
        { id: 2, titulo: "Conceitos", duracao: "18:45" },
      ],
    },
    {
      id: 2,
      numero: 2,
      titulo: "Gestão de Talentos",
      descricao: "Estratégias de desenvolvimento",
      aulas: 10,
      ativo: true,
      aulas_list: [],
    },
  ]);

  const [expandido, setExpandido] = useState<number | null>(null);
  const [editando, setEditando] = useState<number | null>(null);

  return (
    <div className="flex-1 overflow-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white p-8">
        <h1 className="text-4xl font-bold mb-2">Gestão de Módulos</h1>
        <p className="text-gray-300">Criar, editar e organizar módulos do curso</p>
      </div>

      {/* Conteúdo */}
      <div className="p-8">
        {/* Botão novo módulo */}
        <div className="mb-8">
          <Button className="grandy-btn-primary">
            <Plus size={16} className="mr-2" />
            Novo Módulo
          </Button>
        </div>

        {/* Lista de módulos */}
        <div className="space-y-4">
          {modulos.map((modulo) => (
            <div key={modulo.id} className="grandy-card overflow-hidden">
              {/* Header do módulo */}
              <div
                className="p-6 bg-gradient-to-r from-[#EBF2FB] to-white border-b border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors flex items-center gap-4"
                onClick={() =>
                  setExpandido(expandido === modulo.id ? null : modulo.id)
                }
              >
                <GripVertical size={20} className="text-gray-400 flex-shrink-0" />
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900">
                    Módulo {modulo.numero}: {modulo.titulo}
                  </h3>
                  <p className="text-sm text-gray-600">{modulo.descricao}</p>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-semibold">
                    {modulo.aulas} aulas
                  </span>
                  <span
                    className={`text-xs px-3 py-1 rounded-full font-semibold ${
                      modulo.ativo
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {modulo.ativo ? "Ativo" : "Inativo"}
                  </span>
                  <ChevronDown
                    size={20}
                    className={`text-gray-400 transition-transform ${
                      expandido === modulo.id ? "rotate-180" : ""
                    }`}
                  />
                </div>
              </div>

              {/* Conteúdo expandido */}
              {expandido === modulo.id && (
                <div className="p-6 space-y-6">
                  {/* Aulas */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-bold text-gray-900">Aulas</h4>
                      <Button size="sm" variant="outline">
                        <Plus size={14} className="mr-1" />
                        Adicionar aula
                      </Button>
                    </div>
                    <div className="space-y-2">
                      {modulo.aulas_list.length > 0 ? (
                        modulo.aulas_list.map((aula) => (
                          <div
                            key={aula.id}
                            className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200"
                          >
                            <GripVertical size={16} className="text-gray-400" />
                            <div className="flex-1">
                              <p className="font-medium text-gray-900">
                                {aula.titulo}
                              </p>
                              <p className="text-xs text-gray-500">
                                {aula.duracao}
                              </p>
                            </div>
                            <Button
                              size="sm"
                              variant="outline"
                              className="text-gray-600"
                            >
                              <Edit2 size={14} />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="text-red-600"
                            >
                              <Trash2 size={14} />
                            </Button>
                          </div>
                        ))
                      ) : (
                        <p className="text-sm text-gray-500 text-center py-4">
                          Nenhuma aula adicionada ainda
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Ações */}
                  <div className="flex gap-3 justify-end pt-4 border-t border-gray-200">
                    <Button variant="outline">Cancelar</Button>
                    <Button className="grandy-btn-primary">
                      <Edit2 size={16} className="mr-2" />
                      Editar Módulo
                    </Button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
