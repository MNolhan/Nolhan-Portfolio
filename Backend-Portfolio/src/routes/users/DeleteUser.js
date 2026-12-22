import express from "express";
import auth from "../../middlewares/auth.js";
import pool from '../../infra/db.js';

const router = express.Router();

router.delete("/", auth, async (req, res) => {

    try {
        const userId = req.user.userId;

        await pool.query("DELETE FROM users WHERE id = ?", [userId]);  
        
        res.clearCookie("token", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
        });

        res.status(204).send();
        
    } catch (err) {
        console.error("Erreur lors de la suppression du compte :", err);
        res.status(500);
        res.json({ message: "Erreur lors de la suppression du compte" });
    }
});

export default router;