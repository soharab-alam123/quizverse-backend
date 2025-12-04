const express = require('express');
const { register, logout, forgetPassword, me, updatePassword, profile ,resetPassword} = require('../controllers/authControllers');
const { login } = require('../controllers/authControllers');
const { protected } = require('../middleware/protected');
const { registerSchema, loginSchema,  forgetPasswordSchema, resetPasswordSchema, updatePasswordSchema, profileSchema } = require('../validations/authValidations');
const validate = require('../middleware/validates');
const router = express.Router();

// Public routes
router.post('/register', validate(registerSchema), register);
router.post('/login', validate(loginSchema), login);
router.post("/forget-password", validate(forgetPasswordSchema) ,forgetPassword);
router.post("/reset-password", validate(resetPasswordSchema) , resetPassword);

// Protected routes
router.use(protected());
router.post("/logout", logout);
router.get("/me", me);
router.put("/update-password", validate(updatePasswordSchema), updatePassword);
router.put("/update-profile", validate(profileSchema), profile);

module.exports = router;