# Sistema de Registro de Afiliados - Frontend

[![Visitar Demo](https://img.shields.io/badge/Live%20Demo-Ver%20Aplicación-blue?style=for-the-badge)](https://main.dciv85z16zfu6.amplifyapp.com/)

Este repositorio contiene la aplicación de frontend para el sistema de registro de afiliados. La interfaz está construida con **React**, **TypeScript** y **Vite**, y utiliza una suite de herramientas modernas para una experiencia de usuario fluida y reactiva.

## ✨ Features (Funcionalidades)

- **Formulario de Registro:** Permite la creación de nuevos afiliados con validaciones de campos.
- **Feedback en Tiempo Real:** Muestra mensajes de éxito y error, y deshabilita botones durante las operaciones de carga para mejorar la UX.
- **Listado de Afiliados:** Muestra todos los afiliados en un `DataGrid` interactivo con ordenamiento y paginación.
- **Widgets de Resumen:** Presenta tarjetas con el total de afiliados y la suma de sus cuotas.
- **Eliminación de Registros:** Permite eliminar afiliados directamente desde la tabla con un diálogo de confirmación.
- **Diseño Personalizado:** Utiliza un tema personalizado de Material-UI basado en los colores de la marca.

## 🛠️ Tech Stack (Tecnologías Utilizadas)

- **Framework:** React con TypeScript y Vite.
- **UI y Estilos:** Material-UI (MUI) y MUI X DataGrid.
- **Gestión de Estado del Servidor:** TanStack Query (React Query) para fetching, caching y mutaciones.
- **Cliente HTTP:** Axios.
- **Despliegue:** AWS Amplify.

## 🚀 Cómo Empezar (Desarrollo Local)

Sigue estos pasos para levantar el entorno de desarrollo localmente.

### **Pre-requisitos**

- [Node.js](https://nodejs.org/en/) (v20 o superior recomendado por la configuración de Vite).
- `npm` o `yarn`.
- El **[Servidor Backend](https://github.com/bl3r3/vene-afiliates)** debe estar corriendo localmente o en producción.

### **Instalación y Ejecución**

1.  **Clona el repositorio:**

    ```bash
    # (Si aún no lo has hecho)
    git clone [https://github.com/bl3r3/afiliados-front.git](https://github.com/bl3r3/afiliados-front.git)
    cd afiliados-front
    ```

2.  **Crea el archivo de variables de entorno:**
    Crea un archivo llamado `.env` en la raíz del proyecto y añade la URL de tu API de backend.

    _Para desarrollo local:_

    ```env
    VITE_API_URL=http://localhost:3000/afiliados
    ```

    _Para conectar con el backend en producción:_

    ```env
    VITE_API_URL=[URL_DE_TU_BACKEND_EN_PRODUCCION]/afiliados
    ```

3.  **Instala las dependencias del proyecto:**

    ```bash
    npm install
    ```

4.  **Ejecuta la aplicación en modo de desarrollo:**
    La aplicación se ejecutará en `http://localhost:5173` (o el puerto que indique Vite).
    ```bash
    npm run dev
    ```

## ☁️ Despliegue (Deployment)

La aplicación está desplegada en **AWS Amplify** y se actualiza automáticamente con cada `push` a la rama `main`.

La versión en producción se puede visitar en la siguiente URL:

**[https://main.dciv85z16zfu6.amplifyapp.com/](https://main.dciv85z16zfu6.amplifyapp.com/)**
