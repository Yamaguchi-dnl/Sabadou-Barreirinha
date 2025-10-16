
"use client";

import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { registerUser } from "@/app/actions";
import { useEffect, useActionState } from "react";
import { useFormStatus } from "react-dom";
import { Loader2, PartyPopper } from "lucide-react";
import Link from "next/link";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Textarea } from "./ui/textarea";

const formSchema = z.object({
  name: z.string().min(2, {
    message: "O nome deve ter pelo menos 2 caracteres.",
  }),
  cpf: z.string().regex(/^\d{3}\.\d{3}\.\d{3}-\d{2}$/, {
    message: "CPF inválido. Use o formato 000.000.000-00.",
  }),
  age: z.coerce.number().min(12, "Você deve ter no mínimo 12 anos.").max(27, "Você deve ter no máximo 27 anos."),
  email: z.string().email({
    message: "Por favor, insira um e-mail válido.",
  }),
  phone: z.string().min(10, {
    message: "O telefone deve ter pelo menos 10 dígitos.",
  }),
  paymentMethod: z.enum(["À vista", "Parcelado 2x"]),
  observations: z.string().optional(),
});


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
    if (state?.message) {
      if (state.success) {
        toast({
          title: "Inscrição Realizada!",
          description: state.message,
        });
      } else {
        toast({
          variant: "destructive",
          title: "Ops! Algo deu errado.",
          description: state.message,
        });
      }
    }
  }, [state, toast]);

  if (state.success) {
    return (
      <div className="flex flex-col items-center justify-center text-center p-4 space-y-4">
        <PartyPopper className="w-16 h-16 text-primary" />
        <h3 className="text-xl font-semibold">Obrigado por se inscrever!</h3>
        <p className="text-muted-foreground">Estamos animados para te ver no Sabadou.</p>
        <Button asChild className="w-full">
          <Link href="/">Voltar para a Home</Link>
        </Button>
      </div>
    );
  }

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
            <FormDescription>
                O pagamento deve ser feito via PIX para a chave mjbrnha@gmail.com. Sua inscrição só será confirmada após o envio do comprovante.
            </FormDescription>
            <RadioGroup name="paymentMethod" required className="flex flex-col space-y-2 md:flex-row md:space-y-0 md:space-x-4">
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

