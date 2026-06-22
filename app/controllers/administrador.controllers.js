import { pool } from "../config/db/database.js";

export const insertarAdministrador = async (req, res) => {
    console.log("ENTRO AL POST ADMINISTRADOR");

    try {
        const { nombre, cedulaAdmin, telefono, correo } = req.body;

        const [result] = await pool.query(
            "INSERT INTO administrador (nombre, cedulaAdmin, telefono, correo) VALUES (?, ?, ?, ?)",
            [nombre, cedulaAdmin, telefono, correo]
        );

        res.json({
            mensaje: "Administrador insertado correctamente",
            id: result.insertId,
            nombre,
            cedulaAdmin,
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

export const consultarAdministrador = async (req, res) => {
    console.log("ENTRO AL GET ADMINISTRADOR");

    try {
        const { id } = req.body || {};

        if (id) {
            const [result] = await pool.query(
                "SELECT * FROM administrador WHERE idAdministrador = ?",
                [id]
            );
            return res.json(result);
        }

        const [result] = await pool.query("SELECT * FROM administrador");
        res.json(result);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: error.message
        });
    }
};

export const modificarAdministrador = async (req, res) => {
    console.log("ENTRO AL PATCH ADMINISTRADOR");

    try {
        const { id, nombre, cedulaAdmin, telefono, correo } = req.body;

        const [result] = await pool.query(
            "UPDATE administrador SET nombre = ?, cedulaAdmin = ?, telefono = ?, correo = ? WHERE idAdministrador = ?",
            [nombre, cedulaAdmin, telefono, correo, id]
        );

        res.json({
            mensaje: "Administrador modificado correctamente",
            id,
            nombre,
            cedulaAdmin,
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

export const eliminarAdministrador = async (req, res) => {
    console.log("ENTRO AL DELETE ADMINISTRADOR");

    try {
        const { id } = req.body;

        const [result] = await pool.query(
            "DELETE FROM administrador WHERE idAdministrador = ?",
            [id]
        );

        res.json({
            mensaje: "Administrador eliminado correctamente",
            id
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: error.message
        });
    }
};
