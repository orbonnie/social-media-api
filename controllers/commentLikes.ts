import { Request, Response, NextFunction } from "express";
import asyncHandler from "../utils/asyncHandler";
import ErrorResponse from "../utils/errorResponse";
import prisma from "../src/prismaClient";

// @desc     Get all comment likes
// @route    GET /api/v1/comment-likes
// @access   Public
export const getCommentLikes = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    res.status(200).json(res.locals.parsedResponse);
  },
);

// @desc     Get single comment like
// @route    GET /api/v1/comment-likes/:userId/:commentId
// @access   Public
export const getCommentLike = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const userId = parseInt(req.params.userId as string);
    const commentId = parseInt(req.params.commentId as string);

    const data = await prisma.commentLike.findUnique({
      where: {
        userId_commentId: {
          userId,
          commentId
        }
      }
    });

    if (!data) {
      return next(new ErrorResponse(`No comment like found with that id`, 404));
    }

    res.status(200).json({
      success: true,
      data: data,
    });
  },
);

// @desc     Create a comment like
// @route    POST /api/v1/comment-likes
// @access   Private
export const addCommentLike = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const data = await prisma.commentLike.create({data: req.body});

    res.status(201).json({
      success: true,
      data: data,
    });
  },
);

// @desc     Delete a comment like
// @route    DELETE /api/v1/comment-likes/:userId/:commentId
// @access   Private
export const deleteCommentLike = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const userId = parseInt(req.params.userId as string);
    const commentId = parseInt(req.params.commentId as string);

    const data = await prisma.commentLike.delete({
      where: {
        userId_commentId: {
          userId,
          commentId
        }
      }
    });

    res.status(200).json({
      success: true,
      data: data,
    });
  },
);
