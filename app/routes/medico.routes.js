import { Router } from "express";

import {
    consultarMedico,
    insertarMedico,
    modificarMedico,
    eliminarMedico
} from "../controllers/medico.controllers.js";

const route = Router();

route.get("/", consultarMedico);
route.post("/", insertarMedico);
route.patch("/", modificarMedico);
route.delete("/", eliminarMedico);

export default route;
