"use server";

import { z } from "zod";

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

type FormState = {
    success: boolean;
    message: string;
}

export async function registerUser(
  values: z.infer<typeof formSchema>
): Promise<FormState> {
  const validatedFields = formSchema.safeParse(values);

  if (!validatedFields.success) {
    // Extrai a primeira mensagem de erro para ser mais amigável
    const firstError = validatedFields.error.errors[0]?.message;
    return {
      success: false,
      message: firstError || "Dados inválidos. Por favor, verifique os campos e tente novamente.",
    };
  }

  const { name, email, cpf, age, phone, paymentMethod, observations } = validatedFields.data;

  try {
    // In a real application, you would store the data in a database.
    // For this example, we will just log it to the console.
    console.log("Nova inscrição recebida:");
    console.log("Nome:", name);
    console.log("CPF:", cpf);
    console.log("Idade:", age);
    console.log("E-mail:", email);
    console.log("Telefone:", phone);
    console.log("Forma de Pagamento:", paymentMethod);
    console.log("Observações:", observations);

    // Simulate network delay to show pending state
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // You can handle potential database errors in a real app
    
    return {
      success: true,
      message: "Inscrição realizada com sucesso!",
    };

  } catch (error) {
    console.error("Falha na inscrição:", error);
    return {
      success: false,
      message: "Ocorreu um erro no servidor. Por favor, tente novamente mais tarde.",
    };
  }
}
