import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// Equivalente a __filename y __dirname en ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Cargar archivo .env según NODE_ENV
dotenv.config({
  path: path.resolve(__dirname, `${process.env.NODE_ENV}.env`)
});

// Configuración de la aplicación
const config = {
  PORT: process.env.PORT || 3000
};

export default config;
