
import { RegistrationsClient } from "@/components/registrations-client";
import { SignOutButton } from "@/components/auth-buttons";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";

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

export default function AdminPage() {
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
          {/* O RegistrationsClient agora busca seus próprios dados no lado do cliente */}
          <RegistrationsClient />
        </main>
      </div>
    </div>
  );
}
