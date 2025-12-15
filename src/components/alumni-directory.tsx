"use client";

import * as React from "react";
import { ArrowDown, ArrowUp, ArrowUpDown, Briefcase, PlusCircle, Search, UserX, Users, GraduationCap, Building } from "lucide-react";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";


import type { Alumnus } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { AddAlumniForm } from "@/components/add-alumni-form";

type SortKey = keyof Alumnus;
type SortDirection = "ascending" | "descending";

export default function AlumniDirectory({ alumni: initialAlumni }: { alumni: Alumnus[] }) {
  const [alumni, setAlumni] = React.useState<Alumnus[]>(initialAlumni);
  const [searchTerm, setSearchTerm] = React.useState("");
  const [major, setMajor] = React.useState("all");
  const [entryYear, setEntryYear] = React.useState("all");
  const [gradYear, setGradYear] = React.useState("all");
  const [employmentStatus, setEmploymentStatus] = React.useState<"all" | "employed" | "unemployed">("all");
  const [sortConfig, setSortConfig] = React.useState<{ key: SortKey; direction: SortDirection } | null>({
    key: "name",
    direction: "ascending",
  });
  const [isFormOpen, setIsFormOpen] = React.useState(false);


  const handleAddAlumnus = (newAlumnus: Omit<Alumnus, 'id'>) => {
    const newId = (Math.max(0, ...alumni.map(a => parseInt(a.id, 10))) + 1).toString().padStart(7, '0');
    setAlumni(prevAlumni => [{ ...newAlumnus, id: newId }, ...prevAlumni]);
    setIsFormOpen(false);
  };

  const uniqueMajors = React.useMemo(() => [...new Set(initialAlumni.map((a) => a.major))], [initialAlumni]);
  
  const allEntryYears = React.useMemo(() => {
    const years = new Set(alumni.map((a) => a.entryYear));
    const currentYear = new Date().getFullYear();
    for (let i = 0; i < 10; i++) {
        years.add(currentYear - i);
    }
    return Array.from(years).sort((a,b) => b-a);
  }, [alumni]);

  const allGradYears = React.useMemo(() => {
    const years = new Set(alumni.map((a) => a.graduationYear));
    const currentYear = new Date().getFullYear();
    for (let i = -1; i < 10; i++) {
        years.add(currentYear - i);
    }
    return Array.from(years).sort((a,b) => b-a);
  }, [alumni]);

  
  const latestGradYear = React.useMemo(() => Math.max(...alumni.map(a => a.graduationYear)), [alumni]);

  const resetFilters = () => {
    setSearchTerm("");
    setMajor("all");
    setEntryYear("all");
    setGradYear("all");
    setEmploymentStatus("all");
  }

  const requestSort = (key: SortKey) => {
    let direction: SortDirection = "ascending";
    if (sortConfig && sortConfig.key === key && sortConfig.direction === "ascending") {
      direction = "descending";
    }
    setSortConfig({ key, direction });
  };

  const getSortIcon = (key: SortKey) => {
    if (sortConfig?.key !== key) {
      return <ArrowUpDown className="ml-2 h-4 w-4 opacity-50" />;
    }
    return sortConfig.direction === "ascending" ? (
      <ArrowUp className="ml-2 h-4 w-4" />
    ) : (
      <ArrowDown className="ml-2 h-4 w-4" />
    );
  };

  const filteredAndSortedAlumni = React.useMemo(() => {
    let filtered = alumni.filter((a) => {
      const searchMatch =
        searchTerm.trim() === "" ||
        a.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.id.includes(searchTerm);
      const majorMatch = major === "all" || a.major === major;
      const entryYearMatch = entryYear === "all" || a.entryYear === parseInt(entryYear, 10);
      const gradYearMatch = gradYear === "all" || a.graduationYear === parseInt(gradYear, 10);
      const employmentMatch =
        employmentStatus === "all" ||
        (employmentStatus === "employed" && a.isEmployed) ||
        (employmentStatus === "unemployed" && !a.isEmployed);

      return searchMatch && majorMatch && entryYearMatch && gradYearMatch && employmentMatch;
    });

    if (sortConfig !== null) {
      filtered.sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];
        if (aValue < bValue) {
          return sortConfig.direction === "ascending" ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === "ascending" ? 1 : -1;
        }
        return 0;
      });
    }

    return filtered;
  }, [alumni, searchTerm, major, entryYear, gradYear, employmentStatus, sortConfig]);

  const majorDistribution = React.useMemo(() => {
    const counts: { [key: string]: number } = {};
    uniqueMajors.forEach(m => counts[m] = 0);
    alumni.forEach(a => {
        if(counts[a.major] !== undefined) {
            counts[a.major]++;
        }
    });
    return Object.keys(counts).map(m => ({ name: m, value: counts[m]}));
  }, [alumni, uniqueMajors]);


  return (
    <div className="space-y-8">
       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="transform transition-transform hover:-translate-y-1 hover:shadow-2xl cursor-pointer" onClick={resetFilters}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Alumni</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{alumni.length}</div>
            <p className="text-xs text-muted-foreground">alumni terdaftar</p>
          </CardContent>
        </Card>
        <Card className="transform transition-transform hover:-translate-y-1 hover:shadow-2xl cursor-pointer" onClick={() => { resetFilters(); setEmploymentStatus("employed"); }}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sudah Bekerja</CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{alumni.filter(a => a.isEmployed).length}</div>
            <p className="text-xs text-muted-foreground">lulusan telah mendapat pekerjaan</p>
          </CardContent>
        </Card>
        <Card className="transform transition-transform hover:-translate-y-1 hover:shadow-2xl">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Jumlah Jurusan</CardTitle>
            <GraduationCap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{uniqueMajors.length}</div>
            <p className="text-xs text-muted-foreground">jurusan yang tersedia</p>
          </CardContent>
        </Card>
         <Card className="transform transition-transform hover:-translate-y-1 hover:shadow-2xl cursor-pointer" onClick={() => { resetFilters(); setGradYear(String(latestGradYear)); }}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Lulusan Terbaru</CardTitle>
            <Building className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{latestGradYear}</div>
            <p className="text-xs text-muted-foreground">angkatan lulusan termuda</p>
          </CardContent>
        </Card>
      </div>

    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <Card className="lg:col-span-1 shadow-xl">
            <CardHeader>
            <CardTitle>Distribusi Jurusan</CardTitle>
            <CardDescription>Persebaran jumlah alumni per jurusan.</CardDescription>
            </CardHeader>
            <CardContent className="pl-2">
                <ResponsiveContainer width="100%" height={350}>
                    <BarChart data={majorDistribution} layout="vertical">
                        <XAxis type="number" hide />
                        <YAxis 
                            dataKey="name" 
                            type="category" 
                            width={120} 
                            tickLine={false} 
                            axisLine={false}
                            fontSize={12}
                            />
                        <Tooltip 
                            cursor={{ fill: 'hsl(var(--accent) / 0.2)'}}
                            contentStyle={{ 
                                background: 'hsl(var(--background))',
                                borderRadius: 'var(--radius)',
                                border: '1px solid hsl(var(--border))'
                            }}
                        />
                        <Bar dataKey="value" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} barSize={20} />
                    </BarChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>


        <div className="lg:col-span-2 space-y-6">
            <Card className="shadow-xl">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Filter & Pencarian</CardTitle>
                      <CardDescription>Persempit pencarian Anda dengan filter di bawah ini.</CardDescription>
                    </div>
                    <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
                      <DialogTrigger asChild>
                        <Button className="shadow-md">
                          <PlusCircle className="mr-2 h-5 w-5" />
                          Tambah Alumni
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                          <DialogTitle>Tambah Data Alumni Baru</DialogTitle>
                          <DialogDescription>
                            Isi formulir di bawah ini untuk menambahkan alumni baru ke dalam sistem.
                          </DialogDescription>
                        </DialogHeader>
                        <AddAlumniForm 
                          onAddAlumnus={handleAddAlumnus} 
                          majors={uniqueMajors} 
                          entryYears={allEntryYears}
                          gradYears={allGradYears}
                          onCancel={() => setIsFormOpen(false)}
                        />
                      </DialogContent>
                    </Dialog>
                  </div>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                <div className="relative w-full">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                    placeholder="Cari berdasarkan nama atau NPM..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10"
                    />
                </div>
                <div className="space-y-4">
                    <div>
                    <p className="text-sm font-medium mb-2 text-muted-foreground">Filter Cepat</p>
                    <div className="flex flex-wrap gap-2">
                        <Button variant={major === "all" ? "default" : "outline"} onClick={() => setMajor("all")} size="sm">
                        Semua Jurusan
                        </Button>
                        {uniqueMajors.map((m) => (
                        <Button
                            key={m}
                            variant={major === m ? "default" : "outline"}
                            onClick={() => setMajor(major === m ? "all" : m)}
                            size="sm"
                        >
                            {m}
                        </Button>
                        ))}
                    </div>
                    </div>
                    <Separator />
                    <div className="flex flex-col flex-wrap items-center gap-4 sm:flex-row">
                    <Select value={entryYear} onValueChange={setEntryYear}>
                        <SelectTrigger className="w-full flex-1 min-w-[150px]">
                        <SelectValue placeholder="Tahun Masuk" />
                        </SelectTrigger>
                        <SelectContent>
                        <SelectItem value="all">Semua Tahun Masuk</SelectItem>
                        {allEntryYears.map((year) => (
                            <SelectItem key={year} value={String(year)}>
                            {year}
                            </SelectItem>
                        ))}
                        </SelectContent>
                    </Select>

                    <Select value={gradYear} onValueChange={setGradYear}>
                        <SelectTrigger className="w-full flex-1 min-w-[150px]">
                        <SelectValue placeholder="Tahun Tamat" />
                        </SelectTrigger>
                        <SelectContent>
                        <SelectItem value="all">Semua Tahun Tamat</SelectItem>
                        {allGradYears.map((year) => (
                            <SelectItem key={year} value={String(year)}>
                            {year}
                            </SelectItem>
                        ))}
                        </SelectContent>
                    </Select>

                    <div className="flex w-full gap-2 sm:w-auto">
                        <Button
                        variant={employmentStatus === "employed" ? "default" : "outline"}
                        onClick={() => setEmploymentStatus(employmentStatus === "employed" ? "all" : "employed")}
                        className="flex-1"
                        >
                        <Briefcase className="mr-2 h-4 w-4" /> Bekerja
                        </Button>
                        <Button
                        variant={employmentStatus === "unemployed" ? "default" : "outline"}
                        onClick={() => setEmploymentStatus(employmentStatus === "unemployed" ? "all" : "unemployed")}
                        className="flex-1"
                        >
                        <UserX className="mr-2 h-4 w-4" /> Belum Bekerja
                        </Button>
                    </div>
                    </div>
                </div>
                </CardContent>
            </Card>

            <Card className="shadow-xl">
                <CardHeader>
                <CardTitle>Direktori Alumni</CardTitle>
                <CardDescription>{filteredAndSortedAlumni.length} alumni ditemukan.</CardDescription>
                </CardHeader>
                <CardContent>
                <div className="overflow-x-auto rounded-lg border">
                    <Table>
                    <TableHeader>
                        <TableRow className="bg-muted/50 hover:bg-muted/50">
                        <TableHead>
                            <Button variant="ghost" onClick={() => requestSort("name")} className="px-2">
                            Nama Alumni {getSortIcon("name")}
                            </Button>
                        </TableHead>
                        <TableHead>
                            <Button variant="ghost" onClick={() => requestSort("major")} className="px-2">
                            Jurusan {getSortIcon("major")}
                            </Button>
                        </TableHead>
                        <TableHead className="text-center">
                            <Button variant="ghost" onClick={() => requestSort("graduationYear")} className="px-2">
                            Tamat {getSortIcon("graduationYear")}
                            </Button>
                        </TableHead>
                        <TableHead className="text-right pr-4">Status</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredAndSortedAlumni.length > 0 ? (
                        filteredAndSortedAlumni.map((alumnus) => (
                            <TableRow key={alumnus.id} className="transition-colors hover:bg-muted/50">
                            <TableCell className="font-medium">
                                <div className="font-bold">{alumnus.name}</div>
                                <div className="text-xs text-muted-foreground">{alumnus.id}</div>
                            </TableCell>
                            <TableCell>{alumnus.major}</TableCell>
                            <TableCell className="text-center">{alumnus.graduationYear}</TableCell>
                            <TableCell className="text-right pr-4">
                                <Badge variant={alumnus.isEmployed ? "default" : "secondary"} className="w-[105px] justify-center">
                                {alumnus.isEmployed ? "Bekerja" : "Belum Bekerja"}
                                </Badge>
                            </TableCell>
                            </TableRow>
                        ))
                        ) : (
                        <TableRow>
                            <TableCell colSpan={6} className="h-24 text-center">
                            Tidak ada data alumni yang cocok dengan kriteria.
                            </TableCell>
                        </TableRow>
                        )}
                    </TableBody>
                    </Table>
                </div>
                </CardContent>
            </Card>
        </div>
    </div>
    </div>
  );
}

    