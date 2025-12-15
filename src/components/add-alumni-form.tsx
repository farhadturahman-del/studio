"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import type { Alumnus, Major } from "@/lib/types";

const formSchema = z.object({
  name: z.string().min(2, { message: "Nama harus memiliki minimal 2 karakter." }),
  major: z.string({ required_error: "Jurusan harus dipilih." }),
  entryYear: z.coerce.number().min(1900).max(new Date().getFullYear()),
  graduationYear: z.coerce.number().min(1900).max(new Date().getFullYear() + 7),
  isEmployed: z.enum(["true", "false"], { required_error: "Status pekerjaan harus dipilih." }),
}).refine(data => data.graduationYear >= data.entryYear, {
  message: "Tahun tamat tidak boleh sebelum tahun masuk.",
  path: ["graduationYear"],
});

type AddAlumniFormProps = {
  onAddAlumnus: (alumnus: Omit<Alumnus, 'id'>) => void;
  onCancel: () => void;
  majors: string[];
  entryYears: number[];
  gradYears: number[];
};

export function AddAlumniForm({ onAddAlumnus, onCancel, majors, entryYears, gradYears }: AddAlumniFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    onAddAlumnus({
      ...values,
      major: values.major as Major,
      isEmployed: values.isEmployed === "true",
    });
    form.reset();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 py-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nama Lengkap</FormLabel>
              <FormControl>
                <Input placeholder="Contoh: Budi Santoso" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="major"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Jurusan</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih Jurusan" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {majors.map((major) => (
                    <SelectItem key={major} value={major}>{major}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-2 gap-4">
            <FormField
            control={form.control}
            name="entryYear"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Tahun Masuk</FormLabel>
                 <Select onValueChange={(value) => field.onChange(parseInt(value,10))} >
                    <FormControl>
                    <SelectTrigger>
                        <SelectValue placeholder="Pilih Tahun" />
                    </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                        {[...entryYears, new Date().getFullYear() + 1].sort((a,b) => b-a).map((year) => (
                            <SelectItem key={year} value={String(year)}>{year}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="graduationYear"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Tahun Tamat</FormLabel>
                <Select onValueChange={(value) => field.onChange(parseInt(value,10))} >
                    <FormControl>
                    <SelectTrigger>
                        <SelectValue placeholder="Pilih Tahun" />
                    </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                        {[...gradYears, new Date().getFullYear() + 1].sort((a,b) => b-a).map((year) => (
                            <SelectItem key={year} value={String(year)}>{year}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                <FormMessage />
                </FormItem>
            )}
            />
        </div>
        <FormField
          control={form.control}
          name="isEmployed"
          render={({ field }) => (
            <FormItem className="space-y-3">
              <FormLabel>Status Pekerjaan</FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="flex space-x-4"
                >
                  <FormItem className="flex items-center space-x-2 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="true" />
                    </FormControl>
                    <FormLabel className="font-normal">Bekerja</FormLabel>
                  </FormItem>
                  <FormItem className="flex items-center space-x-2 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="false" />
                    </FormControl>
                    <FormLabel className="font-normal">Belum Bekerja</FormLabel>
                  </FormItem>
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={onCancel}>Batal</Button>
            <Button type="submit">Simpan</Button>
        </div>
      </form>
    </Form>
  );
}
