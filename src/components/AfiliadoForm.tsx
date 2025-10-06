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

type FormErrors = Partial<Record<keyof CreateAfiliadoDto, string>>;

export const AfiliadoForm = () => {
  const [formData, setFormData] = useState<CreateAfiliadoDto>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});

  const queryClient = useQueryClient();

  const { mutate, isError, isSuccess, isPending } = useMutation({
    mutationFn: createAfiliado,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["afiliados"] });
      setFormData(initialState);
    },
  });

  const validate = (): FormErrors => {
    const newErrors: FormErrors = {};
    if (!formData.nombre.trim()) newErrors.nombre = "El nombre es requerido.";
    if (!formData.apellido.trim())
      newErrors.apellido = "El apellido es requerido.";
    if (!formData.documentoIdentidad.trim()) {
      newErrors.documentoIdentidad = "El documento es requerido.";
    } else if (!/^[A-Za-z]\d+$/.test(formData.documentoIdentidad)) {
      newErrors.documentoIdentidad =
        "El formato debe ser una letra seguida de números (ej: V123456).";
    }
    if (!formData.telefono.trim()) {
      newErrors.telefono = "El teléfono es requerido.";
    } else if (!/^\d+$/.test(formData.telefono)) {
      newErrors.telefono = "El teléfono solo debe contener números.";
    }
    if (!formData.fechaNacimiento) {
      newErrors.fechaNacimiento = "La fecha de nacimiento es requerida.";
    } else if (new Date(formData.fechaNacimiento) > new Date()) {
      newErrors.fechaNacimiento =
        "La fecha de nacimiento no puede ser en el futuro.";
    }

    return newErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev: CreateAfiliadoDto) => ({ ...prev, [name]: value }));

    if (errors[name as keyof CreateAfiliadoDto]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const formErrors = validate();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }
    mutate(formData);
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      noValidate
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
        error={!!errors.nombre}
        helperText={errors.nombre}
      />
      <TextField
        label="Apellido"
        name="apellido"
        value={formData.apellido}
        onChange={handleChange}
        required
        error={!!errors.apellido}
        helperText={errors.apellido}
      />
      <TextField
        label="Documento de Identidad"
        name="documentoIdentidad"
        value={formData.documentoIdentidad}
        onChange={handleChange}
        required
        error={!!errors.documentoIdentidad}
        helperText={errors.documentoIdentidad}
      />
      <TextField
        label="Teléfono"
        name="telefono"
        value={formData.telefono}
        onChange={handleChange}
        required
        error={!!errors.telefono}
        helperText={errors.telefono}
      />
      <TextField
        select
        label="Género"
        name="genero"
        value={formData.genero}
        onChange={handleChange}
        required
        error={!!errors.genero}
        helperText={errors.genero}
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
        error={!!errors.fechaNacimiento}
        helperText={errors.fechaNacimiento}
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
