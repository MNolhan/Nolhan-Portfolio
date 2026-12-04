import express from "express";
import { z } from "zod";
import pool from '../../infra/db.js';
import auth from '../../middlewares/auth.js';
import admin from '../../middlewares/admin.js';

const router = express.Router();

const projectSchema = z.object({
    name: z.string().min(1).max(255),
    type: z.enum(["Développement Web", "Développement Application", "Autres"]).default("Autres"),
    description: z.string().min(1).max(5000),
    status: z.enum(["Terminé", "En cours", "Archivé"]).default("Terminé"),
    live_url: z.string().url().max(500).optional(),
    thumbnail: z.string().max(500).optional(),
    github_url: z.string().url().max(500),
    technologies: z.array(z.string().max(50)).max(20).optional(),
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

    let techValue;
    if (technologies) {
        techValue = JSON.stringify(technologies);
    } else {
        techValue = null;
    }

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
                techValue,
                featured,
            ]
        );

        return res.status(201).json({ 
            message: "Projet créé avec succès", 
            id: result.insertId 
        });

    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ message: "Un projet avec ce nom existe déjà" });
        }

        console.error("Erreur lors de la création du projet :", error);
        return res.status(500).json({ message : "Erreur Serveur lors de la création du projet" });
    }
});

export default router;