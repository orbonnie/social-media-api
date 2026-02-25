import express from "express";
import {
  getUsers,
  getUser,
  addUser,
  updateUser,
  deleteUser,
} from "../controllers/users";

import prisma from "../src/prismaClient";
import queryParser from "../middleware/queryParser";
import { addUserValidation, updateUserValidation } from "../validation/users";

const router = express.Router();

router.route("/").get(queryParser(prisma.user), getUsers).post(addUserValidation, addUser);

router.route("/:id").get(getUser).put(updateUserValidation, updateUser).delete(deleteUser);

export default router;
