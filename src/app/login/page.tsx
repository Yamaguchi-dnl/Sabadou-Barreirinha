
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function LoginPage() {
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [signUpEmail, setSignUpEmail] = useState('');
  const [signUpPassword, setSignUpPassword] = useState('');
  
  const [loginError, setLoginError] = useState<string | null>(null);
  const [signUpError, setSignUpError] = useState<string | null>(null);

  const [loginLoading, setLoginLoading] = useState(false);
  const [signUpLoading, setSignUpLoading] = useState(false);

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

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setSignUpError(null);
    setSignUpLoading(true);

    if (!auth) {
        setSignUpError("Serviço de autenticação não disponível. Tente novamente mais tarde.");
        setSignUpLoading(false);
        return;
    }

    try {
      await createUserWithEmailAndPassword(auth, signUpEmail, signUpPassword);
      toast({
        title: 'Conta criada com sucesso!',
        description: 'Você já pode fazer o login.',
      });
       // O useEffect cuidará do redirecionamento após o estado de auth mudar
    } catch (err: any) {
        console.error("Firebase SignUp Error:", err);
        let errorMessage = 'Ocorreu um erro desconhecido. Tente novamente.';
        switch (err.code) {
            case 'auth/email-already-in-use':
                errorMessage = 'Este e-mail já está sendo utilizado por outra conta.';
                break;
            case 'auth/invalid-email':
                errorMessage = 'O formato do e-mail é inválido.';
                break;
            case 'auth/weak-password':
                errorMessage = 'A senha é muito fraca. Ela deve ter pelo menos 6 caracteres.';
                break;
            case 'auth/operation-not-allowed':
                errorMessage = 'O login por e-mail/senha não está ativado no Firebase. Por favor, ative-o no Console do Firebase em Authentication > Sign-in method.';
                break;
            case 'auth/api-key-not-valid':
                errorMessage = 'A chave de API do Firebase é inválida. Verifique a configuração do seu projeto.';
                break;
        }
        setSignUpError(errorMessage);
    } finally {
        setSignUpLoading(false);
    }
  };

  // Enquanto o estado do usuário está sendo verificado, ou se o usuário já está logado, mostre o loader.
  // O useEffect tratará o redirecionamento.
  if (isUserLoading || user) {
    return (
        <div className="flex h-screen w-screen items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
    );
  }

  // Apenas renderiza o formulário se o usuário não estiver logado e a verificação inicial estiver completa.
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100 dark:bg-gray-900 p-4">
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
          <Tabs defaultValue="login">
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="login">Entrar</TabsTrigger>
                <TabsTrigger value="signup">Criar Conta</TabsTrigger>
            </TabsList>
            <TabsContent value="login">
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
            </TabsContent>
            <TabsContent value="signup">
                <CardHeader>
                    <CardTitle className="text-2xl">Criar Conta</CardTitle>
                    <CardDescription>
                        Crie uma nova conta para gerenciar as inscrições.
                    </CardDescription>
                </CardHeader>
                 <form onSubmit={handleSignUp}>
                    <CardContent className="grid gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="signup-email">Email</Label>
                            <Input
                                id="signup-email"
                                type="email"
                                placeholder="seu@email.com"
                                required
                                value={signUpEmail}
                                onChange={(e) => setSignUpEmail(e.target.value)}
                                disabled={signUpLoading}
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="signup-password">Senha</Label>
                            <Input
                                id="signup-password"
                                type="password"
                                required
                                placeholder="Mínimo 6 caracteres"
                                value={signUpPassword}
                                onChange={(e) => setSignUpPassword(e.target.value)}
                                disabled={signUpLoading}
                            />
                        </div>
                        {signUpError && (
                            <Alert variant="destructive">
                                <AlertDescription>{signUpError}</AlertDescription>
                            </Alert>
                        )}
                         <Button className="w-full" type="submit" disabled={signUpLoading}>
                            {signUpLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Criar Conta
                        </Button>
                    </CardContent>
                </form>
            </TabsContent>
          </Tabs>
      </Card>
    </div>
  );
}
