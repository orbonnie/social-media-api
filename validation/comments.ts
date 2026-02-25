import { body } from "express-validator";

export const addCommentValidation = [
  body("body")
    .notEmpty().withMessage("A comment cannot be empty")
    .isString().withMessage("A comment must be text")
    .isLength({max: 240}).withMessage("A comment cannot exceed 240 characters")
    .escape(),

  body("authorId")
    .exists().withMessage("AuthorId is required")
    .isInt().withMessage("AuthorId must be a number"),

  body("postId")
    .exists().withMessage("PostId is required")
    .isInt().withMessage("PostId must be a number")
];

export const updateCommentValidation = [
  body("body")
    .optional()
    .isString().withMessage("A comment must be text")
    .isLength({max: 240}).withMessage("A comment cannot exceed 240 characters")
    .escape()
];