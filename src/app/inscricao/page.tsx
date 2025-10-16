"use client";

import { RegistrationForm } from "@/components/registration-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import {
  CalendarIcon,
  MapPinIcon,
  DollarSignIcon,
  BusIcon,
  UsersIcon,
  MailIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";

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


export default function InscricaoPage() {
  const logoImage = PlaceHolderImages.find((p) => p.id === "hero-image");

  const eventDetails = [
    {
      icon: CalendarIcon,
      label: "Horário",
      value: "22 de Novembro, das 07h às 19h",
    },
    {
      icon: MapPinIcon,
      label: "Local",
      value: "Chácara Amarilis - Rua Jorge Luiz Baggio, 96 - Jardim Aracatuba, Campina Grande do Sul",
    },
    { icon: DollarSignIcon, label: "Valor", value: "R$80,00" },
    { icon: BusIcon, label: "Transporte", value: "Ônibus (incluso no valor)" },
    { icon: UsersIcon, label: "Faixa Etária", value: "12 a 27 anos" },
    { icon: MailIcon, label: "Pagamento (PIX)", value: "mjbrnha@gmail.com" },
  ];

  return (
    <div className="relative flex flex-col min-h-dvh items-center justify-center bg-gray-100 dark:bg-gray-900 p-4 py-12 overflow-hidden">
       <BackgroundArt />
       <div className="z-10 w-full flex flex-col items-center">
        <div className="mb-8">
          <Link href="/">
            {logoImage && (
              <Image
                src={logoImage.imageUrl}
                alt="Sabadou"
                width={400}
                height={150}
                className="drop-shadow-lg"
              />
            )}
          </Link>
        </div>
        <Card className="w-full max-w-lg md:max-w-4xl xl:max-w-6xl">
          <CardHeader className="text-center">
            <CardTitle>Inscrição Sabadou</CardTitle>
            <CardDescription>
              Garanta sua vaga no nosso próximo encontro!
            </CardDescription>
          </CardHeader>
          <div className="px-6 pb-6">
              <div className="space-y-4 text-sm text-muted-foreground">
                  {eventDetails.map((detail, index) => (
                      <div key={index} className="flex items-start gap-3">
                          <detail.icon className="h-5 w-5 flex-shrink-0 text-primary mt-0.5" />
                          <div>
                              <span className="font-semibold text-foreground">{detail.label}:</span>{" "}
                              {detail.value}
                          </div>
                      </div>
                  ))}
              </div>
              <Separator className="my-6" />
          </div>

          <CardContent>
            <RegistrationForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
