import express from "express";
import { z } from "zod";
import pool from '../../infra/db.js';

const router = express.Router();

router.get("/", async (req , res) => {

    try {
        const [rows] = await pool.execute(
            `Select * from projects`
        );

        res.status(200);
        res.json(rows);

    } catch (error) {
        console.error("Erreur lors de la lecture des projets :", error);
        res.status(500);
        res.json({ message : "Erreur Serveur lors de la lecture des projets" });
    }

});

const idSchema = z.object({
    id : z.number().int().positive()
});

router.get("/:id", async (req , res) => {

    const idValidation = idSchema.safeParse({ id: Number(req.params.id) });

    if (!idValidation.success) {
        console.error("ID de projet invalide :", idValidation.error);
        return res.status(400).json({ message: "ID de projet invalide" });
    }

    const id = idValidation.data.id;
    
    try {
        const [rows] = await pool.execute(
            `Select * from projects where id = ?`, [id]
        );

        if (rows.length === 0) {
            return res.status(404).json({ message: "Projet non trouvé" });
        }

        return res.status(200).json(rows[0]);

    } catch (error) {
        console.error("Erreur lors de la lecture du projet :", error);
        return res.status(500).json({ message: "Erreur Serveur lors de la lecture du projet" });
    }
});

export default router;