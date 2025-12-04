const User = require("../models/UserModel");
const { verifyToken } = require("../utils/jwtStrategy");

// Middleware to protect routes
const protected = () => async(req, res, next) => {
    try {
        let token = req.cookies.token;
        if(!token){
         token = req.headers.authorization;
        if (!token) return res.status(401).json({ message: 'Unauthorized' });
         token = token.split(' ')[1];
        }
      
        const decoded = verifyToken(token);
     
        if(decoded && decoded.userId){
            req.user = await User.findById(decoded.userId);
            next();
        }else{
            return res.status(401).json({ message: 'Unauthorized' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// Middleware to check user role
const roleProtected = (allowedRoles = []) => {
  return (req, res, next) => {
    const userRole = req.user?.role;
    console.log("role",userRole, allowedRoles);
    if (!allowedRoles.includes(userRole)) {
      return res.status(403).json({ message: 'Access denied: insufficient permissions' });
    }

    next();
  };
};


module.exports = { protected, roleProtected };