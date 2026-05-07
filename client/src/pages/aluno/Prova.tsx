import { useState } from "react";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { AlertCircle, CheckCircle, Clock } from "lucide-react";
import { toast } from "sonner";

export default function AlunoProva() {
  const [questaoAtual, setQuestaoAtual] = useState(0);
  const [respostas, setRespostas] = useState<Record<number, string>>({});
  const [proveEnviada, setProveEnviada] = useState(false);
  const [resultado, setResultado] = useState<any>(null);

  // Mock data
  const modulo = {
    id: 2,
    numero: 2,
    titulo: "Gestão de Talentos",
  };

  const questoes = [
    {
      id: 1,
      enunciado: "Qual é o objetivo principal do mapeamento de competências?",
      opcoes: [
        {
          letra: "a",
          texto: "Identificar as habilidades e conhecimentos dos colaboradores",
        },
        { letra: "b", texto: "Reduzir custos de folha de pagamento" },
        { letra: "c", texto: "Aumentar a produtividade sem investimento" },
        { letra: "d", texto: "Facilitar demissões em massa" },
      ],
      correta: "a",
      explicacao:
        "O mapeamento de competências visa identificar as habilidades, conhecimentos e atitudes dos colaboradores para alinhar com as necessidades organizacionais.",
    },
    {
      id: 2,
      enunciado: "O que é um Plano de Desenvolvimento Individual (PDI)?",
      opcoes: [
        {
          letra: "a",
          texto: "Um documento que lista os salários dos funcionários",
        },
        {
          letra: "b",
          texto: "Um plano personalizado de desenvolvimento profissional do colaborador",
        },
        { letra: "c", texto: "Um relatório de desempenho mensal" },
        { letra: "d", texto: "Um contrato de trabalho" },
      ],
      correta: "b",
      explicacao:
        "O PDI é um plano personalizado que define objetivos de desenvolvimento, competências a desenvolver e ações para o crescimento profissional do colaborador.",
    },
    {
      id: 3,
      enunciado: "Qual estratégia é mais eficaz para reter talentos?",
      opcoes: [
        { letra: "a", texto: "Oferecer apenas salários altos" },
        {
          letra: "b",
          texto: "Criar um ambiente de trabalho positivo com oportunidades de crescimento",
        },
        { letra: "c", texto: "Implementar controles rígidos" },
        { letra: "d", texto: "Reduzir benefícios" },
      ],
      correta: "b",
      explicacao:
        "A retenção de talentos é mais eficaz quando há um ambiente positivo, oportunidades de desenvolvimento, reconhecimento e alinhamento com valores organizacionais.",
    },
    {
      id: 4,
      enunciado: "O que significa engajamento no contexto organizacional?",
      opcoes: [
        { letra: "a", texto: "Estar casado com alguém da empresa" },
        {
          letra: "b",
          texto: "Estar emocionalmente conectado e comprometido com os objetivos da organização",
        },
        { letra: "c", texto: "Trabalhar horas extras" },
        { letra: "d", texto: "Ter um bom relacionamento com o chefe" },
      ],
      correta: "b",
      explicacao:
        "Engajamento é o envolvimento emocional e intelectual do colaborador com a organização, seus objetivos e valores.",
    },
    {
      id: 5,
      enunciado: "Qual é o papel da liderança na gestão de talentos?",
      opcoes: [
        {
          letra: "a",
          texto: "Apenas tomar decisões sobre contratações e demissões",
        },
        {
          letra: "b",
          texto: "Orientar, desenvolver, motivar e criar um ambiente propício para o crescimento dos talentos",
        },
        { letra: "c", texto: "Controlar e punir colaboradores" },
        { letra: "d", texto: "Reduzir custos operacionais" },
      ],
      correta: "b",
      explicacao:
        "A liderança é fundamental para orientar, desenvolver, motivar e criar um ambiente de confiança que favoreça o crescimento e retenção de talentos.",
    },
  ];

  const questaoData = questoes[questaoAtual];
  const respostaSelecionada = respostas[questaoAtual];

  function handleProximaQuestao() {
    if (!respostaSelecionada) {
      toast.error("Selecione uma resposta antes de continuar");
      return;
    }
    if (questaoAtual < questoes.length - 1) {
      setQuestaoAtual(questaoAtual + 1);
    }
  }

  function handleQuestaoAnterior() {
    if (questaoAtual > 0) {
      setQuestaoAtual(questaoAtual - 1);
    }
  }

  function handleEnviarProva() {
    if (Object.keys(respostas).length < questoes.length) {
      toast.error("Responda todas as questões antes de enviar");
      return;
    }

    // Calcular nota
    let acertos = 0;
    questoes.forEach((q) => {
      if (respostas[questoes.indexOf(q)] === q.correta) {
        acertos++;
      }
    });

    const nota = Math.round((acertos / questoes.length) * 100);
    const aprovado = nota >= 70;

    setResultado({
      nota,
      acertos,
      total: questoes.length,
      aprovado,
    });
    setProveEnviada(true);
  }

  if (proveEnviada && resultado) {
    return (
      <div className="flex-1 overflow-auto flex items-center justify-center bg-gray-50">
        <div className="grandy-card p-12 max-w-md w-full text-center">
          <div className="mb-6">
            {resultado.aprovado ? (
              <>
                <CheckCircle size={64} className="mx-auto text-green-500 mb-4" />
                <h1 className="text-3xl font-bold text-gray-900">
                  Parabéns!
                </h1>
                <p className="text-gray-600 mt-2">Você foi aprovado!</p>
              </>
            ) : (
              <>
                <AlertCircle size={64} className="mx-auto text-red-500 mb-4" />
                <h1 className="text-3xl font-bold text-gray-900">
                  Não aprovado
                </h1>
                <p className="text-gray-600 mt-2">
                  Nota mínima: 70% • Sua nota: {resultado.nota}%
                </p>
              </>
            )}
          </div>

          <div className="bg-gradient-to-r from-[#EBF2FB] to-white p-6 rounded-lg mb-6">
            <p className="text-5xl font-bold text-[#1A5DAE]">{resultado.nota}%</p>
            <p className="text-gray-600 mt-2">
              {resultado.acertos} de {resultado.total} acertos
            </p>
          </div>

          {resultado.aprovado && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
              <p className="text-sm text-green-700">
                ✓ Seu certificado foi emitido automaticamente!
              </p>
            </div>
          )}

          <div className="space-y-3">
            <Button className="grandy-btn-primary w-full">
              Ver Resultado Detalhado
            </Button>
            <Button variant="outline" className="w-full">
              Voltar aos Módulos
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#1A5DAE] to-[#134A8E] text-white p-8">
        <h1 className="text-4xl font-bold mb-2">Prova - {modulo.titulo}</h1>
        <p className="text-blue-100">Nota mínima para aprovação: 70%</p>
      </div>

      {/* Conteúdo */}
      <div className="p-8 max-w-4xl mx-auto">
        {/* Progresso */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700">
              Questão {questaoAtual + 1} de {questoes.length}
            </span>
            <span className="text-sm font-medium text-gray-700">
              {Object.keys(respostas).length} respondidas
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-[#1A5DAE] h-2 rounded-full transition-all duration-300"
              style={{
                width: `${((questaoAtual + 1) / questoes.length) * 100}%`,
              }}
            />
          </div>
        </div>

        {/* Questão */}
        <div className="grandy-card p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            {questaoData.enunciado}
          </h2>

          <RadioGroup
            value={respostaSelecionada || ""}
            onValueChange={(value) => {
              setRespostas((prev) => ({ ...prev, [questaoAtual]: value }));
            }}
          >
            <div className="space-y-4">
              {questaoData.opcoes.map((opcao) => (
                <div key={opcao.letra} className="flex items-center space-x-3">
                  <RadioGroupItem
                    value={opcao.letra}
                    id={`opcao-${opcao.letra}`}
                  />
                  <Label
                    htmlFor={`opcao-${opcao.letra}`}
                    className="flex-1 cursor-pointer p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <span className="font-semibold text-[#1A5DAE] mr-3">
                      {opcao.letra.toUpperCase()})
                    </span>
                    {opcao.texto}
                  </Label>
                </div>
              ))}
            </div>
          </RadioGroup>
        </div>

        {/* Navegação */}
        <div className="flex justify-between items-center">
          <Button
            onClick={handleQuestaoAnterior}
            disabled={questaoAtual === 0}
            variant="outline"
          >
            ← Anterior
          </Button>

          <div className="flex gap-2">
            {questoes.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setQuestaoAtual(idx)}
                className={`w-10 h-10 rounded-lg font-semibold transition-all ${
                  idx === questaoAtual
                    ? "bg-[#1A5DAE] text-white"
                    : respostas[idx]
                      ? "bg-green-100 text-green-700 border border-green-300"
                      : "bg-gray-100 text-gray-600 border border-gray-300"
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>

          {questaoAtual < questoes.length - 1 ? (
            <Button onClick={handleProximaQuestao} className="grandy-btn-primary">
              Próxima →
            </Button>
          ) : (
            <Button onClick={handleEnviarProva} className="grandy-btn-primary">
              Enviar Prova
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
