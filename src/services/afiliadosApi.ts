import axios from "axios";
import type { CreateAfiliadoDto } from "../types";

export const getAllAfiliados = async () => {
  const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/all`);
  return data;
};

export const createAfiliado = async (afiliadoData: CreateAfiliadoDto) => {
  const { data } = await axios.post(import.meta.env.VITE_API_URL, afiliadoData);
  return data;
};

export const deleteAfiliado = async (id: number) => {
  const { data } = await axios.delete(`${import.meta.env.VITE_API_URL}/${id}`);
  return data;
};
