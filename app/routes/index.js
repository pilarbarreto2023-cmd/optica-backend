import { Router } from "express";
import paciente from "./paciente.routes.js";
import medico from "./medico.routes.js";
import administrador from "./administrador.routes.js";
import cita from "./cita.routes.js";

const route = Router();

route.use("/paciente", paciente);
route.use("/medico", medico);
route.use("/administrador", administrador);
route.use("/cita", cita);

export default route;
