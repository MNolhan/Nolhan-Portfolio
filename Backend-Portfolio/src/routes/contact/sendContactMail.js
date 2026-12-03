import express from "express";
import { z } from "zod";
import { sendContactMail } from "../infra/mailer.js";
import rateLimiter from "../../middlewares/RateLimiting.js";

const router = express.Router();

const contactSchema = z.object({
    nom: z.string().min(1).max(50),
    email: z.string().email().max(255),
    message: z.string().min(1).max(250),
});

router.post("/", rateLimiter(3, 3600), async (req, res) => {
    
    const data = contactSchema.safeParse(req.body);

    if (!data.success) {
        console.error("Données de contact invalides :", data.error);
        return res.status(400).json({ message: "Données de contact invalides" });
    }

    const { nom, email, message } = data.data;

    try{
        await sendContactMail({nom, email, message});

        return res.status(200).json({message : "Message Envoyé"});

    } catch (err) {
        console.log(err)
        return res.status(500).json({message : "Erreur lors de l'envoi du message"});
    }
});

export default router;