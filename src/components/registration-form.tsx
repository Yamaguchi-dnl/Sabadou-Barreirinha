
"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { Loader2, PartyPopper } from "lucide-react";
import Link from "next/link";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Textarea } from "./ui/textarea";
import { Label } from "@/components/ui/label";
import { z } from "zod";
import { useFirestore } from "@/firebase/provider";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { errorEmitter } from "@/firebase/error-emitter";
import { FirestorePermissionError } from "@/firebase/errors";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";


const formSchema = z.object({
  name: z.string().min(2, { message: "O nome deve ter pelo menos 2 caracteres." }),
  cpf: z.string().min(11, { message: "CPF deve ter pelo menos 11 caracteres." }),
  age: z.coerce.number().min(12, "Você deve ter no mínimo 12 anos.").max(27, "Você deve ter no máximo 27 anos."),
  email: z.string().email({ message: "Por favor, insira um e-mail válido." }),
  phone: z.string().min(10, { message: "O telefone deve ter pelo menos 10 dígitos." }),
  paymentMethod: z.enum(["À vista", "Parcelado 2x"], { errorMap: () => ({ message: "Por favor, selecione uma forma de pagamento." }) }),
  observations: z.string().optional(),
});


export function RegistrationForm() {
  const { toast } = useToast();
  const firestore = useFirestore();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);

    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData);
    const validatedFields = formSchema.safeParse(data);

    if (!validatedFields.success) {
      const firstError = validatedFields.error.errors[0]?.message;
      toast({
        variant: "destructive",
        title: "Ops! Algo deu errado.",
        description: firstError || "Dados inválidos. Por favor, verifique os campos e tente novamente.",
      });
      setLoading(false);
      return;
    }
    
    if (!firestore) {
      toast({
        variant: "destructive",
        title: "Ops! Algo deu errado.",
        description: "Serviço de banco de dados não disponível. Tente novamente mais tarde.",
      });
      setLoading(false);
      return;
    }

    const newRegistrationData = {
        ...validatedFields.data,
        paymentP1: false,
        paymentP2: false,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
    };

    try {
        const registrationsCollection = collection(firestore, "registrations");
        await addDoc(registrationsCollection, newRegistrationData);
        setSuccess(true);
    } catch (serverError) {
        const permissionError = new FirestorePermissionError({
            path: 'registrations',
            operation: 'create',
            requestResourceData: newRegistrationData,
        });
        errorEmitter.emit('permission-error', permissionError);
        
        toast({
            variant: "destructive",
            title: "Ops! Algo deu errado.",
            description: "Ocorreu um erro ao enviar sua inscrição. Verifique suas permissões ou tente novamente.",
        });
    } finally {
        setLoading(false);
    }
  };


  if (success) {
    // Exibe o diálogo de sucesso em vez da mensagem inline.
    return (
      <Dialog open={success} onOpenChange={(open) => !open && setSuccess(false)}>
          <DialogContent className="sm:max-w-md">
              <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                      <PartyPopper className="h-6 w-6 text-primary" />
                      Inscrição quase finalizada!
                  </DialogTitle>
                  <DialogDescription className="pt-4">
                      Sua pré-inscrição foi um sucesso! Para garantir sua vaga, siga os passos abaixo:
                  </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4 text-sm">
                  <div className="p-3 bg-muted/50 rounded-lg">
                      <p className="font-semibold">1. Faça o pagamento via PIX</p>
                      <p className="text-muted-foreground">Chave PIX (E-mail): <span className="font-mono text-primary">mjbrnha@gmail.com</span></p>
                      <p className="text-muted-foreground">Valor: R$80,00 (ou a 1ª parcela de R$40,00)</p>
                  </div>
                  <div className="p-3 bg-muted/50 rounded-lg">
                      <p className="font-semibold">2. Envie o comprovante</p>
                      <p className="text-muted-foreground">Clique no botão abaixo para enviar o comprovante de pagamento para <span className="font-semibold text-foreground">Paulo Henrique</span> pelo WhatsApp.</p>
                  </div>
              </div>
              <DialogFooter className="sm:justify-start gap-2">
                  <Button asChild className="w-full">
                      <a href="https://wa.me/5541985251758?text=Ol%C3%A1%2C%20Paulo%20Henrique!%20Gostaria%20de%20enviar%20meu%20comprovante%20de%20inscri%C3%A7%C3%A3o%20para%20o%20Sabadou." target="_blank" rel="noopener noreferrer">
                          Enviar Comprovante
                      </a>
                  </Button>
                   <Button asChild variant="outline" className="w-full" onClick={() => setSuccess(false)}>
                        <Link href="/">Fechar</Link>
                   </Button>
              </DialogFooter>
          </DialogContent>
      </Dialog>
    );
  }

  // Renderiza o formulário
  return (
    <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
            <Label htmlFor="name">Nome Completo</Label>
            <Input id="name" name="name" placeholder="Seu nome completo" required disabled={loading} />
        </div>
       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="cpf">CPF</Label>
            <Input id="cpf" name="cpf" placeholder="000.000.000-00" required disabled={loading} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="age">Idade</Label>
            <Input id="age" name="age" type="number" placeholder="Sua idade" required disabled={loading} />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <div className="space-y-2">
                <Label htmlFor="email">E-mail</Label>
                <Input id="email" name="email" type="email" placeholder="seu.melhor@email.com" required disabled={loading} />
            </div>
            <div className="space-y-2">
                <Label htmlFor="phone">Telefone (WhatsApp)</Label>
                <Input id="phone" name="phone" placeholder="(00) 90000-0000" required disabled={loading} />
            </div>
        </div>

        <div className="space-y-3">
            <Label>Forma de Pagamento (Valor Total: R$80,00)</Label>
            <p className="text-[0.8rem] text-muted-foreground">
                O pagamento deve ser feito via PIX para a chave mjbrnha@gmail.com. Sua inscrição só será confirmada após o envio do comprovante.
            </p>
            <RadioGroup name="paymentMethod" required defaultValue="À vista" className="flex flex-col space-y-2 md:flex-row md:space-y-0 md:space-x-4">
                <div className="flex items-center space-x-3 space-y-0">
                    <RadioGroupItem value="À vista" id="vista" disabled={loading} />
                    <Label htmlFor="vista" className="font-normal">À vista (R$80,00)</Label>
                </div>
                 <div className="flex items-center space-x-3 space-y-0">
                    <RadioGroupItem value="Parcelado 2x" id="parcelado" disabled={loading} />
                    <Label htmlFor="parcelado" className="font-normal">Parcelado 2x (2x de R$40,00)</Label>
                </div>
            </RadioGroup>
        </div>

        <div className="space-y-2">
            <Label htmlFor="observations">Observações</Label>
            <Textarea
                id="observations"
                name="observations"
                placeholder="Tem alguma alergia ou restrição alimentar? Nos informe aqui."
                className="resize-none"
                disabled={loading}
            />
        </div>
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Enviando...
            </>
          ) : (
            "Finalizar Inscrição"
          )}
        </Button>
    </form>
  );
}
