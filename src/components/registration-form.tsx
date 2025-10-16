
"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { registerUser } from "@/app/actions";
import { useEffect } from "react";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { Loader2, PartyPopper } from "lucide-react";
import Link from "next/link";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Textarea } from "./ui/textarea";
import { Label } from "@/components/ui/label";


const initialState = {
  success: false,
  message: "",
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Enviando...
        </>
      ) : (
        "Finalizar Inscrição"
      )}
    </Button>
  );
}

export function RegistrationForm() {
  const { toast } = useToast();
  const [state, formAction] = useActionState(registerUser, initialState);

   useEffect(() => {
    // Exibe o toast de erro apenas se houver uma mensagem e o formulário não tiver sido enviado com sucesso.
    if (state?.message && !state.success) {
      toast({
        variant: "destructive",
        title: "Ops! Algo deu errado.",
        description: state.message,
      });
    }
  }, [state, toast]);

  // Se o formulário foi enviado com sucesso, mostra a mensagem de sucesso.
  if (state.success) {
    return (
      <div className="flex flex-col items-center justify-center text-center p-4 space-y-4">
        <PartyPopper className="w-16 h-16 text-primary" />
        <h3 className="text-xl font-semibold">Obrigado por se inscrever!</h3>
        <p className="text-muted-foreground">Sua inscrição foi enviada com sucesso! Entraremos em contato em breve com mais informações.</p>
        <Button asChild className="w-full">
          <Link href="/">Voltar para a Home</Link>
        </Button>
      </div>
    );
  }

  // Renderiza o formulário
  return (
    <form action={formAction} className="space-y-6">
        <div className="space-y-2">
            <Label htmlFor="name">Nome Completo</Label>
            <Input id="name" name="name" placeholder="Seu nome completo" required />
        </div>
       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="cpf">CPF</Label>
            <Input id="cpf" name="cpf" placeholder="000.000.000-00" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="age">Idade</Label>
            <Input id="age" name="age" type="number" placeholder="Sua idade" required />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <div className="space-y-2">
                <Label htmlFor="email">E-mail</Label>
                <Input id="email" name="email" type="email" placeholder="seu.melhor@email.com" required />
            </div>
            <div className="space-y-2">
                <Label htmlFor="phone">Telefone (WhatsApp)</Label>
                <Input id="phone" name="phone" placeholder="(00) 90000-0000" required />
            </div>
        </div>

        <div className="space-y-3">
            <Label>Forma de Pagamento (Valor Total: R$80,00)</Label>
            <p className="text-[0.8rem] text-muted-foreground">
                O pagamento deve ser feito via PIX para a chave mjbrnha@gmail.com. Sua inscrição só será confirmada após o envio do comprovante.
            </p>
            <RadioGroup name="paymentMethod" required defaultValue="À vista" className="flex flex-col space-y-2 md:flex-row md:space-y-0 md:space-x-4">
                <div className="flex items-center space-x-3 space-y-0">
                    <RadioGroupItem value="À vista" id="vista" />
                    <Label htmlFor="vista" className="font-normal">À vista (R$80,00)</Label>
                </div>
                 <div className="flex items-center space-x-3 space-y-0">
                    <RadioGroupItem value="Parcelado 2x" id="parcelado" />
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
            />
        </div>
      <SubmitButton />
    </form>
  );
}
