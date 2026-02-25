import { Request, Response, NextFunction } from "express";
import asyncHandler from "../utils/asyncHandler";
import ErrorResponse from "../utils/errorResponse";
import prisma from "../src/prismaClient";

// @desc     Get all post likes
// @route    GET /api/v1/post-likes
// @access   Public
export const getPostLikes = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    res.status(200).json(res.locals.parsedResponse);
  },
);

// @desc     Get single post like
// @route    GET /api/v1/post-likes/:userId/:postId
// @access   Public
export const getPostLike = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const userId = parseInt(req.params.userId as string);
    const postId = parseInt(req.params.postId as string);

    const data = await prisma.postLike.findUnique({
      where: {
        userId_postId:{
          userId,
          postId
        }
      }
    });

    if (!data) {
      return next(new ErrorResponse(`No post like found with that id`, 404));
    }

    res.status(200).json({
      success: true,
      data: data,
    });
  },
);

// @desc     Create a post like
// @route    POST /api/v1/post-likes
// @access   Private
export const addPostLike = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const data = await prisma.postLike.create({data: req.body});

    res.status(201).json({
      success: true,
      data: data,
    });
  },
);

// @desc     Delete a post like
// @route    DELETE /api/v1/post-likes/:userId/:postId
// @access   Private
export const deletePostLike = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const userId = parseInt(req.params.userId as string);
    const postId = parseInt(req.params.postId as string);

    const data = await prisma.postLike.delete({
      where: {
        userId_postId: {
          userId,
          postId
        }
      }
    });

    res.status(200).json({
      success: true,
      data: data,
    });
  },
);
