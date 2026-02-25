import express from "express";
import {
  getCommentLikes,
  getCommentLike,
  addCommentLike,
  deleteCommentLike,
} from "../controllers/commentLikes";

import prisma from "../src/prismaClient";
import queryParser from "../middleware/queryParser";

const router = express.Router();

router
  .route("/")
  .get(queryParser(prisma.commentLike), getCommentLikes)
  .post(addCommentLike);

router
  .route("./:userId/:commentId")
  .get(getCommentLike)
  .delete(deleteCommentLike);

export default router;
