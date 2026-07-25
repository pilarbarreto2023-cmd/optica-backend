import bcrypt from "bcrypt";
import { pool } from "../config/db/database.js";

const SALT_ROUNDS = 10;

export const insertarPaciente = async (req, res) => {
    console.log("ENTRO AL POST PACIENTE");

    try {
        const { nombre, cedulaPaciente, telefono, correo, direccion, contrasena } = req.body;

        if (!contrasena) {
            return res.status(400).json({ error: "La contraseña es obligatoria" });
        }

        const hash = await bcrypt.hash(contrasena, SALT_ROUNDS);

        const [result] = await pool.query(
            "INSERT INTO paciente (nombre, cedulaPaciente, telefono, correo, direccion, contrasena) VALUES (?, ?, ?, ?, ?, ?)",
            [nombre, cedulaPaciente, telefono, correo, direccion, hash]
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

export const loginPaciente = async (req, res) => {
    console.log("ENTRO AL POST LOGIN PACIENTE");

    try {
        const { correo, contrasena } = req.body || {};

        if (!correo || !contrasena) {
            return res.status(400).json({ error: "Correo y contraseña son obligatorios" });
        }

        const [rows] = await pool.query(
            "SELECT * FROM paciente WHERE correo = ?",
            [correo]
        );

        if (rows.length === 0) {
            return res.status(401).json({ error: "Credenciales inválidas" });
        }

        const paciente = rows[0];
        const coincide = await bcrypt.compare(contrasena, paciente.contrasena);

        if (!coincide) {
            return res.status(401).json({ error: "Credenciales inválidas" });
        }

        const { contrasena: _omit, ...pacienteSinPassword } = paciente;

        res.json({
            mensaje: "Inicio de sesión exitoso",
            paciente: pacienteSinPassword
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
