import prisma from "../src/prismaClient";
import { Request, Response, NextFunction } from "express";
import asyncHandler from "../utils/asyncHandler";
import ErrorResponse from "../utils/errorResponse";
import { validationResult } from "express-validator";

// @desc     Get all users
// @route    GET /api/v1/users
// @access   Public
export const getUsers = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    res.status(200).json(res.locals.parsedResponse);
  },
);

// @desc     Get single user
// @route    GET /api/v1/users/:id
// @access   Public
export const getUser = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const id = parseInt(req.params.id as string);

    const data = await prisma.user.findUnique({ where: { id } });

    if (!data) {
      return next(new ErrorResponse(`No user found with that id`, 404));
    }

    res.status(200).json({
      success: true,
      data: data,
    });
  },
);

// @desc     Create a user
// @route    POST /api/v1/users
// @access   Private
export const addUser = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return next(new ErrorResponse(errors.array()[0].msg, 400));
    }

    const data = await prisma.user.create({ data: req.body });

    res.status(201).json({
      success: true,
      data: data,
    });
  },
);

// @desc     Update a user
// @route    PUT /api/v1/users/:id
// @access   Private
export const updateUser = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return next(new ErrorResponse(errors.array()[0].msg, 400));
    }

    const id = parseInt(req.params.id as string);
    const data = await prisma.user.update({
      where: { id: id },
      data: req.body,
    });

    res.status(200).json({
      success: true,
      data: data,
    });
  },
);

// @desc     Delete a user
// @route    DELETE /api/v1/users/:id
// @access   Private
export const deleteUser = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const id = parseInt(req.params.id as string);

    const data = await prisma.user.delete({ where: { id } });

    res.status(200).json({
      success: true,
      data: data,
    });
  },
);
