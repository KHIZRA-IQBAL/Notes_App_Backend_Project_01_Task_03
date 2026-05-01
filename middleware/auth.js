const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
    // Header se token pakrein
    let token = req.header('Authorization');

    // Agar token nahi hai
    if (!token) {
        return res.status(401).json({ success: false, message: "No token, access denied!" });
    }

    try {
        // Agar token "Bearer <token>" format mein hai, toh sirf token nikaalein
        if (token.startsWith('Bearer ')) {
            token = token.split(' ')[1];
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // User ki ID req mein save kar li
        next();
    } catch (err) {
        res.status(401).json({ success: false, message: "Token is not valid" });
    }
};