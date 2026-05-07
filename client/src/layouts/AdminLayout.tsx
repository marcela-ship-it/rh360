import { Link, useLocation } from "wouter";
import AdminDashboard from "@/pages/admin/Dashboard";
import AdminUsuarios from "@/pages/admin/Usuarios";
import AdminModulos from "@/pages/admin/Modulos";
import AdminQuestoes from "@/pages/admin/Questoes";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import {
  Home,
  Users,
  BookOpen,
  HelpCircle,
  BarChart3,
  LogOut,
  Settings,
} from "lucide-react";
import { trpc } from "@/lib/trpc";

const NAV = [
  { to: "/admin", label: "Dashboard", icon: Home },
  { to: "/admin/usuarios", label: "Usuários", icon: Users },
  { to: "/admin/modulos", label: "Módulos", icon: BookOpen },
  { to: "/admin/questoes", label: "Banco de Questões", icon: HelpCircle },
  { to: "/admin/relatorios", label: "Relatórios", icon: BarChart3 },
  { to: "/admin/configuracoes", label: "Configurações", icon: Settings },
];

export default function AdminLayout() {
  const { user } = useAuth();
  const logoutMutation = trpc.auth.logout.useMutation();
  const [location] = useLocation();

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
      <aside className="w-64 bg-gray-900 text-white flex flex-col flex-shrink-0 shadow-lg">
        <div className="p-6 border-b border-gray-700">
          <img src="/logo-grandy.jpg" alt="Grandy" className="h-10 mb-2" />
          <span className="text-xs text-gray-400 uppercase tracking-widest font-semibold">
            Painel Admin
          </span>
        </div>

        <div className="px-4 py-3">
          <span className="inline-block bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full tracking-wider">
            👨‍💼 ADMIN
          </span>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          {NAV.map(({ to, label, icon: Icon }) => {
            const isActive = location === to || (to === "/admin" && location.startsWith("/admin"));
            return (
              <Link key={to} to={to}>
                <a
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors ${
                    isActive
                      ? "bg-[#1A5DAE] text-white font-semibold"
                      : "text-gray-400 hover:bg-gray-800 hover:text-white"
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
        <div className="p-4 border-t border-gray-700 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#1A5DAE] flex items-center justify-center text-sm font-bold text-white flex-shrink-0">
              {user?.name?.[0]?.toUpperCase() || "A"}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-white truncate">
                {user?.name || "Admin"}
              </p>
              <p className="text-xs text-gray-400 truncate">{user?.email || ""}</p>
            </div>
          </div>
          <Button
            onClick={handleLogout}
            disabled={logoutMutation.isPending}
            variant="outline"
            size="sm"
            className="w-full text-white border-gray-600 hover:bg-gray-800 disabled:opacity-50"
          >
            <LogOut size={16} className="mr-2" />
            {logoutMutation.isPending ? "Saindo..." : "Sair"}
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col bg-gray-50 min-h-screen overflow-hidden">
        {location === "/admin" && <AdminDashboard />}
        {location === "/admin/usuarios" && <AdminUsuarios />}
        {location === "/admin/modulos" && <AdminModulos />}
        {location === "/admin/questoes" && <AdminQuestoes />}
      </main>
    </div>
  );
}
