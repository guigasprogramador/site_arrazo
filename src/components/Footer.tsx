import { Mail, Phone, MapPin, Instagram, Linkedin, Facebook, Youtube } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-custom">
        {/* Main Footer */}
        <div className="py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                  <span className="text-accent-foreground font-bold text-xl">A</span>
                </div>
                <span className="text-2xl font-serif font-semibold">Arrazo Arquitetura</span>
              </div>
              
              <p className="text-primary-foreground/80 leading-relaxed mb-6 max-w-md">
                Transformamos espaços em obras de arte através de projetos arquitetônicos 
                exclusivos, inovadores e sustentáveis. Sua visão, nossa expertise.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-accent" />
                  <span className="text-primary-foreground/80">(11) 3456-7890</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-accent" />
                  <span className="text-primary-foreground/80">contato@arrazo.com.br</span>
                </div>
                <div className="flex items-start space-x-3">
                  <MapPin className="h-5 w-5 text-accent mt-0.5" />
                  <span className="text-primary-foreground/80">
                    Av. Paulista, 1234 - Conjunto 56<br />
                    Bela Vista, São Paulo/SP - CEP 01310-100
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-6">Links Rápidos</h3>
              <nav className="space-y-3">
                <button 
                  onClick={() => scrollToSection('inicio')}
                  className="block text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Início
                </button>
                <button 
                  onClick={() => scrollToSection('projetos')}
                  className="block text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Projetos
                </button>
                <button 
                  onClick={() => scrollToSection('sobre')}
                  className="block text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Sobre Nós
                </button>
                <button 
                  onClick={() => scrollToSection('processo')}
                  className="block text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Nosso Processo
                </button>
                <button 
                  onClick={() => scrollToSection('contato')}
                  className="block text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Contato
                </button>
              </nav>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-lg font-semibold mb-6">Serviços</h3>
              <nav className="space-y-3">
                <a href="/arquitetura-residencial" className="block text-primary-foreground/80 hover:text-accent transition-colors">
                  Arquitetura Residencial
                </a>
                <a href="/arquitetura-comercial" className="block text-primary-foreground/80 hover:text-accent transition-colors">
                  Arquitetura Comercial
                </a>
                <a href="/design-interiores" className="block text-primary-foreground/80 hover:text-accent transition-colors">
                  Design de Interiores
                </a>
                <a href="/consultoria" className="block text-primary-foreground/80 hover:text-accent transition-colors">
                  Consultoria Arquitetônica
                </a>
                <a href="/renderizacao-3d" className="block text-primary-foreground/80 hover:text-accent transition-colors">
                  Renderização 3D
                </a>
              </nav>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t border-primary-foreground/20 py-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-xl font-semibold mb-2">
                Receba insights exclusivos de arquitetura
              </h3>
              <p className="text-primary-foreground/80">
                Assine nossa newsletter e fique por dentro das últimas tendências, 
                dicas e projetos da Arrazo Arquitetura.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <input 
                type="email" 
                placeholder="Seu melhor e-mail"
                className="flex-1 px-4 py-3 rounded-lg bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/60 focus:ring-2 focus:ring-accent focus:border-transparent outline-none"
              />
              <button 
                onClick={(e) => {
                  e.preventDefault();
                  const emailInput = (e.target as HTMLElement).parentElement?.querySelector('input[type="email"]') as HTMLInputElement;
                  if (emailInput?.value) {
                    alert(`Sucesso! Você está inscrito na nossa newsletter: ${emailInput.value}`);
                    emailInput.value = '';
                  } else {
                    alert('Por favor, insira um e-mail válido.');
                  }
                }}
                className="bg-accent text-accent-foreground px-6 py-3 rounded-lg font-medium hover:bg-accent/90 transition-colors whitespace-nowrap"
              >
                Assinar Newsletter
              </button>
            </div>
          </div>
        </div>

        {/* Social Links & Copyright */}
        <div className="border-t border-primary-foreground/20 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Social Links */}
            <div className="flex items-center space-x-6">
              <span className="text-primary-foreground/80 text-sm">Siga-nos:</span>
              <div className="flex items-center space-x-4">
                <a 
                  href="https://instagram.com/arrazoarquitetura" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-primary-foreground/10 rounded-lg flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a 
                  href="https://linkedin.com/company/arrazo-arquitetura" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-primary-foreground/10 rounded-lg flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <a 
                  href="https://facebook.com/arrazoarquitetura" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-primary-foreground/10 rounded-lg flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="h-5 w-5" />
                </a>
                <a 
                  href="https://youtube.com/arrazoarquitetura" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-primary-foreground/10 rounded-lg flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors"
                  aria-label="YouTube"
                >
                  <Youtube className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Copyright */}
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6 text-sm text-primary-foreground/60">
              <div className="flex items-center space-x-4">
                <a href="/politica-privacidade" className="hover:text-accent transition-colors">
                  Política de Privacidade
                </a>
                <a href="/termos-uso" className="hover:text-accent transition-colors">
                  Termos de Uso
                </a>
              </div>
              <div>
                © 2024 Arrazo Arquitetura. Todos os direitos reservados.
              </div>
            </div>
          </div>
        </div>

        {/* Google Maps Integration */}
        <div className="border-t border-primary-foreground/20 py-8">
          <div className="bg-primary-foreground/10 rounded-2xl p-6">
            <h3 className="text-lg font-semibold mb-4 text-center">
              Visite nosso escritório
            </h3>
            <div className="bg-primary-foreground/5 rounded-lg h-64 flex items-center justify-center">
              <div className="text-center text-primary-foreground/60">
                <MapPin className="h-12 w-12 mx-auto mb-4" />
                <p>Mapa interativo será carregado aqui</p>
                <p className="text-sm mt-2">Av. Paulista, 1234 - São Paulo/SP</p>
                <button 
                  onClick={() => {
                    window.open('https://goo.gl/maps/abc123', '_blank');
                  }}
                  className="mt-4 bg-accent text-accent-foreground px-4 py-2 rounded-lg text-sm hover:bg-accent/90 transition-colors"
                >
                  Ver no Google Maps
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;