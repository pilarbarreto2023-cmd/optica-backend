import { Router } from "express";

import {
    consultarPaciente,
    insertarPaciente,
    modificarPaciente,
    eliminarPaciente
} from "../controllers/paciente.controllers.js";

const route = Router();

route.get("/", consultarPaciente);
route.post("/", insertarPaciente);
route.patch("/", modificarPaciente);
route.delete("/", eliminarPaciente);

export default route;
