import { Newspaper, Twitter, Facebook, Linkedin, Instagram, Mail } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-12" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Newspaper className="text-accent text-xl" />
              <h3 className="text-xl font-bold">NewsAI</h3>
            </div>
            <p className="text-slate-300 text-sm mb-4 leading-relaxed">
              Plataforma de notícias impulsionada por IA que oferece conteúdo personalizado e atualizado em tempo real.
              Transformamos informações complexas em notícias acessíveis e envolventes.
            </p>
            <div className="flex space-x-4" data-testid="social-links">
              <Button variant="ghost" size="sm" className="text-slate-400 hover:text-accent p-2" data-testid="social-twitter">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-slate-400 hover:text-accent p-2" data-testid="social-facebook">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-slate-400 hover:text-accent p-2" data-testid="social-linkedin">
                <Linkedin className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-slate-400 hover:text-accent p-2" data-testid="social-instagram">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-slate-400 hover:text-accent p-2" data-testid="social-email">
                <Mail className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Categorias</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/?category=tecnologia" data-testid="footer-link-tecnologia">
                  <Button variant="ghost" size="sm" className="text-slate-300 hover:text-accent p-0 h-auto font-normal justify-start">
                    Tecnologia
                  </Button>
                </Link>
              </li>
              <li>
                <Link href="/?category=negocios" data-testid="footer-link-negocios">
                  <Button variant="ghost" size="sm" className="text-slate-300 hover:text-accent p-0 h-auto font-normal justify-start">
                    Negócios
                  </Button>
                </Link>
              </li>
              <li>
                <Link href="/?category=ciencia" data-testid="footer-link-ciencia">
                  <Button variant="ghost" size="sm" className="text-slate-300 hover:text-accent p-0 h-auto font-normal justify-start">
                    Ciência
                  </Button>
                </Link>
              </li>
              <li>
                <Link href="/?category=esportes" data-testid="footer-link-esportes">
                  <Button variant="ghost" size="sm" className="text-slate-300 hover:text-accent p-0 h-auto font-normal justify-start">
                    Esportes
                  </Button>
                </Link>
              </li>
              <li>
                <Link href="/?category=mundo" data-testid="footer-link-mundo">
                  <Button variant="ghost" size="sm" className="text-slate-300 hover:text-accent p-0 h-auto font-normal justify-start">
                    Mundo
                  </Button>
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Empresa</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Button variant="ghost" size="sm" className="text-slate-300 hover:text-accent p-0 h-auto font-normal justify-start" data-testid="footer-link-about">
                  Sobre Nós
                </Button>
              </li>
              <li>
                <Button variant="ghost" size="sm" className="text-slate-300 hover:text-accent p-0 h-auto font-normal justify-start" data-testid="footer-link-contact">
                  Contato
                </Button>
              </li>
              <li>
                <Button variant="ghost" size="sm" className="text-slate-300 hover:text-accent p-0 h-auto font-normal justify-start" data-testid="footer-link-advertise">
                  Anuncie Conosco
                </Button>
              </li>
              <li>
                <Button variant="ghost" size="sm" className="text-slate-300 hover:text-accent p-0 h-auto font-normal justify-start" data-testid="footer-link-careers">
                  Trabalhe Conosco
                </Button>
              </li>
              <li>
                <Button variant="ghost" size="sm" className="text-slate-300 hover:text-accent p-0 h-auto font-normal justify-start" data-testid="footer-link-api">
                  API NewsAI
                </Button>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Button variant="ghost" size="sm" className="text-slate-300 hover:text-accent p-0 h-auto font-normal justify-start" data-testid="footer-link-terms">
                  Termos de Uso
                </Button>
              </li>
              <li>
                <Button variant="ghost" size="sm" className="text-slate-300 hover:text-accent p-0 h-auto font-normal justify-start" data-testid="footer-link-privacy">
                  Política de Privacidade
                </Button>
              </li>
              <li>
                <Button variant="ghost" size="sm" className="text-slate-300 hover:text-accent p-0 h-auto font-normal justify-start" data-testid="footer-link-cookies">
                  Política de Cookies
                </Button>
              </li>
              <li>
                <Button variant="ghost" size="sm" className="text-slate-300 hover:text-accent p-0 h-auto font-normal justify-start" data-testid="footer-link-lgpd">
                  LGPD
                </Button>
              </li>
              <li>
                <Button variant="ghost" size="sm" className="text-slate-300 hover:text-accent p-0 h-auto font-normal justify-start" data-testid="footer-link-sources">
                  Fontes e Transparência
                </Button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-slate-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <p className="text-sm text-slate-400" data-testid="footer-copyright">
                &copy; 2024 NewsAI. Todos os direitos reservados.
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Conteúdo reescrito com IA para fins educacionais • Fontes originais sempre citadas
              </p>
            </div>
            
            <div className="flex items-center gap-4 text-xs text-slate-400">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>Sistema Ativo</span>
              </div>
              <div>Última atualização: {new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
