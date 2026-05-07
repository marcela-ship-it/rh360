import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { getLoginUrl } from "@/const";
import { Link } from "wouter";
import { BookOpen, Users, Award, BarChart3, ArrowRight } from "lucide-react";

export default function Home() {
  const { user, isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200">
        <div className="container mx-auto px-4 py-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/logo-grandy.jpg" alt="Grandy" className="h-10" />
            <span className="text-xl font-bold text-[#1A5DAE]">Grandy</span>
          </div>
          <nav className="flex items-center gap-6">
            {isAuthenticated ? (
              <>
                <Link href={user?.role === "admin" ? "/admin" : "/aluno"}>
                  <Button className="grandy-btn-primary">Dashboard</Button>
                </Link>
              </>
            ) : (
              <>
                <a href={getLoginUrl()}>
                  <Button variant="outline">Entrar</Button>
                </a>
                <Link href="/cadastro">
                  <Button className="grandy-btn-primary">Cadastrar-se</Button>
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#EBF2FB] to-white py-20">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center space-y-6">
            <h1 className="text-5xl font-bold text-gray-900 leading-tight">
              Plataforma de Aprendizagem para <span className="text-[#1A5DAE]">Psicologia Organizacional</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Desenvolva suas competências em RH e Psicologia Organizacional com cursos estruturados, videoaulas, provas e certificação profissional.
            </p>
            <div className="flex gap-4 justify-center pt-4">
              <Link href="/cadastro">
                <Button className="grandy-btn-primary text-lg px-8 py-6 flex items-center gap-2">
                  Começar Agora <ArrowRight size={20} />
                </Button>
              </Link>
              <a href={getLoginUrl()}>
                <Button variant="outline" className="text-lg px-8 py-6">
                  Já tenho conta
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Por que escolher a Grandy?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: BookOpen,
                title: "Cursos Estruturados",
                description: "Trilha de aprendizagem sequencial com módulos bem organizados",
              },
              {
                icon: Users,
                title: "Comunidade Ativa",
                description: "Chat por turma para interação e troca de conhecimento",
              },
              {
                icon: Award,
                title: "Certificação",
                description: "Receba certificado ao concluir cada módulo com aprovação",
              },
              {
                icon: BarChart3,
                title: "Acompanhamento",
                description: "Monitore seu progresso com relatórios detalhados",
              },
            ].map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div key={idx} className="grandy-card p-6 text-center hover:shadow-lg transition-shadow">
                  <Icon className="w-12 h-12 text-[#1A5DAE] mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-[#1A5DAE] text-white py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <p className="text-blue-100">Alunos Ativos</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">12</div>
              <p className="text-blue-100">Módulos de Cursos</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">95%</div>
              <p className="text-blue-100">Taxa de Aprovação</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Pronto para transformar sua carreira?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Junte-se a centenas de profissionais que já estão desenvolvendo suas competências na Grandy.
          </p>
          <Link href="/cadastro">
            <Button className="grandy-btn-primary text-lg px-8 py-6">
              Cadastrar-se Gratuitamente
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold text-white mb-4">Grandy</h4>
              <p className="text-sm">Plataforma de aprendizagem para Psicologia Organizacional</p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Produto</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">Cursos</a></li>
                <li><a href="#" className="hover:text-white">Certificação</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Empresa</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">Sobre</a></li>
                <li><a href="#" className="hover:text-white">Contato</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">Termos</a></li>
                <li><a href="#" className="hover:text-white">Privacidade</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-sm">
            <p>&copy; 2026 Grandy Psicologia Empresarial. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
