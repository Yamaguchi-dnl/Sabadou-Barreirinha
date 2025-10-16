
"use server";

import { z } from "zod";
import { firestore } from "@/firebase/server";
import { collection, addDoc, serverTimestamp, doc, updateDoc } from "firebase/firestore";

// Schema para validação dos dados do formulário
const formSchema = z.object({
  name: z.string().min(2, {
    message: "O nome deve ter pelo menos 2 caracteres.",
  }),
  cpf: z.string().min(11, {
    message: "CPF deve ter pelo menos 11 caracteres.",
  }),
  age: z.coerce.number().min(12, "Você deve ter no mínimo 12 anos.").max(27, "Você deve ter no máximo 27 anos."),
  email: z.string().email({
    message: "Por favor, insira um e-mail válido.",
  }),
  phone: z.string().min(10, {
    message: "O telefone deve ter pelo menos 10 dígitos.",
  }),
  paymentMethod: z.enum(["À vista", "Parcelado 2x"], {
    errorMap: () => ({ message: "Por favor, selecione uma forma de pagamento." }),
  }),
  observations: z.string().optional(),
});

type FormState = {
    success: boolean;
    message: string;
}

// Server Action para registrar o usuário
export async function registerUser(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {

  const data = Object.fromEntries(formData);
  const validatedFields = formSchema.safeParse(data);

  // Se a validação falhar, retorna a primeira mensagem de erro
  if (!validatedFields.success) {
    const firstError = validatedFields.error.errors[0]?.message;
    return {
      success: false,
      message: firstError || "Dados inválidos. Por favor, verifique os campos e tente novamente.",
    };
  }

  try {
    const registrationsCollection = collection(firestore, "registrations");

    // Adiciona o novo documento à coleção "registrations"
    await addDoc(registrationsCollection, {
      ...validatedFields.data,
      paymentP1: false,
      paymentP2: false,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    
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

// Server Action para atualizar o status do pagamento
export async function updatePaymentStatus(id: string, p1Status: boolean, p2Status: boolean): Promise<{ success: boolean; message: string }> {
  try {
    const registrationRef = doc(firestore, 'registrations', id);
    await updateDoc(registrationRef, {
      paymentP1: p1Status,
      paymentP2: p2Status,
      updatedAt: serverTimestamp(),
    });
    return { success: true, message: 'Status de pagamento atualizado com sucesso.' };
  } catch (error) {
    console.error('Falha ao atualizar o status de pagamento:', error);
    return { success: false, message: 'Ocorreu um erro no servidor.' };
  }
}
