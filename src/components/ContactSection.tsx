import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useContacts, type ContactData } from '@/hooks/useContacts';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    projectType: '',
    budgetRange: '',
    message: ''
  });

  const { toast } = useToast();
  const { createContact, isLoading } = useContacts();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.fullName || !formData.email || !formData.message) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha nome, e-mail e mensagem.",
        variant: "destructive"
      });
      return;
    }

    const contactData: ContactData = {
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone || undefined,
      projectType: formData.projectType || undefined,
      budgetRange: formData.budgetRange || undefined,
      message: formData.message
    };

    const result = await createContact(contactData);
    
    if (result.success) {
      // Reset form
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        projectType: '',
        budgetRange: '',
        message: ''
      });
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Telefone",
      details: "(11) 3456-7890",
      subtitle: "WhatsApp disponível"
    },
    {
      icon: Mail,
      title: "E-mail",
      details: "contato@arrazo.com.br",
      subtitle: "Resposta em até 2h"
    },
    {
      icon: MapPin,
      title: "Escritório",
      details: "Av. Paulista, 1234 - São Paulo/SP",
      subtitle: "Atendimento presencial"
    },
    {
      icon: Clock,
      title: "Horário",
      details: "Segunda a Sexta: 9h às 18h",
      subtitle: "Sábado: 9h às 13h"
    }
  ];

  return (
    <section id="contato" className="section-padding bg-muted/30">
      <div className="container-custom">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-accent/10 rounded-full mb-6">
            <span className="golden-accent text-sm font-medium">Fale Conosco</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
            Pronto para <span className="golden-accent">transformar seu espaço</span>?
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Entre em contato conosco e vamos juntos dar vida ao projeto dos seus sonhos. 
            Nossa equipe está pronta para atendê-lo com excelência.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1">
            <div className="space-y-6 mb-8">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <info.icon className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{info.title}</h3>
                    <p className="text-foreground">{info.details}</p>
                    <p className="text-sm text-muted-foreground">{info.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Lead Magnet */}
            <div className="bg-background p-6 rounded-2xl shadow-[var(--shadow-card)]">
              <div className="text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Download className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-lg font-semibold mb-2">E-book Gratuito</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  "Guia de Tendências em Arquitetura 2025" - Download exclusivo
                </p>
                <Button 
                  onClick={() => {
                    alert('E-book "Guia de Tendências em Arquitetura 2025" será enviado para seu e-mail em instantes!');
                  }}
                  className="btn-outline-elegant w-full"
                >
                  Baixar Agora
                </Button>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-background p-8 rounded-2xl shadow-[var(--shadow-card)]">
              <h3 className="text-2xl font-serif font-semibold mb-6">
                Solicite seu orçamento gratuito
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Nome completo *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-colors"
                      placeholder="Digite seu nome"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      E-mail *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-colors"
                      placeholder="seu@email.com"
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Telefone/WhatsApp
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-colors"
                      placeholder="(11) 99999-9999"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Tipo de projeto
                    </label>
                    <select
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-colors"
                    >
                      <option value="">Selecione...</option>
                      <option value="residencial">Residencial</option>
                      <option value="comercial">Comercial</option>
                      <option value="interiores">Design de Interiores</option>
                      <option value="reforma">Reforma</option>
                      <option value="consultoria">Consultoria</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Orçamento estimado
                  </label>
                  <select
                    name="budgetRange"
                    value={formData.budgetRange}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-colors"
                  >
                    <option value="">Selecione...</option>
                    <option value="50k-100k">R$ 50.000 - R$ 100.000</option>
                    <option value="100k-300k">R$ 100.000 - R$ 300.000</option>
                    <option value="300k-500k">R$ 300.000 - R$ 500.000</option>
                    <option value="500k+">Acima de R$ 500.000</option>
                    <option value="nao-definido">Ainda não definido</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Mensagem *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-colors resize-none"
                    placeholder="Conte-nos mais sobre seu projeto, suas expectativas e prazos..."
                    required
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button type="submit" className="btn-hero group flex-1" disabled={isLoading}>
                    <Send className="mr-2 h-5 w-5" />
                    {isLoading ? 'Enviando...' : 'Enviar Solicitação'}
                  </Button>
                  
                  <Button 
                    type="button" 
                    onClick={() => {
                      window.open('https://calendly.com/arrazo-arquitetura', '_blank');
                    }}
                    className="btn-outline-elegant"
                  >
                    Agendar Reunião
                  </Button>
                </div>

                <p className="text-xs text-muted-foreground">
                  * Campos obrigatórios. Seus dados estão protegidos pela nossa política de privacidade.
                </p>
              </form>
            </div>
          </div>
        </div>

        {/* Urgency Section */}
        <div className="bg-gradient-to-r from-accent/10 to-accent/5 p-8 rounded-2xl border border-accent/20 mt-16 text-center">
          <h3 className="text-2xl font-serif font-semibold mb-4">
            ⏰ Vagas limitadas para novos projetos
          </h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Devido à alta demanda, temos vagas limitadas para novos projetos neste semestre. 
            Reserve já sua consulta e garante sua vaga com nossa equipe de especialistas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={() => {
                const element = document.getElementById('contato');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                  // Focus the form after scroll
                  setTimeout(() => {
                    const nameInput = document.querySelector('input[name="fullName"]') as HTMLInputElement;
                    nameInput?.focus();
                  }, 500);
                }
              }}
              className="btn-hero"
            >
              🚀 Quero Garantir Minha Vaga
            </Button>
            <span className="text-sm text-muted-foreground flex items-center justify-center">
              Apenas 3 vagas disponíveis
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;