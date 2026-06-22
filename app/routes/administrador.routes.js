import { Router } from "express";

import {
    consultarAdministrador,
    insertarAdministrador,
    modificarAdministrador,
    eliminarAdministrador
} from "../controllers/administrador.controllers.js";

const route = Router();

route.get("/", consultarAdministrador);
route.post("/", insertarAdministrador);
route.patch("/", modificarAdministrador);
route.delete("/", eliminarAdministrador);

export default route;
