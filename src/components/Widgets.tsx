import { Paper, Typography, Grid } from "@mui/material";
import { theme } from "../theme";

interface WidgetsProps {
  totalAfiliados: number;
  totalCuotas: number;
}

export const Widgets = ({ totalAfiliados, totalCuotas }: WidgetsProps) => {
  return (
    <Grid container spacing={3} sx={{ mb: 4 }}>
      <Grid item xs={12} sm={6}>
        <Paper
          elevation={3}
          variant="outlined"
          sx={{
            p: 3,
            textAlign: "center",
            borderRadius: 2,
            borderColor: theme.palette.secondary.main,
          }}
        >
          <Typography variant="h6" component="h3" gutterBottom>
            Total de Afiliados
          </Typography>
          <Typography variant="h4" component="p" sx={{ fontWeight: "bold" }}>
            {totalAfiliados}
          </Typography>
        </Paper>
      </Grid>

      <Grid item xs={12} sm={6}>
        <Paper
          elevation={2}
          variant="outlined"
          sx={{
            p: 3,
            textAlign: "center",
            borderRadius: 2,
            borderColor: theme.palette.secondary.main,
          }}
        >
          <Typography variant="h6" component="h3" gutterBottom>
            Sumatoria de Cuotas (USD)
          </Typography>
          <Typography variant="h4" component="p" sx={{ fontWeight: "bold" }}>
            ${totalCuotas.toLocaleString("en-US")}
          </Typography>
        </Paper>
      </Grid>
    </Grid>
  );
};
