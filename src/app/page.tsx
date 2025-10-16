import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { RegistrationForm } from "@/components/registration-form";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Calendar, Church, MapPin, Users } from "lucide-react";

const Header = () => (
  <header className="absolute top-0 left-0 right-0 z-20 bg-transparent py-4 px-4 sm:px-6 lg:px-8">
    <div className="container mx-auto flex justify-between items-center">
      <div className="flex items-center gap-3">
        <Church className="w-8 h-8 text-primary-foreground drop-shadow-md" />
        <span className="text-xl font-bold text-primary-foreground font-headline drop-shadow-md">Sabadou Inscrições</span>
      </div>
    </div>
  </header>
);

const Footer = () => (
    <footer className="bg-muted text-muted-foreground py-8">
        <div className="container mx-auto text-center">
            <p className="text-sm">&copy; {new Date().getFullYear()} Sabadou. Todos os direitos reservados.</p>
        </div>
    </footer>
);

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-image');

  return (
    <div className="flex flex-col min-h-dvh bg-background text-foreground">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center text-center text-white">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/40 to-transparent" />
          <div className="relative z-10 p-4 max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-bold font-headline mb-4 drop-shadow-lg animate-fade-in-down">Sabadou</h1>
            <p className="max-w-2xl mx-auto text-lg md:text-xl mb-8 drop-shadow-md animate-fade-in-up">
              Junte-se a nós para uma noite inesquecível de adoração, comunidade e celebração. Um evento para renovar sua fé e conectar-se com outros jovens.
            </p>
            <Dialog>
              <DialogTrigger asChild>
                <Button size="lg" className="text-lg px-8 py-6 rounded-full shadow-lg transform hover:scale-105 transition-transform">
                  Inscreva-se Agora
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Formulário de Inscrição</DialogTitle>
                  <DialogDescription>
                    Preencha seus dados para garantir sua vaga no Sabadou.
                  </DialogDescription>
                </DialogHeader>
                <RegistrationForm />
              </DialogContent>
            </Dialog>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">O que esperar do Sabadou?</h2>
              <p className="text-muted-foreground text-lg">
                Uma experiência completa pensada para abençoar a sua vida.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center p-6 bg-card rounded-xl shadow-sm border transform hover:-translate-y-2 transition-transform duration-300">
                <div className="inline-block p-4 bg-primary/10 rounded-full mb-4">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Comunidade</h3>
                <p className="text-muted-foreground">Conecte-se com pessoas que compartilham da mesma fé e propósito.</p>
              </div>
              <div className="text-center p-6 bg-card rounded-xl shadow-sm border transform hover:-translate-y-2 transition-transform duration-300">
                <div className="inline-block p-4 bg-primary/10 rounded-full mb-4">
                  <Church className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Adoração</h3>
                <p className="text-muted-foreground">Um tempo poderoso de louvor e adoração com uma banda incrível.</p>
              </div>
              <div className="text-center p-6 bg-card rounded-xl shadow-sm border transform hover:-translate-y-2 transition-transform duration-300">
                <div className="inline-block p-4 bg-primary/10 rounded-full mb-4">
                  <Calendar className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Programação Especial</h3>
                <p className="text-muted-foreground">Palestras, dinâmicas e momentos que irão impactar sua vida.</p>
              </div>
              <div className="text-center p-6 bg-card rounded-xl shadow-sm border transform hover:-translate-y-2 transition-transform duration-300">
                <div className="inline-block p-4 bg-primary/10 rounded-full mb-4">
                  <MapPin className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Localização Central</h3>
                <p className="text-muted-foreground">Fácil acesso e uma estrutura preparada para te receber.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
