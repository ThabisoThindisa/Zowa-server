const jwt = require("jsonwebtoken");

const authenticateToken = (req, res, next) => {
  const authorization = req.get("authorization") || "";
  const [scheme, token] = authorization.split(" ");

  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({ message: "Authentication required." });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET, { issuer: "zowa-api" });
    if (typeof payload.sub !== "string" || !/^\d+$/.test(payload.sub)) {
      return res.status(401).json({ message: "Invalid authentication token." });
    }

    req.auth = { userId: payload.sub };
    return next();
  } catch {
    return res.status(401).json({ message: "Invalid or expired authentication token." });
  }
};

module.exports = { authenticateToken };
