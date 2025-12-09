const jwt = required("jsonwebtoken");

module.exports = (req, res, next) => {

    const authHeader = req.get.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({message: "No token provided"});
    }

    const token = authHeader.split(" ")[1];

    try {
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
        req.userData = decodedToken;
        next();
    } catch (error) {
        return res.status(401).json({message: "Invalid token"});
    }
     
}