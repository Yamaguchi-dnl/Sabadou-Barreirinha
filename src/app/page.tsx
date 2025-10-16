
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Link from "next/link";

const Header = () => {
    return (
        <header className="absolute top-0 left-0 right-0 z-20 bg-transparent py-4 px-4 sm:px-6 lg:px-8">
            <div className="container mx-auto flex justify-between items-center">
            <div className="flex items-center gap-3">
               
            </div>
            </div>
        </header>
    );
};

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'logo-image');
  const logoImage = PlaceHolderImages.find(p => p.id === 'hero-image');

  return (
    <div className="flex flex-col min-h-dvh bg-background text-foreground">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-screen flex items-center justify-center text-center text-white overflow-hidden">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover lg:object-bottom animate-fade-in-down"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/40 to-transparent" />
          <div className="relative z-10 p-4 max-w-4xl">
            {logoImage && (
              <div className="mb-4 animate-fade-in-left flex justify-center">
                <Image 
                  src={logoImage.imageUrl}
                  alt="Sabadou"
                  width={400}
                  height={150}
                  className="drop-shadow-lg transition-transform duration-300 hover:scale-105"
                  priority
                />
              </div>
            )}
            <div className="animate-fade-in-right">
              <Button asChild size="lg" className="text-lg px-8 py-6 rounded-full shadow-lg transform hover:scale-105 transition-transform duration-300">
                <Link href="/inscricao">Inscreva-se Agora</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
