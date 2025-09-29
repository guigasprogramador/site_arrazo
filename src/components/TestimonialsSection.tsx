import { Star, Quote } from 'lucide-react';
import { useTestimonials } from '@/hooks/useTestimonials';

const TestimonialsSection = () => {
  const { testimonials, isLoading } = useTestimonials();
  const mockTestimonials = [
    {
      id: 1,
      name: "Marina Silva",
      role: "Empresária",
      company: "CEO - Silva Holdings",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b647?w=150&h=150&fit=crop&crop=face",
      content: "A Arrazo superou todas as nossas expectativas. O projeto da nossa nova sede foi simplesmente perfeito, combinando funcionalidade com um design deslumbrante. A equipe foi profissional do início ao fim.",
      rating: 5,
      project: "Sede Corporativa"
    },
    {
      id: 2,
      name: "Carlos Eduardo",
      role: "Arquiteto",
      company: "Diretor - Urban Design",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      content: "Como arquiteto, tenho uma visão crítica, mas devo reconhecer: a Arrazo entrega projetos de altíssima qualidade. A atenção aos detalhes e o uso de tecnologia 3D impressionam. Parceria de confiança.",
      rating: 5,
      project: "Residência de Luxo"
    },
    {
      id: 3,
      name: "Ana Carolina",
      role: "Médica",
      company: "Proprietária",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face",
      content: "Realizaram o sonho da minha casa ideal. O processo foi transparente, com acompanhamento constante e resultado final que superou minhas expectativas. Recomendo sem hesitar!",
      rating: 5,
      project: "Casa Familiar"
    }
  ];

  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-accent/10 rounded-full mb-6">
            <span className="golden-accent text-sm font-medium">Depoimentos</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
            O que nossos clientes <span className="golden-accent">dizem sobre nós</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            A confiança e satisfação dos nossos clientes são nossos maiores patrimônios. 
            Veja o que eles têm a dizer sobre nossa parceria.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockTestimonials.map((testimonial) => (
            <div 
              key={testimonial.id}
              className="bg-background p-8 rounded-2xl shadow-[var(--shadow-card)] card-hover relative"
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 left-8 w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                <Quote className="h-4 w-4 text-accent-foreground" />
              </div>

              {/* Rating */}
              <div className="flex items-center space-x-1 mb-6 mt-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-accent fill-current" />
                ))}
              </div>

              {/* Content */}
              <blockquote className="text-muted-foreground leading-relaxed mb-6 italic">
                "{testimonial.content}"
              </blockquote>

              {/* Project Type */}
              <div className="text-sm golden-accent font-medium mb-4">
                Projeto: {testimonial.project}
              </div>

              {/* Author */}
              <div className="flex items-center space-x-4">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  <div className="text-xs text-muted-foreground">{testimonial.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-16 border-t border-border">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold golden-accent mb-2">98%</div>
            <div className="text-muted-foreground">Satisfação dos Clientes</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold golden-accent mb-2">200+</div>
            <div className="text-muted-foreground">Projetos Entregues</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold golden-accent mb-2">15+</div>
            <div className="text-muted-foreground">Anos no Mercado</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold golden-accent mb-2">50+</div>
            <div className="text-muted-foreground">Prêmios Recebidos</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;