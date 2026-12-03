import express from "express";
import pool from '../../infra/db.js';
import rateLimiter from "../../middlewares/RateLimiting.js"

const router = express.Router();

router.get("/",rateLimiter(10, 60), async (req , res) => {

    try {
        const [rows] = await pool.execute(
            `Select nombre from visits where id = 1`
        );

        res.status(200);
        res.json({ count : rows[0].nombre });

    } catch (error) {
        console.error("Erreur lors de la lecture du nombre de reloads :", error);
        res.status(500);
        res.json({ message : "Erreur Serveur lors de la lecture du nombre de reloads" });
    }

});

export default router; 