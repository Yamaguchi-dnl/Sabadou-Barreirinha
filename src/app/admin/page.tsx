
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/firebase/auth/use-user';
import { RegistrationsClient } from "@/components/registrations-client";
import { SignOutButton } from "@/components/sign-out-button";
import { Loader2 } from 'lucide-react';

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
  const { user, isLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    // Se o carregamento terminou e não há usuário, redireciona para o login.
    if (!isLoading && !user) {
      router.push('/login');
    }
  }, [user, isLoading, router]);

  // Enquanto o estado de autenticação está sendo verificado, mostra um loader.
  if (isLoading) {
    return (
      <div className="flex h-screen w-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  // Se houver um usuário, renderiza o painel de administração.
  if (user) {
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
              <SignOutButton />
          </header>

          <main>
            <RegistrationsClient initialData={[]} />
          </main>
        </div>
      </div>
    );
  }

  // Se não houver usuário e o carregamento terminou, não renderiza nada,
  // pois o useEffect já terá iniciado o redirecionamento.
  return null;
}
