import { body } from "express-validator";

export const addPostVaildation = [
  body("title")
    .notEmpty().withMessage("A title is required")
    .isString().withMessage("The title must be text")
    .isLength({min: 2, max: 100}).withMessage("the title must be between 2-100 characters")
    .escape(),

  body("body")
    .notEmpty().withMessage("Post content is required")
    .isString().withMessage("Post content must be a text")
    .isLength({min:2, max: 1000}).withMessage("Post content must be between 2-1000 characters")
    .escape(),

  body("authorId")
    .exists().withMessage("AuthorId is required")
    .isInt().withMessage("Author ID must be a number"),

  body("published")
    .optional()
    .isBoolean().withMessage("Publish must be a boolean value")
];

export const updatePostValidation = [
  body("title")
    .optional()
    .isString().withMessage("The title must be text")
    .isLength({min: 2, max: 100}).withMessage("the title must be between 2-100 characters")
    .escape(),

  body("body")
    .optional()
    .isString().withMessage("Post content must be a text")
    .isLength({min:2, max: 1000}).withMessage("Post content must be between 2-1000 characters")
    .escape(),

  body("published")
    .optional()
    .isBoolean().withMessage("Publish must be a boolean value")
];
