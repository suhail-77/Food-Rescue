const buckets = new Map();
const WINDOW_MS = 60 * 1000;
const MAX_REQUESTS = 20;

const aiRateLimiter = (req, res, next) => {
  const key = req.user?._id ? String(req.user._id) : req.ip || "anon";
  const now = Date.now();
  const timestamps = (buckets.get(key) || []).filter((t) => now - t < WINDOW_MS);

  if (timestamps.length >= MAX_REQUESTS) {
    return res.status(429).json({
      success: false,
      message: "Too many RescueAI requests. Please wait a minute before trying again.",
    });
  }

  timestamps.push(now);
  buckets.set(key, timestamps);
  next();
};

export default aiRateLimiter;
