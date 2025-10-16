
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useFormState } from "react-hook-form";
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
import { useEffect, useState } from "react";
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
  paymentMethod: z.enum(["À vista", "Parcelado 2x"], {
    required_error: "Você precisa selecionar uma forma de pagamento.",
  }),
  observations: z.string().optional(),
});

export function RegistrationForm() {
  const { toast } = useToast();
  const [formSubmitted, setFormSubmitted] = useState(false);
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      cpf: "",
      phone: "",
      observations: "",
      age: '' as any,
      paymentMethod: undefined,
    },
  });

  const { isSubmitting, isSubmitSuccessful } = form.formState;

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const result = await registerUser({ success: false, message: '' }, values);

    if (result.success) {
      toast({
        title: "Inscrição Realizada!",
        description: "Seu lugar no Sabadou está garantido. Vemos você lá!",
      });
      setFormSubmitted(true);
    } else {
      toast({
        variant: "destructive",
        title: "Ops! Algo deu errado.",
        description: result.message || "Não foi possível completar sua inscrição. Tente novamente.",
      });
    }
  }

  if (formSubmitted || isSubmitSuccessful) {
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
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nome Completo</FormLabel>
              <FormControl>
                <Input placeholder="Seu nome completo" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="cpf"
            render={({ field }) => (
              <FormItem>
                <FormLabel>CPF</FormLabel>
                <FormControl>
                  <Input placeholder="000.000.000-00" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="age"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Idade</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="Sua idade" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>E-mail</FormLabel>
                <FormControl>
                  <Input type="email" placeholder="seu.melhor@email.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Telefone (WhatsApp)</FormLabel>
                <FormControl>
                  <Input placeholder="(00) 90000-0000" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField
          control={form.control}
          name="paymentMethod"
          render={({ field }) => (
            <FormItem className="space-y-3">
              <FormLabel>Forma de Pagamento (Valor Total: R$80,00)</FormLabel>
              <FormDescription>
                O pagamento deve ser feito via PIX para a chave mjbrnha@gmail.com. Sua inscrição só será confirmada após o envio do comprovante.
              </FormDescription>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="flex flex-col space-y-2 md:flex-row md:space-y-0 md:space-x-4"
                >
                  <FormItem className="flex items-center space-x-3 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="À vista" />
                    </FormControl>
                    <FormLabel className="font-normal">
                      À vista (R$80,00)
                    </FormLabel>
                  </FormItem>
                  <FormItem className="flex items-center space-x-3 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="Parcelado 2x" />
                    </FormControl>
                    <FormLabel className="font-normal">
                      Parcelado 2x (2x de R$40,00)
                    </FormLabel>
                  </FormItem>
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="observations"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Observações</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Tem alguma alergia ou restrição alimentar? Nos informe aqui."
                  className="resize-none"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Enviando...
            </>
          ) : (
            "Finalizar Inscrição"
          )}
        </Button>
      </form>
    </Form>
  );
}
