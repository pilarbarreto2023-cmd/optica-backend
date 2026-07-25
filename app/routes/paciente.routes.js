import { Router } from "express";

import {
    consultarPaciente,
    insertarPaciente,
    modificarPaciente,
    eliminarPaciente,
    loginPaciente
} from "../controllers/paciente.controllers.js";

const route = Router();

route.get("/", consultarPaciente);
route.post("/", insertarPaciente);
route.post("/login", loginPaciente);
route.patch("/", modificarPaciente);
route.delete("/", eliminarPaciente);

export default route;
