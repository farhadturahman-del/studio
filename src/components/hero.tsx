import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "./ui/button";

export default function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-image');

  if (!heroImage) return null;

  return (
    <section className="relative h-[60vh] min-h-[400px] w-full text-white">
      <div className="absolute inset-0 bg-black/50 z-10" />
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
      <div className="relative z-20 flex h-full flex-col items-center justify-center text-center px-4">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight drop-shadow-lg">
          Kelola Data Alumni, Raih Masa Depan
        </h1>
        <p className="mt-4 max-w-2xl text-lg md:text-xl text-white/90 drop-shadow-md">
          AlumniTrack adalah solusi lengkap untuk melacak, menganalisis, dan memberdayakan jaringan alumni Anda dengan mudah dan efisien.
        </p>
        <Button size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90 transform transition-transform hover:scale-105">
          Mulai Sekarang
        </Button>
      </div>
    </section>
  );
}
