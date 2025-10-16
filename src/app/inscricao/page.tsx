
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
import React, { useRef, useEffect } from 'react';

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
};

const InteractiveBackground: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const mouse = useRef({ x: -100, y: -100 });

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;
        let particles: Particle[] = [];

        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            createParticles();
        };

        const createParticles = () => {
            particles = [];
            const particleCount = Math.floor((canvas.width * canvas.height) / 20000);
            for (let i = 0; i < particleCount; i++) {
                particles.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    vx: (Math.random() - 0.5) * 0.5,
                    vy: (Math.random() - 0.5) * 0.5,
                    radius: Math.random() * 1.5 + 0.5,
                });
            }
        };

        const handleMouseMove = (event: MouseEvent) => {
            mouse.current = { x: event.clientX, y: event.clientY };
        };

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Define a cor das partículas para a cor primária do site (vermelho)
            ctx.fillStyle = 'hsla(var(--primary) / 0.5)';

            particles.forEach(p => {
                // Movement
                p.x += p.vx;
                p.y += p.vy;

                // Wall collision
                if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
                if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

                // Mouse interaction
                const dx = p.x - mouse.current.x;
                const dy = p.y - mouse.current.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 100) { // Interaction radius
                    const force = (100 - dist) / 100;
                    p.x += (dx / dist) * force * 2;
                    p.y += (dy / dist) * force * 2;
                }

                // Desenha a partícula como um círculo perfeito
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fill();
            });

            animationFrameId = requestAnimationFrame(animate);
        };

        window.addEventListener('resize', resizeCanvas);
        window.addEventListener('mousemove', handleMouseMove);
        
        resizeCanvas();
        animate();

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            window.removeEventListener('mousemove', handleMouseMove);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return <canvas ref={canvasRef} className="absolute inset-0 z-0 w-full h-full pointer-events-auto" />;
};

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
       <InteractiveBackground />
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
