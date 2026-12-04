import express from "express";
import { z } from "zod";
import pool from '../../infra/db.js';
import auth from '../../middlewares/auth.js';
import admin from '../../middlewares/admin.js';

const router = express.Router();

const idSchema = z.object({
    id : z.number().int().positive()
});

const projectSchema = z.object({
    name: z.string().min(1).max(255).optional(),
    type: z.enum(["Développement Web", "Développement Application", "Autres"]).optional(),
    description: z.string().min(1).max(5000).optional(),
    status: z.enum(["Terminé", "En cours", "Archivé"]).optional(),
    thumbnail: z.string().max(500).nullable().optional(),
    github_url: z.string().url().max(500).optional(),
    live_url: z.string().url().max(500).nullable().optional(),
    technologies: z.array(z.string().max(50)).max(20).optional(),
    featured: z.boolean().optional(),
});

router.patch("/:id", auth, admin, async (req, res) => {

    const idValidation = idSchema.safeParse({ id: Number(req.params.id) });

    if (!idValidation.success) {
        console.error("ID de projet invalide :", idValidation.error);
        return res.status(400).json({ message: "ID de projet invalide" });
    }

    const data = projectSchema.safeParse(req.body);

    if (!data.success) {
        console.error("Données invalides :", data.error);
        return res.status(400).json({
            message: "Données invalides",
            errors: data.error.flatten().fieldErrors
        });
    }

    const id = idValidation.data.id;
    const { name, type, description, status, live_url, thumbnail, github_url, technologies, featured } = data.data;

    try {
        const [rows] = await pool.query(
            `SELECT * FROM projects WHERE id = ?`, [id]
        );

        if (rows.length === 0) {
            return res.status(404).json({ message: "Projet introuvable" });
        }

        let techValue;
        if (technologies) {
            techValue = JSON.stringify(technologies);
        }

        const fields = {
            name,
            type,
            description,
            status,
            thumbnail,
            github_url,
            live_url,
            technologies: techValue,
            featured,
        };

        const updates = [];
        const values = [];

        for (const [column, value] of Object.entries(fields)) {
            if (value !== undefined) {
                updates.push(`${column} = ?`);
                values.push(value);
            }
        }

        if (updates.length === 0) {
            return res.status(400).json({ message: "Aucune donnée à mettre à jour" });
        }

        values.push(id);

        await pool.execute(
            `UPDATE projects SET ${updates.join(", ")} WHERE id = ?`, values
        );

        return res.status(200).json({ message: "Projet mis à jour avec succès" });

    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ message: "Un projet avec ce nom existe déjà" });
        }

        console.error("Erreur lors de la mise à jour du projet :", error);
        return res.status(500).json({ message: "Erreur Serveur lors de la mise à jour du projet" });
    }
});

export default router;
