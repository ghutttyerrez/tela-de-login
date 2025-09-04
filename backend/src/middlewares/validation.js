const Joi = require("joi");
const { AppError } = require("../utils/errors");

const validateLogin = (req, res, next) => {
  const schema = Joi.object({
    email: Joi.string().email().required().messages({
      "string.email": "Email deve ter um formato válido",
      "any.required": "Email é obrigatório",
    }),
    password: Joi.string()
      .min(8)
      .pattern(new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)[a-zA-Z\\d]{8,}$"))
      .required()
      .messages({
        "string.min": "Senha deve ter no mínimo 8 caracteres",
        "string.pattern.base":
          "Senha deve ter no mínimo 8 caracteres, uma letra maiúscula, uma minúscula e um número",
        "any.required": "Senha é obrigatória",
      }),
  });

  const { error } = schema.validate(req.body);

  if (error) {
    return next(new AppError(error.details[0].message, 400));
  }

  next();
};

const validateRegister = (req, res, next) => {
  const schema = Joi.object({
    email: Joi.string().email().required().messages({
      "string.email": "Email deve ter um formato válido",
      "any.required": "Email é obrigatório",
    }),
    password: Joi.string()
      .min(8)
      .pattern(new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)[a-zA-Z\\d]{8,}$"))
      .required()
      .messages({
        "string.min": "Senha deve ter no mínimo 8 caracteres",
        "string.pattern.base":
          "Senha deve ter no mínimo 8 caracteres, uma letra maiúscula, uma minúscula e um número",
        "any.required": "Senha é obrigatória",
      }),
    name: Joi.string().min(2).max(50).required().messages({
      "string.min": "Nome deve ter no mínimo 2 caracteres",
      "string.max": "Nome deve ter no máximo 50 caracteres",
      "any.required": "Nome é obrigatório",
    }),
  });

  const { error } = schema.validate(req.body);

  if (error) {
    return next(new AppError(error.details[0].message, 400));
  }

  next();
};

const validateEmail = (req, res, next) => {
  const schema = Joi.object({
    email: Joi.string().email().required().messages({
      "string.email": "Email deve ter um formato válido",
      "any.required": "Email é obrigatório",
    }),
  });

  const { error } = schema.validate(req.body);

  if (error) {
    return next(new AppError(error.details[0].message, 400));
  }

  next();
};

const validateResetPassword = (req, res, next) => {
  const schema = Joi.object({
    token: Joi.string().required().messages({
      "any.required": "Token é obrigatório",
    }),
    password: Joi.string()
      .min(8)
      .pattern(new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)[a-zA-Z\\d]{8,}$"))
      .required()
      .messages({
        "string.min": "Senha deve ter no mínimo 8 caracteres",
        "string.pattern.base":
          "Senha deve ter no mínimo 8 caracteres, uma letra maiúscula, uma minúscula e um número",
        "any.required": "Senha é obrigatória",
      }),
  });

  const { error } = schema.validate(req.body);

  if (error) {
    return next(new AppError(error.details[0].message, 400));
  }

  next();
};

module.exports = {
  validateLogin,
  validateRegister,
  validateEmail,
  validateResetPassword,
};
