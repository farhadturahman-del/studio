export type Major =
  | 'Teknik Informatika'
  | 'Sistem Informasi'
  | 'Desain Komunikasi Visual'
  | 'Manajemen'
  | 'Akuntansi';

export interface Alumnus {
  id: string; // NPM
  name: string;
  major: Major;
  entryYear: number;
  graduationYear: number;
  isEmployed: boolean;
}
