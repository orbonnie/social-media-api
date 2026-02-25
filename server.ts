import express, { Request, Response, NextFunction } from "express";
import dotenv from "dotenv";
import morgan from "morgan";
import chalk from "chalk";
import qs from "qs";
import helmet from "helmet";

dotenv.config({ path: "./config/config.env" });
const PORT = process.env.PORT;
const ENV = process.env.NODE_ENV;

// Connect to Database

// Import Routes
import users from "./routes/users";
import posts from "./routes/posts";
import comments from "./routes/comments";
import postLikes from "./routes/postLikes";
import commentLikes from "./routes/commentLikes";

// Import middleware
import errorHandler from "./middleware/error";

const app = express();

app.use(express.json());
app.set("query parser", (str: string) => qs.parse(str));

// Set Security headers
app.use(helmet());

// Mount Routes
app.use("/api/v1/users", users);
app.use("/api/v1/posts", posts);
app.use("/api/v1/comments", comments);
app.use("/api/v1/post-likes", postLikes);
app.use("/api/v1/comment-likes", commentLikes);

// Middleware
if (ENV === "development") {
  app.use(morgan("dev"));
}

app.use(errorHandler);

const server = app.listen(PORT, () =>
  console.log(chalk.magenta.bold(`Server running in ${ENV} on port ${PORT}`)),
);

// Catch promise rejections
process.on("unhandledRejection", (err: Error, promise: Promise<any>) => {
  console.log(chalk.red(`Error: ${err.message}`));
  console.log(`${err.stack}`);
  server.close(() => process.exit(1));
});
