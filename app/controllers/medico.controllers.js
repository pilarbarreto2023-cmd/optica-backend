import { pool } from "../config/db/database.js";

export const insertarMedico = async (req, res) => {
    console.log("ENTRO AL POST MEDICO");

    try {
        const { nombre, especialidad, telefono, correo } = req.body || {};

        const [result] = await pool.query(
            "INSERT INTO medico (nombre, especialidad, telefono, correo) VALUES (?, ?, ?, ?)",
            [nombre, especialidad, telefono, correo]
        );

        res.json({
            mensaje: "Médico insertado correctamente",
            id: result.insertId,
            nombre,
            especialidad,
            telefono,
            correo
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: error.message
        });
    }
};

export const consultarMedico = async (req, res) => {
    console.log("ENTRO AL GET MEDICO");

    try {
        const { id } = req.body || {};

        if (id) {
            const [result] = await pool.query(
                "SELECT * FROM medico WHERE idProfesional = ?",
                [id]
            );
            return res.json(result);
        }

        const [result] = await pool.query("SELECT * FROM medico");
        res.json(result);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: error.message
        });
    }
};

export const modificarMedico = async (req, res) => {
    console.log("ENTRO AL PATCH MEDICO");

    try {
        const { id, nombre, especialidad, telefono, correo } = req.body || {};

        const [result] = await pool.query(
            "UPDATE medico SET nombre = ?, especialidad = ?, telefono = ?, correo = ? WHERE idProfesional = ?",
            [nombre, especialidad, telefono, correo, id]
        );

        res.json({
            mensaje: "Médico modificado correctamente",
            id,
            nombre,
            especialidad,
            telefono,
            correo
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: error.message
        });
    }
};

export const eliminarMedico = async (req, res) => {
    console.log("ENTRO AL DELETE MEDICO");

    try {
        const { id } = req.body || {};

        const [result] = await pool.query(
            "DELETE FROM medico WHERE idProfesional = ?",
            [id]
        );

        res.json({
            mensaje: "Médico eliminado correctamente",
            id
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: error.message
        });
    }
};
