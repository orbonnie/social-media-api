import { Request, Response, NextFunction } from "express";
import asyncHandler from "../utils/asyncHandler";
import ErrorResponse from "../utils/errorResponse";
import prisma from "../src/prismaClient";
import { validationResult } from "express-validator";

// @desc     Get all posts
// @route    GET /api/v1/posts
// @access   Public
export const getPosts = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    res.status(200).json(res.locals.parsedResponse);
  },
);

// @desc     Get single post
// @route    GET /api/v1/posts/:id
// @access   Public
export const getPost = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const id = parseInt(req.params.id as string);

    const data = await prisma.post.findUnique({where: {id}});

    if (!data) {
      return next(new ErrorResponse(`No post found with that id`, 404));
    }

    res.status(200).json({
      success: true,
      data: data,
    });
  },
);

// @desc     Create a post
// @route    POST /api/v1/posts
// @access   Private
export const addPost = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return next(new ErrorResponse(errors.array()[0].msg, 400));
    }

    const data = await prisma.post.create({data: req.body});

    res.status(201).json({
      success: true,
      data: data,
    });
  },
);

// @desc     Update a post
// @route    PUT /api/v1/posts/:id
// @access   Private
export const updatePost = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    const id = parseInt(req.params.id as string);

    if (!errors.isEmpty()) {
      return next(new ErrorResponse(errors.array()[0].msg, 400));
    }

    const data = await prisma.post.update({
      where: { id },
      data: req.body,
    });

    res.status(200).json({
      success: true,
      data: data,
    });
  },
);

// @desc     Delete a post
// @route    DELETE /api/v1/posts/:id
// @access   Private
export const deletePost = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const id = parseInt(req.params.id as string);

    const data = await prisma.post.delete({
      where: { id },
    });

    res.status(200).json({
      success: true,
      data: data,
    });
  },
);
