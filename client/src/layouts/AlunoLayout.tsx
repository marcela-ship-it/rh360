import { Link, useRoute } from "wouter";
import AlunoDashboard from "@/pages/aluno/Dashboard";
import AlunoModulos from "@/pages/aluno/Modulos";
import AlunoModuloDetalhes from "@/pages/aluno/ModuloDetalhes";
import AlunoProva from "@/pages/aluno/Prova";
import AlunoChat from "@/pages/aluno/Chat";
import AlunoProgresso from "@/pages/aluno/Progresso";
import AlunoPerfil from "@/pages/aluno/Perfil";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Home, BookOpen, Paperclip, MessageSquare, BarChart2, User, LogOut } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useLocation } from "wouter";

const NAV = [
  { to: "/aluno", label: "Início", icon: Home },
  { to: "/aluno/modulos", label: "Módulos", icon: BookOpen },
  { to: "/aluno/materiais", label: "Materiais", icon: Paperclip },
  { to: "/aluno/chat", label: "Chat da turma", icon: MessageSquare },
  { to: "/aluno/progresso", label: "Meu progresso", icon: BarChart2 },
  { to: "/aluno/perfil", label: "Meu perfil", icon: User },
];

export default function AlunoLayout() {
  const { user } = useAuth();
  const logoutMutation = trpc.auth.logout.useMutation();
  const [location] = useLocation();
  const [matchModuloDetalhes] = useRoute("/aluno/modulos/:id");
  const [matchProva] = useRoute("/aluno/prova/:id");

  async function handleLogout() {
    try {
      await logoutMutation.mutateAsync();
    } catch (error) {
      console.error("Erro ao fazer logout:", error);
    }
    window.location.href = "/";
  }

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-[#134A8E] text-white flex flex-col flex-shrink-0 shadow-lg">
        <div className="p-6 border-b border-white/10">
          <img src="/logo-grandy.jpg" alt="Grandy" className="h-10 mb-2" />
          <span className="text-xs text-white/60 uppercase tracking-widest font-semibold">
            Plataforma EAD
          </span>
        </div>

        <div className="px-4 py-3">
          <span className="inline-block bg-[#1A5DAE] text-blue-100 text-xs font-bold px-3 py-1 rounded-full tracking-wider">
            👩 ALUNO
          </span>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          {NAV.map(({ to, label, icon: Icon }) => {
            const isActive = location === to || (to === "/aluno" && location.startsWith("/aluno"));
            return (
              <Link key={to} to={to}>
                <a
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors ${
                    isActive
                      ? "bg-white/12 text-white border-l-[3px] border-white font-semibold"
                      : "text-white/70 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon size={18} />
                  {label}
                </a>
              </Link>
            );
          })}
        </nav>

        {/* Avatar + logout */}
        <div className="p-4 border-t border-white/10 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#1A5DAE] flex items-center justify-center text-sm font-bold text-white flex-shrink-0">
              {user?.name?.[0]?.toUpperCase() || "U"}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-white truncate">{user?.name || "Usuário"}</p>
              <p className="text-xs text-white/50 truncate">{user?.email || ""}</p>
            </div>
          </div>
          <Button
            onClick={handleLogout}
            disabled={logoutMutation.isPending}
            variant="outline"
            size="sm"
            className="w-full text-white border-white/20 hover:bg-white/10 disabled:opacity-50"
          >
            <LogOut size={16} className="mr-2" />
            {logoutMutation.isPending ? "Saindo..." : "Sair"}
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col bg-gray-50 min-h-screen overflow-hidden">
        {location === "/aluno" && <AlunoDashboard />}
        {location === "/aluno/modulos" && <AlunoModulos />}
        {matchModuloDetalhes && <AlunoModuloDetalhes />}
        {matchProva && <AlunoProva />}
        {location === "/aluno/chat" && <AlunoChat />}
        {location === "/aluno/progresso" && <AlunoProgresso />}
        {location === "/aluno/perfil" && <AlunoPerfil />}
      </main>
    </div>
  );
}
