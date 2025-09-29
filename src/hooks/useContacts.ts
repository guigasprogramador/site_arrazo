import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

export interface ContactData {
  fullName: string;
  email: string;
  phone?: string;
  projectType?: string;
  budgetRange?: string;
  message: string;
}

export const useContacts = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const createContact = async (data: ContactData) => {
    setIsLoading(true);
    try {
      // Simulate API call - replace with actual API endpoint
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Here you would make the actual API call to save to database
      console.log('Contact data:', data);
      
      toast({
        title: "Mensagem enviada!",
        description: "Entraremos em contato em até 24 horas.",
      });
      
      return { success: true };
    } catch (error) {
      toast({
        title: "Erro ao enviar mensagem",
        description: "Tente novamente mais tarde.",
        variant: "destructive"
      });
      return { success: false };
    } finally {
      setIsLoading(false);
    }
  };

  return {
    createContact,
    isLoading
  };
};