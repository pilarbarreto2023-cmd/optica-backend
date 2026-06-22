import { pool } from "../config/db/database.js";

export const insertarPaciente = async (req, res) => {
    console.log("ENTRO AL POST PACIENTE");

    try {
        const { nombre, cedulaPaciente, telefono, correo, direccion } = req.body;

        const [result] = await pool.query(
            "INSERT INTO paciente (nombre, cedulaPaciente, telefono, correo, direccion) VALUES (?, ?, ?, ?, ?)",
            [nombre, cedulaPaciente, telefono, correo, direccion]
        );

        res.json({
            mensaje: "Paciente insertado correctamente",
            id: result.insertId,
            nombre,
            cedulaPaciente,
            telefono,
            correo,
            direccion
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: error.message
        });
    }
};

export const consultarPaciente = async (req, res) => {
    console.log("ENTRO AL GET PACIENTE");

    try {
        const { id } = req.body || {};

        if (id) {
            const [result] = await pool.query(
                "SELECT * FROM paciente WHERE IDPaciente = ?",
                [id]
            );
            return res.json(result);
        }

        const [result] = await pool.query("SELECT * FROM paciente");
        res.json(result);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: error.message
        });
    }
};

export const modificarPaciente = async (req, res) => {
    console.log("ENTRO AL PATCH PACIENTE");

    try {
        const { id, nombre, cedulaPaciente, telefono, correo, direccion } = req.body;

        const [result] = await pool.query(
            "UPDATE paciente SET nombre = ?, cedulaPaciente = ?, telefono = ?, correo = ?, direccion = ? WHERE IDPaciente = ?",
            [nombre, cedulaPaciente, telefono, correo, direccion, id]
        );

        res.json({
            mensaje: "Paciente modificado correctamente",
            id,
            nombre,
            cedulaPaciente,
            telefono,
            correo,
            direccion
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: error.message
        });
    }
};

export const eliminarPaciente = async (req, res) => {
    console.log("ENTRO AL DELETE PACIENTE");

    try {
        const { id } = req.body;

        const [result] = await pool.query(
            "DELETE FROM paciente WHERE IDPaciente = ?",
            [id]
        );

        res.json({
            mensaje: "Paciente eliminado correctamente",
            id
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: error.message
        });
    }
};
