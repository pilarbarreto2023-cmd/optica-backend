import { Router } from "express";

import {
    consultarCita,
    insertarCita,
    modificarCita,
    eliminarCita
} from "../controllers/cita.controllers.js";

const route = Router();

route.get("/", consultarCita);
route.post("/", insertarCita);
route.patch("/", modificarCita);
route.delete("/", eliminarCita);

export default route;
