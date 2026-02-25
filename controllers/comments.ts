import { Request, Response, NextFunction } from "express";
import asyncHandler from "../utils/asyncHandler";
import ErrorResponse from "../utils/errorResponse";
import { validationResult } from "express-validator";
import prisma from "../src/prismaClient";

// @desc     Get all comments
// @route    GET /api/v1/comments
// @access   Public
export const getComments = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {

    res.status(200).json(res.locals.parsedResponse);
  },
);

// @desc     Get single comment
// @route    GET /api/v1/comments/:id
// @access   Public
export const getComment = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const id = parseInt(req.params.id as string);

    const data = await prisma.comment.findUnique({where: {id}});

    if (!data) {
      return next(new ErrorResponse(`No comment found with that id`, 404));
    }

    res.status(200).json({
      success: true,
      data: data,
    });
  },
);

// @desc     Create a comment
// @route    POST /api/v1/comments
// @access   Private
export const addComment = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return next(new ErrorResponse(errors.array()[0].msg, 400));
    }

    const data = await prisma.comment.create({data: req.body});

    res.status(201).json({
      success: true,
      data: data,
    });
  },
);

// @desc     Update a comment
// @route    PUT /api/v1/comments/:id
// @access   Private
export const updateComment = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const id = parseInt(req.params.id as string);
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return next(new ErrorResponse(errors.array()[0].msg, 400));
    }

    const data = await prisma.comment.update({
      where: {id},
      data: req.body
    });

    res.status(200).json({
      success: true,
      data: data,
    });
  },
);

// @desc     Delete a comment
// @route    DELETE /api/v1/comments/:id
// @access   Private
export const deleteComment = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const id = parseInt(req.params.id as string);

    const data = await prisma.comment.delete({where: {id}});

    res.status(200).json({
      success: true,
      data: data,
    });
  },
);
