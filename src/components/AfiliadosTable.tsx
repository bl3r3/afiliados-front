import { useMemo } from "react";
import type { Afiliado, Totals } from "../types";
import { useAfiliados } from "../hooks/useAfiliados";

import {
  Paper,
  Typography,
  CircularProgress,
  Alert,
  Box,
  Tooltip,
  IconButton,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import type { GridColDef } from "@mui/x-data-grid";
import { Widgets } from "./Widgets";
import { theme } from "../theme";
import { alpha } from "@mui/material/styles";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteAfiliado } from "../services/afiliadosApi";
import DeleteIcon from "@mui/icons-material/Delete";

export const AfiliadosTable = () => {
  const { afiliados, isLoading, isError } = useAfiliados();
  const queryClient = useQueryClient();

  const { totalAfiliados, totalCuotas } = useMemo(() => {
    if (!afiliados) return { totalAfiliados: 0, totalCuotas: 0 };

    return {
      totalAfiliados: (afiliados as Afiliado[]).length,
      totalCuotas: (afiliados as Afiliado[]).reduce(
        (sum: number, af: Afiliado) => sum + af.cuotaAnual,
        0
      ),
    } as Totals;
  }, [afiliados]);

  const { mutate: eliminarAfiliado, isPending: isDeleting } = useMutation({
    mutationFn: deleteAfiliado,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["afiliados"] });
    },
  });

  const handleEliminar = (id: string) => {
    if (window.confirm("¿Estás seguro de que deseas eliminar este afiliado?")) {
      eliminarAfiliado(id as unknown as number);
    }
  };

  const columns: GridColDef[] = [
    {
      field: "nombreCompleto",
      headerName: "Nombre Completo",
      flex: 1,
    },
    {
      field: "documentoIdentidad",
      headerName: "Documento",
      flex: 1,
    },
    {
      field: "edad",
      headerName: "Edad",
      width: 100,
    },
    {
      field: "cuotaAnual",
      headerName: "Cuota Anual (USD)",
      width: 180,
      valueFormatter: (params) => `$${params}`,
    },

    {
      field: "actions",
      headerName: "Acciones",
      width: 100,
      sortable: false,
      renderCell: (params) => (
        <Tooltip title="Eliminar Afiliado">
          <IconButton
            color="secondary"
            onClick={() => handleEliminar(params.row.id)}
            disabled={isDeleting}
          >
            <DeleteIcon />
          </IconButton>
        </Tooltip>
      ),
    },
  ];

  if (isLoading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", my: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (isError) {
    return <Alert severity="error">Error al cargar los afiliados.</Alert>;
  }

  console.log(afiliados);

  return (
    <Box sx={{ my: 4 }} width={"100%"}>
      <Widgets totalAfiliados={totalAfiliados} totalCuotas={totalCuotas} />
      <Typography variant="h5" component="h2" gutterBottom>
        Listado de Afiliados
      </Typography>

      <Paper style={{ height: 400, width: "100%" }}>
        <DataGrid
          rows={(afiliados as Afiliado[]) ?? []}
          columns={columns}
          loading={isLoading}
          getRowId={(row) => row.documentoIdentidad}
          pagination
          initialState={{
            pagination: {
              paginationModel: { pageSize: 5, page: 0 },
            },
          }}
          pageSizeOptions={[5, 10, 20]}
          disableRowSelectionOnClick
          sx={{
            border: "none",
            "& .MuiDataGrid-columnHeaders": {
              color: theme.palette.primary.main,
              fontSize: "1rem",
            },
            "& .MuiDataGrid-row:nth-of-type(even)": {
              backgroundColor: alpha(theme.palette.secondary.main, 0.2),
            },
          }}
        />
      </Paper>
    </Box>
  );
};
