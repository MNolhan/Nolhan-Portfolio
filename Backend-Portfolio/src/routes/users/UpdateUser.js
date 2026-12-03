import express from "express";
import { z } from "zod";
import auth from "../../middlewares/auth.js";
import pool from '../../infra/db.js';
import rateLimiter from "../../middlewares/RateLimiting.js"

const router = express.Router();

const UpdateSchema = z.object({
    firstname: z.string().trim().optional().max(100),
    name: z.string().trim().optional().max(100),
    email: z.string().trim().email().optional().max(255).or(z.literal(""))
});

router.patch("/", auth, rateLimiter(3, 3600), async (req, res) => {

    const data = UpdateSchema.safeParse(req.body);

    if (!data.success) {
        console.error("Données de mise à jour invalides :", data.error);
        return res.status(400).json({ message: "Données de mise à jour invalides" });
    }

    const { firstname, name, email } = data.data;

    try {
        const userId = req.user.userId;
        const fieldsToUpdate = [];
        const values = [];

        if (firstname){
            fieldsToUpdate.push("firstname = ?");
            values.push(firstname);
        }

        if (name){
            fieldsToUpdate.push("name = ?");
            values.push(name);
        }

        if (email){
            fieldsToUpdate.push("email = ?");
            values.push(email);
        }

        if (fieldsToUpdate.length === 0) {
            return res.status(400).json({ message: "Aucun champ à mettre à jour" });
        }

        values.push(userId);

        await pool.query(
            `UPDATE users SET ${fieldsToUpdate.join(", ")} WHERE id = ?`,
            values
        );
        
        return res.status(200).json({ message: "Informations de l'utilisateur mises à jour avec succès" });

    } catch (err) {
        if (err.code === 'ER_DUP_ENTRY') {
            console.error("Erreur lors de la mise à jour des informations de l'utilisateur :", err);
            return res.status(409).json({ message: "L'email est déjà utilisé" });
        }

        console.error("Erreur lors de la mise à jour des informations de l'utilisateur :", err);
        return res.status(500).json({ message: "Erreur lors de la mise à jour des informations de l'utilisateur" });
    }
});

export default router;