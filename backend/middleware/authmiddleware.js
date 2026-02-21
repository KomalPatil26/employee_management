const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  try {
    // Expect header format: "Bearer <token>"
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({ msg: "No token, access denied" });
    }

    const token = authHeader.split(" ")[1]; // remove "Bearer"
    if (!token) {
      return res.status(401).json({ msg: "Token missing" });
    }

    // Verify token
    const verified = jwt.verify(token, process.env.JWT_SECRET || "komal123");
    req.user = verified; // attach decoded payload to request

    next();
  } catch (err) {
    res.status(401).json({ msg: "Invalid or expired token" });
  }
};

module.exports = authMiddleware;
