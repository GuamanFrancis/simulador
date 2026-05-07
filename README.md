# Simulador de Ensamblaje de PC en 3D

Este repositorio contiene un simulador interactivo en 3D para el ensamblaje de una computadora, desarrollado con React, Three.js y React Three Fiber.

## Requisitos Previos

Antes de instalar y ejecutar el proyecto en una nueva computadora, asegúrate de tener instalado:
- [Node.js](https://nodejs.org/) (Versión 18 o superior recomendada)
- Git

## Instalación y Ejecución

Sigue estos pasos para clonar y ejecutar el proyecto localmente:

1. **Clonar el repositorio:**
   Abre una terminal y ejecuta el siguiente comando para clonar el proyecto:
   ```bash
   git clone https://github.com/GuamanFrancis/simulador.git
   ```

2. **Navegar a la carpeta del simulador:**
   El código principal de la aplicación web se encuentra en la carpeta `web_pc_assembly_assets/pc-assembly-simulator`. Entra a esa carpeta:
   ```bash
   cd simulador/web_pc_assembly_assets/pc-assembly-simulator
   ```

3. **Instalar las dependencias:**
   Ejecuta el siguiente comando para instalar todos los paquetes necesarios de Node:
   ```bash
   npm install
   ```

4. **Ejecutar el proyecto en modo de desarrollo:**
   Una vez finalizada la instalación, levanta el servidor de desarrollo:
   ```bash
   npm run dev
   ```

5. **Abrir en el navegador:**
   La terminal mostrará una URL local (generalmente `http://localhost:5173/`). Abre ese enlace en tu navegador web para interactuar con el simulador 3D.

## Comandos Adicionales

- `npm run build`: Construye el proyecto para producción.
- `npm run preview`: Permite previsualizar la versión de producción localmente.
- `npm run lint`: Ejecuta el linter para verificar reglas de código.
