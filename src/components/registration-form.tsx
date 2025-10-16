"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { registerUser } from "@/app/actions";
import { useState } from "react";
import { Loader2, PartyPopper } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

const formSchema = z.object({
  name: z.string().min(2, {
    message: "O nome deve ter pelo menos 2 caracteres.",
  }),
  email: z.string().email({
    message: "Por favor, insira um e-mail válido.",
  }),
});

export function RegistrationForm() {
  const { toast } = useToast();
  const [isPending, setIsPending] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsPending(true);
    const result = await registerUser(values);
    setIsPending(false);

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

  if (formSubmitted) {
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
                <Input placeholder="Seu nome" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>E-mail</FormLabel>
              <FormControl>
                <Input type="email" placeholder="seu@email.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" disabled={isPending}>
          {isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Enviando...
            </>
          ) : (
            "Confirmar Inscrição"
          )}
        </Button>
      </form>
    </Form>
  );
}
