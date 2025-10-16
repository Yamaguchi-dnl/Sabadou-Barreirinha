
import { initializeFirebase } from "@/firebase/server";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { RegistrationsClient } from "@/components/registrations-client";
import type { Registration } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import { SignOutButton } from "@/components/auth-buttons";
import Image from "next/image";

async function getRegistrations() {
  const { firestore } = await initializeFirebase();
  const registrationsCollection = collection(firestore, "registrations");
  const q = query(registrationsCollection, orderBy("createdAt", "desc"));
  const querySnapshot = await getDocs(q);
  
  const registrations = querySnapshot.docs.map(doc => {
    const data = doc.data();
    // Firestore Timestamps need to be converted to a serializable format
    const createdAt = data.createdAt?.toDate ? data.createdAt.toDate().toISOString() : new Date().toISOString();
    const updatedAt = data.updatedAt?.toDate ? data.updatedAt.toDate().toISOString() : new Date().toISOString();

    return {
      id: doc.id,
      name: data.name,
      cpf: data.cpf,
      age: data.age,
      email: data.email,
      phone: data.phone,
      paymentMethod: data.paymentMethod,
      paymentP1: data.paymentP1,
      paymentP2: data.paymentP2,
      observations: data.observations,
      createdAt: createdAt,
      updatedAt: updatedAt,
    };
  }) as Registration[];
  
  return registrations;
}

const Dot = ({ style }: { style: React.CSSProperties }) => <span className="absolute h-1.5 w-1.5 rounded-full bg-primary/50" style={style} />;

const BackgroundArt = () => (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <Dot style={{ top: '10%', left: '15%' }} />
        <Dot style={{ top: '20%', left: '80%' }} />
        <Dot style={{ top: '5%', left: '92%' }} />
        <Dot style={{ top: '60%', left: '95%' }} />
        <Dot style={{ top: '85%', left: '88%' }} />
        <Dot style={{ top: '90%', left: '10%' }} />
        <Dot style={{ top: '40%', left: '5%' }} />
        <Dot style={{ top: '70%', left: '30%' }} />
    </div>
);

export default async function AdminPage() {
  const registrations = await getRegistrations();

  return (
    <div className="relative flex min-h-dvh w-full flex-col items-center bg-white p-4 sm:p-6 md:p-8 lg:p-12">
        <BackgroundArt />
      <div className="w-full max-w-screen-xl z-10">
        <header className="mb-8 flex items-center justify-between">
            <div>
                <h1 className="text-4xl font-bold text-primary">Painel de Inscrições</h1>
                <p className="text-muted-foreground">
                    Visualize e gerencie todas as inscrições para o evento.
                </p>
            </div>
            <SignOutButton>
              <Button variant="outline">
                <LogOut className="mr-2 h-4 w-4" />
                Sair
              </Button>
            </SignOutButton>
        </header>

        <main>
          <RegistrationsClient initialData={registrations} />
        </main>
      </div>
    </div>
  );
}

// Revalidate the page every 30 seconds to get fresh data
export const revalidate = 30;
