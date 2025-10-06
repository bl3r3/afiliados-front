export interface Afiliado {
  id: string;
  nombreCompleto: string;
  documentoIdentidad: string;
  edad: number;
  cuotaAnual: number;
}

export interface CreateAfiliadoDto {
  nombre: string;
  apellido: string;
  telefono: string;
  documentoIdentidad: string;
  genero: "M" | "F";
  fechaNacimiento: string;
}

export interface Totals {
  totalAfiliados: number;
  totalCuotas: number;
}
