import { CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import aboutTeamImage from '@/assets/about-team.jpg';

const AboutSection = () => {
  const achievements = [
    "Mais de 200 projetos entregues com excelência",
    "Equipe formada por arquitetos premiados",
    "Pioneiros em sustentabilidade arquitetônica",
    "Reconhecimento nacional em design inovador",
    "Parcerias com as melhores construtoras do país"
  ];

  return (
    <section id="sobre" className="section-padding bg-muted/30">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <div className="inline-flex items-center px-4 py-2 bg-accent/10 rounded-full mb-6">
              <span className="golden-accent text-sm font-medium">Nossa História</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
              Transformando sonhos em <span className="golden-accent">realidade arquitetônica</span>
            </h2>
            
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Fundada em 2009, a Arrazo Arquitetura nasceu com a missão de criar projetos 
              que vão além do funcional, tocando a alma através do design. Nossa equipe 
              multidisciplinar combina criatividade, técnica e inovação para entregar 
              soluções arquitetônicas que transformam vidas.
            </p>
            
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Acreditamos que cada espaço conta uma história. Por isso, nosso processo 
              criativo é profundamente colaborativo, onde suas necessidades, sonhos e 
              personalidade se tornam os pilares do projeto perfeito.
            </p>

            {/* Achievements */}
            <div className="space-y-4 mb-8">
              {achievements.map((achievement, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle className="h-6 w-6 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">{achievement}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={() => {
                  alert('Nossa equipe é formada por arquitetos premiados com mais de 15 anos de experiência em projetos residenciais e comerciais de alto padrão.');
                }}
                className="btn-hero"
              >
                Conhecer Nossa Equipe
              </Button>
              <Button 
                onClick={() => {
                  alert('Somos certificados pelo CAU/BR, ISO 9001, LEED Green Associate e possuímos premiações nacionais em sustentabilidade arquitetônica.');
                }}
                className="btn-outline-elegant"
              >
                Ver Certificações
              </Button>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative">
              <img 
                src={aboutTeamImage} 
                alt="Equipe de arquitetos da Arrazo Arquitetura"
                className="w-full h-[600px] object-cover rounded-2xl shadow-[var(--shadow-elegant)]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-2xl"></div>
            </div>

            {/* Floating Stats */}
            <div className="absolute -bottom-8 -left-8 bg-background p-6 rounded-2xl shadow-[var(--shadow-elegant)] border border-border">
              <div className="text-center">
                <div className="text-3xl font-bold golden-accent">15+</div>
                <div className="text-sm text-muted-foreground">Anos de</div>
                <div className="text-sm text-muted-foreground">Experiência</div>
              </div>
            </div>

            <div className="absolute -top-8 -right-8 bg-background p-6 rounded-2xl shadow-[var(--shadow-elegant)] border border-border">
              <div className="text-center">
                <div className="text-3xl font-bold golden-accent">98%</div>
                <div className="text-sm text-muted-foreground">Satisfação</div>
                <div className="text-sm text-muted-foreground">dos Clientes</div>
              </div>
            </div>
          </div>
        </div>

        {/* Mission, Vision, Values */}
        <div className="grid md:grid-cols-3 gap-8 mt-20">
          <div className="text-center p-8 bg-background rounded-2xl shadow-[var(--shadow-card)]">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl">🎯</span>
            </div>
            <h3 className="text-xl font-semibold mb-4">Missão</h3>
            <p className="text-muted-foreground leading-relaxed">
              Criar projetos arquitetônicos que harmonizam funcionalidade, beleza e 
              sustentabilidade, superando expectativas e transformando espaços em 
              experiências marcantes.
            </p>
          </div>

          <div className="text-center p-8 bg-background rounded-2xl shadow-[var(--shadow-card)]">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl">👁️</span>
            </div>
            <h3 className="text-xl font-semibold mb-4">Visão</h3>
            <p className="text-muted-foreground leading-relaxed">
              Ser reconhecida como referência em arquitetura de excelência, 
              expandindo nossa atuação nacional e internacional com projetos 
              inovadores e sustentáveis.
            </p>
          </div>

          <div className="text-center p-8 bg-background rounded-2xl shadow-[var(--shadow-card)]">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl">💎</span>
            </div>
            <h3 className="text-xl font-semibold mb-4">Valores</h3>
            <p className="text-muted-foreground leading-relaxed">
              Excelência, inovação, transparência, sustentabilidade e 
              comprometimento são os pilares que guiam cada projeto e 
              relacionamento que construímos.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;