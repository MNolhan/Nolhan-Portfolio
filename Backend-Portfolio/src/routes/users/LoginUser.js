import express from "express";
import { z } from "zod";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import rateLimiter from "../../middlewares/RateLimiting.js";
import pool from '../../infra/db.js';
import blockIfAuthenticated from "../../middlewares/blockIfAuthenticated.js";

const SecretKey = process.env.JWTKEY;
const router = express.Router();

const LoginSchema = z.object({
    email: z.string().email().max(255),
    password: z.string().min(6).max(72),
});

router.post("/", rateLimiter(5, 900), blockIfAuthenticated, async (req, res) => {

    const data = LoginSchema.safeParse(req.body);
    
    if (!data.success) {
        console.error("Données de connexion invalides :", data.error);
        return res.status(400).json({ message: "Données de connexion invalides" });
    }

    const { email, password } = data.data;

    try {
        const [rows] = await pool.query( 
            "SELECT id, name, firstname, email, password, role FROM users WHERE email = ?", 
            [email]
        );

        if (rows.length === 0) { 
            return res.status(401).json({ message : "Email ou mot de passe incorrect" });
        } 

        const user = rows[0]; 
        const decryptpassword = await bcrypt.compare(password, user.password);

        if (decryptpassword){
            const payload = { userId: user.id, role : user.role }; 
            const token = jwt.sign(payload, SecretKey, { expiresIn: '24h' });
                
            res.cookie('token', token, { 
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
                maxAge: 50400000
            }); 

            return res.status(200).json({ message: "Connexion réussie" });

        } else {
            return res.status(401).json({ message: "Email ou mot de passe incorrect" });
        }

    } catch (error) {
        console.error("Erreur lors de la connexion de l'utilisateur :", error);
        return res.status(500).json({ message: "Erreur Serveur lors de la connexion de l'utilisateur" });
    }
});

export default router;
