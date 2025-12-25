import rateLimit from "../src/config/upStash.js";

const rateLimiter = async (req, res, next) => {

    try {
        const {success} = await rateLimit.limit("my limit key")
        if(!success) {
            return res.status(429).json({message: "Too many requests"})
        }
        next();
    } catch (error) {
        console.error("Rate Limiter Error:", error);
        next(error);
    }
    
}

export default rateLimiter;