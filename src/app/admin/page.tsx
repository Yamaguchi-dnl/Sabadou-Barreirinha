
'use client';

import { RegistrationsClient } from "@/components/registrations-client";
import { SignOutButton } from "@/components/sign-out-button";
import ParticlesComponent from "@/components/ParticlesComponent";


export default function AdminPage() {
    return (
      <div className="relative flex min-h-dvh w-full flex-col items-center bg-white p-4 sm:p-6 md:p-8 lg:p-12 overflow-hidden">
        <ParticlesComponent id="tsparticles-admin" />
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
