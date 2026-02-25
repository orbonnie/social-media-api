import express from "express";
import {
  getPostLikes,
  getPostLike,
  addPostLike,
  deletePostLike,
} from "../controllers/postLikes";

import prisma from "../src/prismaClient";
import queryParser from "../middleware/queryParser";

const router = express.Router();

router
  .route("/")
  .get(queryParser(prisma.postLike), getPostLikes)
  .post(addPostLike);

router
  .route("/:userId/:postId")
  .get(getPostLike)
  .delete(deletePostLike);

export default router;
