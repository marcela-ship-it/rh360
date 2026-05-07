import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Pin } from "lucide-react";

export default function AlunoChat() {
  const [mensagens, setMensagens] = useState<any[]>([
    {
      id: 1,
      autor: "Prof. João Silva",
      avatar: "JS",
      tipo: "professor",
      texto: "Olá turma! Bem-vindos ao módulo de Gestão de Talentos. Vamos começar discutindo os conceitos fundamentais.",
      timestamp: "09:30",
      fixada: true,
    },
    {
      id: 2,
      autor: "Maria Santos",
      avatar: "MS",
      tipo: "aluno",
      texto: "Ótimo! Estou animada para aprender mais sobre desenvolvimento de pessoas.",
      timestamp: "09:35",
      fixada: false,
    },
    {
      id: 3,
      autor: "Prof. João Silva",
      avatar: "JS",
      tipo: "professor",
      texto: "Excelente, Maria! Alguém mais tem dúvidas iniciais?",
      timestamp: "09:40",
      fixada: false,
    },
    {
      id: 4,
      autor: "Carlos Oliveira",
      avatar: "CO",
      tipo: "aluno",
      texto: "Qual é a diferença entre retenção e engajamento?",
      timestamp: "09:45",
      fixada: false,
    },
    {
      id: 5,
      autor: "Prof. João Silva",
      avatar: "JS",
      tipo: "professor",
      texto: "Ótima pergunta, Carlos! Retenção é manter o colaborador na empresa, enquanto engajamento é o envolvimento emocional dele com a organização. Você pode ter alguém retido mas não engajado.",
      timestamp: "09:50",
      fixada: false,
    },
  ]);

  const [novaMensagem, setNovaMensagem] = useState("");
  const [enviando, setEnviando] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [mensagens]);

  function handleEnviarMensagem() {
    if (!novaMensagem.trim()) return;

    const novaMsg = {
      id: mensagens.length + 1,
      autor: "Você",
      avatar: "V",
      tipo: "aluno",
      texto: novaMensagem,
      timestamp: new Date().toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      fixada: false,
    };

    setEnviando(true);
    setTimeout(() => {
      setMensagens([...mensagens, novaMsg]);
      setNovaMensagem("");
      setEnviando(false);
    }, 500);
  }

  const mensagensFixadas = mensagens.filter((m) => m.fixada);
  const mensagensNormais = mensagens.filter((m) => !m.fixada);

  return (
    <div className="flex-1 overflow-auto flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#1A5DAE] to-[#134A8E] text-white p-8 flex-shrink-0">
        <h1 className="text-4xl font-bold mb-2">Chat da Turma</h1>
        <p className="text-blue-100">Módulo 2: Gestão de Talentos</p>
      </div>

      {/* Conteúdo */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mensagens */}
        <div className="flex-1 overflow-y-auto p-8 space-y-4">
          {/* Mensagens fixadas */}
          {mensagensFixadas.length > 0 && (
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <Pin size={16} className="text-[#1A5DAE]" />
                <span className="text-xs font-bold text-[#1A5DAE] uppercase">
                  Mensagens Fixadas
                </span>
              </div>
              {mensagensFixadas.map((msg) => (
                <div key={msg.id} className="mb-3">
                  <div className="bg-yellow-50 border-l-4 border-yellow-400 rounded p-4">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#1A5DAE] text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
                        {msg.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-gray-900">
                            {msg.autor}
                          </span>
                          <span className="text-xs text-gray-500">
                            {msg.timestamp}
                          </span>
                          {msg.tipo === "professor" && (
                            <span className="text-xs bg-[#1A5DAE] text-white px-2 py-0.5 rounded">
                              Professor
                            </span>
                          )}
                        </div>
                        <p className="text-gray-700 mt-1 break-words">
                          {msg.texto}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Mensagens normais */}
          {mensagensNormais.map((msg) => (
            <div key={msg.id} className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-[#1A5DAE] text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
                {msg.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold text-gray-900">{msg.autor}</span>
                  <span className="text-xs text-gray-500">{msg.timestamp}</span>
                  {msg.tipo === "professor" && (
                    <span className="text-xs bg-[#1A5DAE] text-white px-2 py-0.5 rounded">
                      Professor
                    </span>
                  )}
                </div>
                <div className="bg-gray-100 rounded-lg p-3 inline-block max-w-md">
                  <p className="text-gray-800 break-words">{msg.texto}</p>
                </div>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="border-t border-gray-200 bg-white p-6 flex-shrink-0">
          <div className="flex gap-3">
            <Input
              placeholder="Digite sua mensagem..."
              value={novaMensagem}
              onChange={(e) => setNovaMensagem(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleEnviarMensagem();
                }
              }}
              disabled={enviando}
              className="flex-1"
            />
            <Button
              onClick={handleEnviarMensagem}
              disabled={enviando || !novaMensagem.trim()}
              className="grandy-btn-primary flex-shrink-0"
            >
              <Send size={18} />
            </Button>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Pressione Enter para enviar ou Shift+Enter para quebra de linha
          </p>
        </div>
      </div>
    </div>
  );
}
