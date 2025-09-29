import { MessageCircle, Lightbulb, Palette, CheckCircle2 } from 'lucide-react';

const ProcessSection = () => {
  const steps = [
    {
      number: "01",
      icon: MessageCircle,
      title: "Reunião Inicial",
      description: "Conversamos sobre suas necessidades, desejos e orçamento. Conhecemos sua personalidade e estilo de vida para criar um projeto verdadeiramente seu.",
      duration: "1-2 semanas",
      deliverables: ["Briefing detalhado", "Análise do terreno/espaço", "Proposta comercial"]
    },
    {
      number: "02", 
      icon: Lightbulb,
      title: "Estudo e Concepção",
      description: "Desenvolvemos estudos preliminares e conceitos criativos. Exploramos diferentes possibilidades arquitetônicas alinhadas com suas expectativas.",
      duration: "2-3 semanas",
      deliverables: ["Estudos preliminares", "Conceito arquitetônico", "Plantas iniciais"]
    },
    {
      number: "03",
      icon: Palette,
      title: "Renderizações e Ajustes",
      description: "Criamos visualizações 3D hiper-realistas do seu projeto. Realizamos ajustes e refinamentos até atingir a perfeição desejada.",
      duration: "3-4 semanas", 
      deliverables: ["Renderizações 3D", "Plantas executivas", "Memorial descritivo"]
    },
    {
      number: "04",
      icon: CheckCircle2,
      title: "Entrega e Acompanhamento",
      description: "Entregamos o projeto completo e oferecemos acompanhamento durante a execução. Garantimos que sua visão se torne realidade com excelência.",
      duration: "Contínuo",
      deliverables: ["Projeto final", "Documentação completa", "Suporte na execução"]
    }
  ];

  return (
    <section id="processo" className="section-padding bg-muted/30">
      <div className="container-custom">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-accent/10 rounded-full mb-6">
            <span className="golden-accent text-sm font-medium">Nosso Método</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
            Como transformamos suas <span className="golden-accent">ideias em realidade</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Um processo estruturado e transparente que garante resultados excepcionais 
            em cada etapa do seu projeto arquitetônico.
          </p>
        </div>

        <div className="relative">
          {/* Process Steps */}
          <div className="space-y-16">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="absolute left-8 top-24 w-0.5 h-16 bg-accent/30 hidden lg:block"></div>
                )}

                <div className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
                }`}>
                  {/* Content */}
                  <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center shadow-[var(--shadow-golden)]">
                        <step.icon className="h-8 w-8 text-accent-foreground" />
                      </div>
                      <div>
                        <div className="text-sm golden-accent font-medium mb-1">Etapa {step.number}</div>
                        <h3 className="text-2xl font-serif font-semibold">{step.title}</h3>
                      </div>
                    </div>

                    <p className="text-muted-foreground leading-relaxed mb-6 text-lg">
                      {step.description}
                    </p>

                    <div className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <span className="text-sm font-medium text-accent">Duração:</span>
                        <span className="text-sm text-muted-foreground">{step.duration}</span>
                      </div>

                      <div>
                        <span className="text-sm font-medium text-accent block mb-2">Entregas:</span>
                        <ul className="space-y-1">
                          {step.deliverables.map((deliverable, idx) => (
                            <li key={idx} className="flex items-center space-x-2">
                              <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                              <span className="text-sm text-muted-foreground">{deliverable}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Visual Element */}
                  <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                    <div className="relative bg-background p-8 rounded-2xl shadow-[var(--shadow-card)]">
                      <div className="text-6xl md:text-8xl font-serif font-bold text-accent/10 absolute top-4 right-4">
                        {step.number}
                      </div>
                      <div className="relative z-10">
                        <div className="w-full h-48 bg-accent/5 rounded-xl flex items-center justify-center mb-4">
                          <step.icon className="h-16 w-16 text-accent/30" />
                        </div>
                        <h4 className="font-semibold text-lg mb-2">{step.title}</h4>
                        <p className="text-sm text-muted-foreground">
                          {step.description.substring(0, 80)}...
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-20">
          <div className="bg-gradient-to-r from-accent/10 to-accent/5 p-8 rounded-2xl border border-accent/20 max-w-4xl mx-auto">
            <h3 className="text-2xl font-serif font-semibold mb-4">
              Pronto para começar seu projeto?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Cada grande projeto começa com uma conversa. Vamos agendar sua reunião inicial 
              e descobrir como podemos transformar sua visão em realidade.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => {
                  const element = document.getElementById('contato');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="btn-hero"
              >
                Agendar Reunião Inicial
              </button>
              <button 
                onClick={() => {
                  alert('Em nossa reunião inicial, explicaremos detalhadamente cada etapa do processo e como garantimos a excelência em cada projeto.');
                }}
                className="btn-outline-elegant"
              >
                Conhecer Mais Sobre o Processo
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;