import redisClient from "../infra/RedisClient.js";

const rateLimiter = (limit, BanTime) => async (req, res, next) => {

    try {
        const ip = req.ip;
        const key = `rate:${req.baseUrl}:${req.path}:${ip}`;
        const requests = await redisClient.incr(key);

        if (requests === 1) {
            await redisClient.expire(key, BanTime); 
        }

        if (requests > limit) {
            return res.status(429).json({
                message: "Trop de requêtes, veuillez réessayer plus tard",
            });
        }

        return next();

    } catch (err) {
        return next();
    }
};

export default rateLimiter;
