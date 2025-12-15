"use client";

import * as React from "react";
import { ArrowDown, ArrowUp, ArrowUpDown, Briefcase, PlusCircle, Search, UserX } from "lucide-react";

import type { Alumnus } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription, DialogFooter } from "@/components/ui/dialog";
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
    const newId = (Math.max(...alumni.map(a => parseInt(a.id, 10))) + 1).toString().padStart(7, '0');
    setAlumni(prevAlumni => [...prevAlumni, { ...newAlumnus, id: newId }]);
    setIsFormOpen(false);
  };

  const uniqueMajors = React.useMemo(() => [...new Set(initialAlumni.map((a) => a.major))], [initialAlumni]);
  const uniqueEntryYears = React.useMemo(
    () => [...new Set(alumni.map((a) => a.entryYear))].sort((a, b) => b - a),
    [alumni]
  );
  const uniqueGradYears = React.useMemo(
    () => [...new Set(alumni.map((a) => a.graduationYear))].sort((a, b) => b - a),
    [alumni]
  );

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

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold tracking-tight">Direktori Alumni</h2>
        <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
          <DialogTrigger asChild>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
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
              entryYears={uniqueEntryYears}
              gradYears={uniqueGradYears}
              onCancel={() => setIsFormOpen(false)}
            />
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Filter Alumni</CardTitle>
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
              <p className="text-sm font-medium mb-2">Jurusan</p>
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
                  {uniqueEntryYears.map((year) => (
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
                  {uniqueGradYears.map((year) => (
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
                  <UserX className="mr-2 h-4 w-4" /> Tidak Bekerja
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Data Alumni</CardTitle>
          <CardDescription>{filteredAndSortedAlumni.length} alumni ditemukan</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[120px]">
                    <Button variant="ghost" onClick={() => requestSort("id")}>
                      NPM {getSortIcon("id")}
                    </Button>
                  </TableHead>
                  <TableHead>
                    <Button variant="ghost" onClick={() => requestSort("name")}>
                      Nama Alumni {getSortIcon("name")}
                    </Button>
                  </TableHead>
                  <TableHead>
                    <Button variant="ghost" onClick={() => requestSort("major")}>
                      Jurusan {getSortIcon("major")}
                    </Button>
                  </TableHead>
                  <TableHead className="text-center">
                    <Button variant="ghost" onClick={() => requestSort("entryYear")}>
                      Masuk {getSortIcon("entryYear")}
                    </Button>
                  </TableHead>
                  <TableHead className="text-center">
                    <Button variant="ghost" onClick={() => requestSort("graduationYear")}>
                      Tamat {getSortIcon("graduationYear")}
                    </Button>
                  </TableHead>
                  <TableHead className="text-right">Status Kerja</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAndSortedAlumni.length > 0 ? (
                  filteredAndSortedAlumni.map((alumnus) => (
                    <TableRow key={alumnus.id} className="transition-colors hover:bg-muted/50">
                      <TableCell className="font-code font-medium">{alumnus.id}</TableCell>
                      <TableCell>{alumnus.name}</TableCell>
                      <TableCell>{alumnus.major}</TableCell>
                      <TableCell className="text-center">{alumnus.entryYear}</TableCell>
                      <TableCell className="text-center">{alumnus.graduationYear}</TableCell>
                      <TableCell className="text-right">
                        <Badge variant={alumnus.isEmployed ? "default" : "secondary"} className="w-[100px] justify-center">
                          {alumnus.isEmployed ? "Bekerja" : "Tidak Bekerja"}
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
  );
}