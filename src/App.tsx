import { CssBaseline, Typography, Stack, Box } from "@mui/material";
import { AfiliadoForm } from "./components/AfiliadoForm";
import { AfiliadosTable } from "./components/AfiliadosTable";

function App() {
  return (
    <Box
      width="100vw"
      height="100vh"
      bgcolor="#f5f5f5"
      display="flex"
      flexDirection="column"
      alignItems="center"
    >
      <CssBaseline />
      <Typography
        variant="h4"
        component="h1"
        gutterBottom
        textAlign="center"
        mt={2}
      >
        Sistema de Registro de Afiliados
      </Typography>
      <Stack
        spacing={4}
        width={"100%"}
        direction={"row"}
        alignItems={"start"}
        justifyContent={"center"}
        height={"100vh"}
        padding={2}
      >
        <AfiliadoForm />
        <AfiliadosTable />
      </Stack>
    </Box>
  );
}

export default App;
