import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Edit2, Save, X } from "lucide-react";
import { toast } from "sonner";

export default function AlunoPerfil() {
  const [editando, setEditando] = useState(false);
  const [foto, setFoto] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    nomeCompleto: "Maria Santos",
    email: "maria.santos@email.com",
    cpf: "123.456.789-00",
    dataNascimento: "1990-05-15",
    telefone: "(11) 98765-4321",
    whatsapp: "(11) 98765-4321",
    empresa: "Tech Solutions",
    cargo: "Analista de RH",
    setor: "RH Generalista",
    tempoRh: "3 a 5 anos",
    nivelFormacao: "Especialização/MBA",
    areaFormacao: "Psicologia",
    objetivo: "Desenvolver competências em gestão de talentos e psicologia organizacional para aplicar na minha empresa.",
  });

  const [formDataEditado, setFormDataEditado] = useState(formData);

  function handleFotoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  }

  function handleInputChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    setFormDataEditado((prev) => ({ ...prev, [name]: value }));
  }

  function handleSalvar() {
    setFormData(formDataEditado);
    setEditando(false);
    toast.success("Perfil atualizado com sucesso!");
  }

  function handleCancelar() {
    setFormDataEditado(formData);
    setEditando(false);
  }

  return (
    <div className="flex-1 overflow-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#1A5DAE] to-[#134A8E] text-white p-8">
        <h1 className="text-4xl font-bold mb-2">Meu Perfil</h1>
        <p className="text-blue-100">Gerencie suas informações pessoais</p>
      </div>

      {/* Conteúdo */}
      <div className="p-8 max-w-4xl mx-auto">
        {/* Foto e Informações Básicas */}
        <div className="grandy-card p-8 mb-8">
          <div className="flex items-start gap-8 mb-8">
            <div className="flex flex-col items-center gap-4">
              <div className="w-32 h-32 rounded-full bg-[#EBF2FB] border-4 border-[#1A5DAE] flex items-center justify-center overflow-hidden flex-shrink-0">
                {foto ? (
                  <img src={foto} alt="Foto" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-5xl">👤</span>
                )}
              </div>
              {editando && (
                <label className="cursor-pointer">
                  <span className="text-sm text-[#1A5DAE] font-semibold hover:underline">
                    Alterar foto
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleFotoChange}
                  />
                </label>
              )}
            </div>

            <div className="flex-1">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    {formData.nomeCompleto}
                  </h2>
                  <p className="text-gray-600">{formData.email}</p>
                </div>
                <Button
                  onClick={() => setEditando(!editando)}
                  className={editando ? "grandy-btn-primary" : ""}
                  variant={editando ? "default" : "outline"}
                >
                  {editando ? (
                    <>
                      <X size={16} className="mr-2" />
                      Cancelar
                    </>
                  ) : (
                    <>
                      <Edit2 size={16} className="mr-2" />
                      Editar
                    </>
                  )}
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-600">CPF</p>
                  <p className="font-semibold text-gray-900">
                    {formData.cpf}
                  </p>
                </div>
                <div>
                  <p className="text-gray-600">Data de nascimento</p>
                  <p className="font-semibold text-gray-900">
                    {new Date(formData.dataNascimento).toLocaleDateString("pt-BR")}
                  </p>
                </div>
                <div>
                  <p className="text-gray-600">Telefone</p>
                  <p className="font-semibold text-gray-900">
                    {formData.telefone}
                  </p>
                </div>
                <div>
                  <p className="text-gray-600">WhatsApp</p>
                  <p className="font-semibold text-gray-900">
                    {formData.whatsapp}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Formulário de Edição */}
        {editando ? (
          <div className="grandy-card p-8 space-y-6">
            <h3 className="text-xl font-bold text-gray-900">
              Editar Informações
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="nomeCompleto">Nome Completo</Label>
                <Input
                  id="nomeCompleto"
                  name="nomeCompleto"
                  value={formDataEditado.nomeCompleto}
                  onChange={handleInputChange}
                />
              </div>
              <div>
                <Label htmlFor="email">E-mail</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formDataEditado.email}
                  onChange={handleInputChange}
                />
              </div>
              <div>
                <Label htmlFor="telefone">Telefone</Label>
                <Input
                  id="telefone"
                  name="telefone"
                  value={formDataEditado.telefone}
                  onChange={handleInputChange}
                />
              </div>
              <div>
                <Label htmlFor="whatsapp">WhatsApp</Label>
                <Input
                  id="whatsapp"
                  name="whatsapp"
                  value={formDataEditado.whatsapp}
                  onChange={handleInputChange}
                />
              </div>
              <div>
                <Label htmlFor="empresa">Empresa</Label>
                <Input
                  id="empresa"
                  name="empresa"
                  value={formDataEditado.empresa}
                  onChange={handleInputChange}
                />
              </div>
              <div>
                <Label htmlFor="cargo">Cargo</Label>
                <Input
                  id="cargo"
                  name="cargo"
                  value={formDataEditado.cargo}
                  onChange={handleInputChange}
                />
              </div>
              <div>
                <Label htmlFor="setor">Setor</Label>
                <Input
                  id="setor"
                  name="setor"
                  value={formDataEditado.setor}
                  onChange={handleInputChange}
                />
              </div>
              <div>
                <Label htmlFor="areaFormacao">Área de Formação</Label>
                <Input
                  id="areaFormacao"
                  name="areaFormacao"
                  value={formDataEditado.areaFormacao}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="objetivo">Objetivo com o Curso</Label>
              <Textarea
                id="objetivo"
                name="objetivo"
                value={formDataEditado.objetivo}
                onChange={handleInputChange}
                rows={4}
              />
            </div>

            <div className="flex gap-3 justify-end pt-4">
              <Button onClick={handleCancelar} variant="outline">
                Cancelar
              </Button>
              <Button onClick={handleSalvar} className="grandy-btn-primary">
                <Save size={16} className="mr-2" />
                Salvar Alterações
              </Button>
            </div>
          </div>
        ) : (
          <>
            {/* Informações Profissionais */}
            <div className="grandy-card p-8 mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6">
                Informações Profissionais
              </h3>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <p className="text-gray-600 text-sm">Empresa</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {formData.empresa}
                  </p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Cargo</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {formData.cargo}
                  </p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Setor de Atuação</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {formData.setor}
                  </p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Tempo na Área de RH</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {formData.tempoRh}
                  </p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Nível de Formação</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {formData.nivelFormacao}
                  </p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Área de Formação</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {formData.areaFormacao}
                  </p>
                </div>
              </div>
            </div>

            {/* Objetivo */}
            <div className="grandy-card p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Objetivo com o Curso
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {formData.objetivo}
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
