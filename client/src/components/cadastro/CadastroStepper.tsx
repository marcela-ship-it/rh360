interface Passo {
  numero: number;
  label: string;
  icone: string;
}

export default function CadastroStepper({
  passos,
  passoAtual,
}: {
  passos: Passo[];
  passoAtual: number;
}) {
  return (
    <div className="flex items-center justify-between mb-8">
      {passos.map((p, idx) => {
        const concluido = passoAtual > p.numero;
        const ativo = passoAtual === p.numero;
        return (
          <div key={p.numero} className="flex items-center flex-1">
            <div className="flex flex-col items-center">
              <div
                className={`
                w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold
                transition-all duration-300
                ${concluido ? "bg-green-500 text-white" : ""}
                ${ativo ? "bg-[#1A5DAE] text-white ring-4 ring-[#EBF2FB]" : ""}
                ${!ativo && !concluido ? "bg-gray-200 text-gray-500" : ""}
              `}
              >
                {concluido ? "✓" : p.icone}
              </div>
              <span
                className={`text-xs mt-2 font-medium text-center
                ${ativo ? "text-[#1A5DAE]" : concluido ? "text-green-600" : "text-gray-400"}
              `}
              >
                {p.label}
              </span>
            </div>
            {idx < passos.length - 1 && (
              <div
                className={`flex-1 h-0.5 mx-2 mb-6
                ${concluido ? "bg-green-400" : "bg-gray-200"}
              `}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
