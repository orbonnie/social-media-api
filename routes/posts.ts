import express from "express";
import {
  getPosts,
  getPost,
  addPost,
  updatePost,
  deletePost,
} from "../controllers/posts";

import prisma from "../src/prismaClient";
import queryParser from "../middleware/queryParser";
import { addPostVaildation, updatePostValidation } from "../validation/posts";

const router = express.Router();

router.route("/").get(queryParser(prisma.post), getPosts).post(addPostVaildation, addPost);

router.route("/:id").get(getPost).put(updatePostValidation, updatePost).delete(deletePost);

export default router;
