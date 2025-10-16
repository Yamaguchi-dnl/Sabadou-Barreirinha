import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { RegistrationForm } from "@/components/registration-form";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Calendar, Church, MapPin, Users } from "lucide-react";

const Header = () => {
    const logoImage = PlaceHolderImages.find(p => p.id === 'hero-image');
    return (
        <header className="absolute top-0 left-0 right-0 z-20 bg-transparent py-4 px-4 sm:px-6 lg:px-8">
            <div className="container mx-auto flex justify-between items-center">
            <div className="flex items-center gap-3">
                {logoImage && (
                <Image 
                    src={logoImage.imageUrl}
                    alt="Sabadou Logo"
                    width={180}
                    height={60}
                    className="drop-shadow-md"
                />
                )}
            </div>
            </div>
        </header>
    );
};

const Footer = () => (
    <footer className="bg-muted text-muted-foreground py-8">
        <div className="container mx-auto text-center">
            <p className="text-sm">&copy; {new Date().getFullYear()} Sabadou. Todos os direitos reservados.</p>
        </div>
    </footer>
);

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-image');
  const logoImage = PlaceHolderImages.find(p => p.id === 'hero-image');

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
            {logoImage && (
              <div className="mb-4 animate-fade-in-down flex justify-center">
                <Image 
                  src={logoImage.imageUrl}
                  alt="Sabadou"
                  width={400}
                  height={150}
                  className="drop-shadow-lg"
                />
              </div>
            )}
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
      </main>
      <Footer />
    </div>
  );
}
