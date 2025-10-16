
'use client';

import { useRouter } from 'next/navigation';
import { signOut } from 'firebase/auth';
import { useAuth } from '@/firebase/auth/use-user';
import { Button } from './ui/button';
import { LogOut } from 'lucide-react';

export function SignOutButton() {
  const router = useRouter();
  const auth = useAuth();

  const handleSignOut = async () => {
    if (auth) {
      await signOut(auth);
      // Após o logout, o hook useUser na página de admin irá detectar a ausência do usuário
      // e redirecionar para a página de login.
      router.push('/login');
    }
  };

  return (
    <Button variant="outline" onClick={handleSignOut}>
      <LogOut className="mr-2 h-4 w-4" />
      Sair
    </Button>
  );
}
