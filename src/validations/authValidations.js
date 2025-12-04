const Joi = require('joi');

const passwordSchema = Joi.string()
  .min(8)
  .max(30)
  .pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$'))
  .required()
  .messages({
    'string.pattern.base': `Password must be at least 8 characters long and include uppercase, lowercase, number, and special character.`,
    'string.empty': `Password cannot be empty.`,
    'any.required': `Password is required.`,
  });

const registerSchema = Joi.object({
  name: Joi.string().min(3).max(30).required(),
  email: Joi.string().email().required(),
  password: passwordSchema,
  role: Joi.string().valid('admin', 'student', 'operator').required(),
  status: Joi.string().valid('active', 'inactive').required()

});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required()
});


const updateSchema = Joi.object({
  name: Joi.string().min(3).max(30),
  email: Joi.string().email(),
  password: passwordSchema,
  role: Joi.string().valid('admin', 'student', 'operator'),
  status: Joi.string().valid('active', 'inactive')
});
const resetPasswordSchema = Joi.object({
    password: Joi.string().min(6).required(),
  confirmPassword: passwordSchema
  
});

const forgetPasswordSchema = Joi.object({
  email: Joi.string().email().required(),
});

const updatePasswordSchema = Joi.object({
  oldPassword: Joi.string().min(6).required(),
  newPassword: passwordSchema,
  confirmPassword: passwordSchema
});



const profileSchema = Joi.object({
  name: Joi.string().min(3).max(30),
  email: Joi.string().email(),
  role: Joi.string().valid('admin', 'student', 'operator'),
  status: Joi.string().valid('active', 'inactive')
});


module.exports = { registerSchema, loginSchema,updatePasswordSchema, updateSchema, resetPasswordSchema, forgetPasswordSchema, profileSchema };
