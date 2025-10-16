import { RegistrationsClient } from "@/components/registrations-client";
import { firestore } from "@/firebase/server";
import type { Registration } from "@/lib/types";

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

async function getInitialRegistrations() {
  try {
    const registrationsCollection = firestore.collection("registrations").orderBy("createdAt", "desc");
    const snapshot = await registrationsCollection.get();

    if (snapshot.empty) {
        return [];
    }

    const regs = snapshot.docs.map(doc => {
      const data = doc.data();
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
        createdAt: data.createdAt.toDate().toISOString(),
        updatedAt: data.updatedAt.toDate().toISOString(),
      } as Registration;
    });

    return regs;
  } catch (error) {
    console.error("Failed to fetch initial registrations:", error);
    // Em caso de erro no servidor, retornamos um array vazio e o cliente tentará buscar.
    return [];
  }
}

export default async function AdminPage() {
  const initialRegistrations = await getInitialRegistrations();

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
        </header>

        <main>
          <RegistrationsClient initialData={initialRegistrations} />
        </main>
      </div>
    </div>
  );
}
