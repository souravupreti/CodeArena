const redisClient = require("../config/redis");

const AI_RATE_LIMIT = 20;
const AI_RATE_WINDOW_SECONDS = 60 * 60; // 1 hour

const aiRateLimiter = async (req, res, next) => {
  try {
    const userId = req.result?._id;
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const key = `ai_rate_limit:${userId}`;
    const requests = await redisClient.incr(key);

    if (requests === 1) {
      await redisClient.expire(key, AI_RATE_WINDOW_SECONDS);
    }

    if (requests > AI_RATE_LIMIT) {
      const ttl = await redisClient.ttl(key);
      if (ttl === -1) {
        await redisClient.expire(key, AI_RATE_WINDOW_SECONDS);
      }

      return res.status(429).json({
        success: false,
        message: "AI rate limit exceeded (20 requests per hour). Please try again later.",
      });
    }

    next();
  } catch (err) {
    console.error("AI Rate Limiter Error:", err);
    next();
  }
};

module.exports = aiRateLimiter;
