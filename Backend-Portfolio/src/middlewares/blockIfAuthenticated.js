import jwt from "jsonwebtoken";

const SecretKey = process.env.JWTKEY;

export default function blockIfAuthenticated(req, res, next) {

    const token = req.cookies.token;

    if (!token) {
        return next();
    }

    jwt.verify(token, SecretKey, (err) => {
        if (err) {
            return next();
        }
        return res.status(403).json({ message: "Vous êtes déjà authentifié" });
    });
}