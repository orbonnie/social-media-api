import express from "express";
import {
  getComments,
  getComment,
  addComment,
  updateComment,
  deleteComment,
} from "../controllers/comments";

import prisma from "../src/prismaClient";
import queryParser from "../middleware/queryParser";
import { addCommentValidation, updateCommentValidation } from "../validation/comments";

const router = express.Router();

router
  .route("/")
  .get(queryParser(prisma.comment), getComments)
  .post(addCommentValidation, addComment);

router.route("/:id").get(getComment).put(updateCommentValidation, updateComment).delete(deleteComment);

export default router;
