"use server";

import { z } from "zod";

const formSchema = z.object({
  name: z.string().min(2, "O nome deve ter pelo menos 2 caracteres."),
  email: z.string().email("Por favor, insira um e-mail válido."),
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
    // This should ideally not happen if client-side validation is working
    return {
      success: false,
      message: "Dados inválidos. Por favor, verifique os campos e tente novamente.",
    };
  }

  const { name, email } = validatedFields.data;

  try {
    // In a real application, you would store the data in a database.
    // For this example, we will just log it to the console.
    console.log("Nova inscrição recebida:");
    console.log("Nome:", name);
    console.log("E-mail:", email);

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
