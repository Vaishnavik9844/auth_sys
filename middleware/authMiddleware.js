const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {

    // Get token from header
    const token = req.header("Authorization");

    // Check token
    if (!token) {

        return res.status(401).json({
            message: "Access Denied"
        });
    }

    try {

        // Verify token
        const verified = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Store user data in request
        req.user = verified;

        next();

    } catch (error) {

        res.status(400).json({
            message: "Invalid Token"
        });
    }
};

module.exports = authMiddleware;