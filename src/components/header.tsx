import { GraduationCap } from 'lucide-react';
import Link from 'next/link';
import { Button } from './ui/button';

export default function Header() {
  return (
    <header className="absolute top-0 z-40 w-full bg-transparent">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
            <Link
                href="#"
                className="flex items-center gap-2"
            >
                <GraduationCap className="h-7 w-7 text-primary" />
                <h1 className="text-2xl font-bold tracking-tight text-white">AlumniTrack</h1>
            </Link>
            <nav className="hidden items-center gap-4 md:flex">
                <Link href="#" className="text-sm font-medium text-white/80 transition-colors hover:text-white">Fitur</Link>
                <Link href="#" className="text-sm font-medium text-white/80 transition-colors hover:text-white">Harga</Link>
                <Link href="#" className="text-sm font-medium text-white/80 transition-colors hover:text-white">Tentang</Link>
            </nav>
            <Button variant="secondary">Hubungi Kami</Button>
        </div>
    </header>
  );
}
