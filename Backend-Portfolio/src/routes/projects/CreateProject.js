import express from "express";
import { z } from "zod";
import pool from '../../infra/db.js';
import auth from '../../middlewares/auth.js';
import admin from '../../middlewares/admin.js';

const router = express.Router();

const projectSchema = z.object({
    name: z.string().min(1),
    type: z.enum(["Développement Web", "Développement Application", "Autres"]).default("Autres"),
    description: z.string().min(1),
    status: z.enum(["Terminé", "En cours", "Archivé"]).default("Terminé"),
    live_url: z.string().url().optional(),
    thumbnail: z.string().optional(),
    github_url: z.string().url(),
    technologies: z.array(z.string()).optional(),
    featured: z.boolean().default(false),
});

router.post("/", auth, admin, async (req, res) => {

    const data = projectSchema.safeParse(req.body);

    if (!data.success) {
        console.error("Données invalides :", data.error);
        return res.status(400).json({
            message: "Données invalides",
            errors: data.error.flatten().fieldErrors
        });
    }

    const { name, type, description, status, live_url, thumbnail, github_url, technologies, featured } = data.data;

    try {
        const [result] = await pool.execute(
            `INSERT INTO projects (name, type, description, status, live_url, thumbnail, github_url, technologies, featured)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                name,
                type,
                description,
                status,
                live_url ?? null,
                thumbnail ?? null,
                github_url,
                technologies,
                featured,
            ]
        );

        return res.status(201).json({ 
            message: "Projet créé avec succès", 
            id: result.insertId 
        });

    } catch (error) {
        console.error("Erreur lors de la création du projet :", error);
        return res.status(500).json({ message : "Erreur Serveur lors de la création du projet" });
    }
});

export default router;