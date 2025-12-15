import AlumniDirectory from "@/components/alumni-directory";
import Header from "@/components/header";
import { alumni } from "@/lib/alumni-data";

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <AlumniDirectory alumni={alumni} />
      </main>
    </div>
  );
}
