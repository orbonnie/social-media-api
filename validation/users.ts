import { body } from "express-validator";

export const addUserValidation = [
  body("firstName")
    .notEmpty().withMessage("First name is required")
    .isString().withMessage("First name must be a string")
    .isLength({ max: 50 }).withMessage("First name cannot exceed 50 characters")
    .escape(),

  body("lastName")
    .notEmpty().withMessage("Last name is required")
    .isString().withMessage("Last name must be a string")
    .isLength({ max: 50 }).withMessage("last name cannot exceed 50 characters")
    .escape(),

  body("email")
    .notEmpty().withMessage("Email is required")
    .isEmail().withMessage("Please provide a valid email"),

  body("username")
    .notEmpty().withMessage("Username is required")
    .isString().withMessage("Username must be a string")
    .isLength({ min: 3, max: 30 }).withMessage("Username must be between 3 and 30 characters")
    .matches(/^[a-zA-Z0-9_]+$/).withMessage("Username can only contain letters, numbers and underscores")
    .escape(),

  body("bio")
    .optional()
    .isString().withMessage("Bio must be a string")
    .isLength({ max: 200 }).withMessage("Bio cannot exceed 200 characters")
    .escape(),
];

export const updateUserValidation = [
    body("firstName")
    .optional()
    .isString().withMessage("First name must be a string")
    .isLength({ max: 50 }).withMessage("First name cannot exceed 50 characters")
    .escape(),

  body("lastName")
    .optional()
    .isString().withMessage("Last name must be a string")
    .isLength({ max: 50 }).withMessage("last name cannot exceed 50 characters")
    .escape(),

  body("email")
    .optional()
    .isEmail().withMessage("Please provide a valid email"),

  body("username")
    .optional()
    .isString().withMessage("Username must be a string")
    .isLength({ min: 3, max: 30 }).withMessage("Username must be between 3 and 30 characters")
    .matches(/^[a-zA-Z0-9_]+$/).withMessage("Username can only contain letters, numbers and underscores")
    .escape(),

  body("bio")
    .optional()
    .isString().withMessage("Bio must be a string")
    .isLength({ max: 200 }).withMessage("Bio cannot exceed 200 characters")
    .escape(),
]
