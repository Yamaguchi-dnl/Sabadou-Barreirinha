import { initializeFirebase } from "@/firebase/server";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { RegistrationsClient } from "@/components/registrations-client";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import type { Registration } from "@/lib/types";

async function getRegistrations() {
  const { firestore } = await initializeFirebase();
  const registrationsCollection = collection(firestore, "registrations");
  const q = query(registrationsCollection, orderBy("createdAt", "desc"));
  const querySnapshot = await getDocs(q);
  
  const registrations = querySnapshot.docs.map(doc => {
    const data = doc.data();
    return {
      id: doc.id,
      name: data.name,
      cpf: data.cpf,
      age: data.age,
      email: data.email,
      phone: data.phone,
      paymentMethod: data.paymentMethod,
      paymentStatus: data.paymentStatus,
      observations: data.observations,
      createdAt: data.createdAt.toDate().toISOString(),
      updatedAt: data.updatedAt.toDate().toISOString(),
    };
  }) as Registration[];
  
  return registrations;
}

export default async function AdminPage() {
  const registrations = await getRegistrations();

  return (
    <div className="flex min-h-dvh flex-col items-center bg-gray-100 dark:bg-gray-900 p-4 py-12 sm:p-6 md:p-8">
      <Card className="w-full max-w-7xl">
        <CardHeader>
          <CardTitle>Painel de Inscrições</CardTitle>
          <CardDescription>
            Gerencie as inscrições e o status de pagamento dos participantes.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <RegistrationsClient initialData={registrations} />
        </CardContent>
      </Card>
    </div>
  );
}

// Revalidate the page every 30 seconds to get fresh data
export const revalidate = 30;
