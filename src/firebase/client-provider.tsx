
'use client';
import { useEffect, useState, ReactNode } from 'react';
import { initializeFirebase } from '.';
import { FirebaseProvider } from './provider';
import type { FirebaseApp } from 'firebase/app';
import type { Auth } from 'firebase/auth';
import type { Firestore } from 'firebase/firestore';
import { UserProvider } from './auth/use-user';
import { Loader2 } from 'lucide-react';
import { FirebaseErrorListener } from '@/components/FirebaseErrorListener';

type FirebaseClientProviderProps = {
  children: ReactNode;
};

export function FirebaseClientProvider({
  children,
}: FirebaseClientProviderProps) {
  const [firebase, setFirebase] = useState<{
    app: FirebaseApp;
    auth: Auth;
    firestore: Firestore;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const init = async () => {
      try {
        const firebaseInstances = initializeFirebase();
        setFirebase(firebaseInstances);
      } catch (e: any) {
        console.error("Firebase initialization failed:", e);
        setError("Failed to initialize Firebase. Check console for details.");
      }
    };
    init();
  }, []);

  if (error) {
    return (
      <div className="flex h-screen w-screen flex-col items-center justify-center gap-4 text-center">
        <h2 className="text-xl font-semibold text-destructive">Error</h2>
        <p className="max-w-md text-muted-foreground">{error}</p>
      </div>
    )
  }


  if (!firebase) {
    return (
        <div className="flex h-screen w-screen items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
    );
  }

  return (
    <FirebaseProvider
      app={firebase.app}
      auth={firebase.auth}
      firestore={firebase.firestore}
    >
      <UserProvider>
        <FirebaseErrorListener />
        {children}
      </UserProvider>
    </FirebaseProvider>
  );
}
