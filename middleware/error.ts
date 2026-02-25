import { Request, Response, NextFunction } from "express";
import chalk from "chalk";
import ErrorResponse from "../utils/errorResponse";

const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  let error = err;

  if (err.name === "PrismaClientKnownRequestError") {
    if (err.code === "P2000") {
      console.log(chalk.red("Value entered exceeds column length allowed"));

      error = new ErrorResponse(
        "Value entered exceeds column length allowed",
        400,
      );
    }

    if (err.code === "P2002") {
      console.log(chalk.red("Duplicate field value entered"));

      error = new ErrorResponse(
        "Duplicate field value entered",
        400,
      );
    }

    if (err.code === "P2003") {
      console.log(chalk.red("Invalid reference - related record not found"));

      error = new ErrorResponse(
        "Invalid reference - related record not found",
        400,
      );
    }

    if (err.code === "P2014") {
      console.log(chalk.red(
          "The record has related records and cannot be deleted",
        ));

      error = new ErrorResponse(
        "The record has related records and cannot be deleted",
        400,
      );
    }

    if (err.code === "P2025") {
      console.log(chalk.red("Record not found"));

      error = new ErrorResponse("Record not found", 404);
    }
  }

  if (err.name === "PrismaClientValidationError") {
    console.log(chalk.red("Invalid data provided"));

    error = new ErrorResponse("Invalid data provided", 400);
  }

  res.status(error.statusCode || 500).json({
    success: false,
    error: error.message || "Server Error",
  });
};

export default errorHandler;
