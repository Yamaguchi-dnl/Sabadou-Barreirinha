"use client";

import { RegistrationForm } from "@/components/registration-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import Link from "next/link";

export default function InscricaoPage() {
  const logoImage = PlaceHolderImages.find(p => p.id === 'logo-image');
  
  return (
    <div className="flex flex-col min-h-dvh items-center justify-center bg-gray-100 dark:bg-gray-900 p-4">
      <div className="absolute top-8">
        <Link href="/">
            {logoImage && (
                <Image 
                  src={logoImage.imageUrl}
                  alt="Sabadou"
                  width={200}
                  height={75}
                  className="drop-shadow-lg"
                />
            )}
        </Link>
      </div>
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle>Formulário de Inscrição</CardTitle>
          <CardDescription>
            Preencha seus dados para garantir sua vaga no Sabadou.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <RegistrationForm />
        </CardContent>
      </Card>
    </div>
  );
}
