import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createAfiliado } from "../services/afiliadosApi";
import type { CreateAfiliadoDto } from "../types";

import {
  Box,
  TextField,
  Button,
  Typography,
  CircularProgress,
  Alert,
  MenuItem,
} from "@mui/material";

const initialState: CreateAfiliadoDto = {
  nombre: "",
  apellido: "",
  telefono: "",
  documentoIdentidad: "",
  genero: "M",
  fechaNacimiento: "",
};

export const AfiliadoForm = () => {
  const [formData, setFormData] = useState<CreateAfiliadoDto>(initialState);

  const queryClient = useQueryClient();

  const { mutate, isError, isSuccess, isPending } = useMutation({
    mutationFn: createAfiliado,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["afiliados"] });
      setFormData(initialState);
    },
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev: CreateAfiliadoDto) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutate(formData);
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 2,
        width: 600,
        margin: "auto",
      }}
    >
      <Typography variant="h5" component="h2" textAlign="center">
        Registrar Nuevo Afiliado
      </Typography>

      <TextField
        label="Nombre"
        name="nombre"
        value={formData.nombre}
        onChange={handleChange}
        required
      />
      <TextField
        label="Apellido"
        name="apellido"
        value={formData.apellido}
        onChange={handleChange}
        required
      />
      <TextField
        label="Documento de Identidad"
        name="documentoIdentidad"
        value={formData.documentoIdentidad}
        onChange={handleChange}
        required
      />
      <TextField
        label="Teléfono"
        name="telefono"
        value={formData.telefono}
        onChange={handleChange}
        required
      />
      <TextField
        select
        label="Género"
        name="genero"
        value={formData.genero}
        onChange={handleChange}
      >
        <MenuItem value="M">Masculino</MenuItem>
        <MenuItem value="F">Femenino</MenuItem>
      </TextField>

      <TextField
        label="Fecha de Nacimiento"
        name="fechaNacimiento"
        type="date"
        value={formData.fechaNacimiento}
        onChange={handleChange}
        InputLabelProps={{ shrink: true }}
        required
        sx={{ color: "text.secondary" }}
      />

      <Button
        type="submit"
        variant="contained"
        color="primary"
        disabled={isPending}
      >
        {isPending ? <CircularProgress size={24} /> : "Registrar"}
      </Button>

      {isSuccess && (
        <Alert severity="success">¡Afiliado registrado con éxito!</Alert>
      )}
      {isError && (
        <Alert severity="error">Error al registrar: {"Ocurrió un error"}</Alert>
      )}
    </Box>
  );
};
