import AlumniDirectory from "@/components/alumni-directory";
import Header from "@/components/header";
import Hero from "@/components/hero";
import { alumni } from "@/lib/alumni-data";

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <div className="container mx-auto px-4 md:px-6 py-8">
          <AlumniDirectory alumni={alumni} />
        </div>
      </main>
    </div>
  );
}
