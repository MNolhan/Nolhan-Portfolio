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
    name: z.string().min(1).optional(),
    type: z.enum(["Développement Web", "Développement Application", "Autres"]).optional(),
    description: z.string().min(1).optional(),
    status: z.enum(["Terminé", "En cours", "Archivé"]).optional(),
    thumbnail: z.string().nullable().optional(),
    github_url: z.string().url().nullable().optional(),
    live_url: z.string().url().nullable().optional(),
    technologies: z.array(z.string()).optional(),
    featured: z.boolean().optional(),
});

router.put("/:id", auth, admin, async (req, res) => {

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

    try {
        const [rows] = await pool.query(
            `SELECT * FROM projects WHERE id = ?`, [idValidation.id]
        );

        if (rows.length === 0) {
            return res.status(404).json({ message: "Projet introuvable" });
        }

        const fields = {
            name: data.name,
            type: data.type,
            description: data.description,
            thumbnail: data.thumbnail,
            github_url: data.github_url,
            live_url: data.live_url,
            status: data.status,
            technologies: data.technologies,
            featured: data.featured,
        };

        const updates = [];
        const values = [];

        for (const [column, value] of Object.entries(fields)) {
            if (value !== undefined) {
                updates.push(`${column} = ?`);
                values.push(Array.isArray(value) ? JSON.stringify(value) : value);
            }
        }

        if (updates.length === 0) {
            return res.status(400).json({ message: "Aucune donnée à mettre à jour" });
        }

        values.push(idValidation.id);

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
