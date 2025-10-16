
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useAuth, useUser } from '@/firebase/auth/use-user';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Link from "next/link";
import { Alert, AlertDescription } from '@/components/ui/alert';
import ParticlesComponent from "@/components/ParticlesComponent";

export default function LoginPage() {
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  
  const [loginError, setLoginError] = useState<string | null>(null);

  const [loginLoading, setLoginLoading] = useState(false);

  const router = useRouter();
  const auth = useAuth();
  const { user, isLoading: isUserLoading } = useUser();
  const { toast } = useToast();
  const logoImage = PlaceHolderImages.find((p) => p.id === "hero-image");


  useEffect(() => {
    // Se o usuário já estiver logado, redirecione para o admin
    if (!isUserLoading && user) {
      router.push('/admin');
    }
  }, [user, isUserLoading, router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setLoginLoading(true);

    if (!auth) {
        setLoginError("Serviço de autenticação não disponível. Tente novamente mais tarde.");
        setLoginLoading(false);
        return;
    }

    try {
      await signInWithEmailAndPassword(auth, loginEmail, loginPassword);
      toast({
        title: 'Login bem-sucedido!',
        description: 'Redirecionando para o painel de controle...',
      });
      // O useEffect cuidará do redirecionamento
    } catch (err: any) {
      console.error("Firebase Login Error:", err);
      let errorMessage = 'Ocorreu um erro desconhecido. Tente novamente.';
      switch (err.code) {
        case 'auth/user-not-found':
        case 'auth/wrong-password':
        case 'auth/invalid-credential':
          errorMessage = 'E-mail ou senha inválidos. Verifique e tente novamente.';
          break;
        case 'auth/invalid-email':
          errorMessage = 'O formato do e-mail é inválido.';
          break;
        case 'auth/operation-not-allowed':
          errorMessage = 'O login por e-mail/senha não está ativado no Firebase. Por favor, ative-o no Console do Firebase em Authentication > Sign-in method.';
          break;
        case 'auth/api-key-not-valid':
             errorMessage = 'A chave de API do Firebase é inválida. Verifique a configuração do seu projeto.';
             break;
      }
      setLoginError(errorMessage);
    } finally {
      setLoginLoading(false);
    }
  };

  if (isUserLoading || user) {
    return (
        <div className="flex h-screen w-screen items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
    );
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-white p-4 overflow-hidden">
      <ParticlesComponent id="tsparticles-login" />
      <div className="z-10 flex flex-col items-center">
        <div className="mb-8">
            <Link href="/">
                {logoImage && (
                    <Image
                        src={logoImage.imageUrl}
                        alt="Sabadou"
                        width={300}
                        height={100}
                        className="drop-shadow-lg"
                    />
                )}
            </Link>
        </div>
        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle className="text-2xl">Login</CardTitle>
            <CardDescription>
              Entre com seu e-mail e senha para acessar o painel.
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleLogin}>
            <CardContent className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="login-email">Email</Label>
                <Input
                  id="login-email"
                  type="email"
                  placeholder="m@example.com"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  disabled={loginLoading}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="login-password">Senha</Label>
                <Input
                  id="login-password"
                  type="password"
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  disabled={loginLoading}
                />
              </div>
              {loginError && (
                <Alert variant="destructive">
                  <AlertDescription>{loginError}</AlertDescription>
                </Alert>
              )}
              <Button className="w-full" type="submit" disabled={loginLoading}>
                {loginLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Entrar
              </Button>
            </CardContent>
          </form>
        </Card>
      </div>
    </div>
  );
}
