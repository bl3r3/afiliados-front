import { useQuery } from "@tanstack/react-query";
import { getAllAfiliados } from "../services/afiliadosApi";

export const useAfiliados = () => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["afiliados"],
    queryFn: () => {
      return getAllAfiliados();
    },
    placeholderData: (previousData) => previousData,
  });

  return {
    afiliados: data,
    isLoading,
    isError,
    error,
  };
};
