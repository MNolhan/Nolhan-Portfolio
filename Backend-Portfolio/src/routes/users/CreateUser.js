import express from "express";
import { z } from "zod";
import bcrypt from "bcrypt";
import pool from '../../infra/db.js';
import blockIfAuthenticated from "../../middlewares/blockIfAuthenticated.js";
import rateLimiter from "../../middlewares/RateLimiting.js";

const router = express.Router();

const CreateUserSchema = z.object({
    name : z.string().min(1),
    firstname : z.string().min(1),
    email : z.string().email(),
    password : z.string().min(6),
});

router.post("/", rateLimiter(3, 3600), blockIfAuthenticated, async (req, res) => {

    const data = CreateUserSchema.safeParse(req.body);

    if (!data.success) {
        console.error("Données de création d'utilisateur invalides :", data.error);
        return res.status(400).json({ message: "Données de création d'utilisateur invalides" });
    }

    try {
        const hashpassword = await bcrypt.hash(data.password, 10);

        const [result] = await pool.query(
            "INSERT INTO users (name, firstname, email, password) VALUES (?, ?, ?, ?)",
            [data.name, data.firstname, data.email, hashpassword]
        );

        return res.status(201).json({ message: "L'utilisateur a été créé avec succès", id: result.insertId });

    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            console.error("Erreur lors de la création de l'utilisateur :", error);
            return res.status(409).json({ message: "L'email est déjà utilisé" });
        }

        console.error("Erreur lors de la création de l'utilisateur :", error);
        return res.status(500).json({ message: "Erreur Serveur lors de la création de l'utilisateur" });
    }
});

export default router;