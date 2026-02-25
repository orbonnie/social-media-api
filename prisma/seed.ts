import dotenv from "dotenv";
dotenv.config({ path: "./config/config.env" });
import prisma from "../src/prismaClient";

const users = [
  {
    firstName: "John",
    lastName: "Smith",
    email: "john.smith@email.com",
    username: "johnsmith",
    bio: "Love hiking and photography",
  },
  {
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@email.com",
    username: "johndoe",
    bio: "Software engineer by day",
  },
  {
    firstName: "Jane",
    lastName: "Smith",
    email: "jane.smith@email.com",
    username: "janesmith",
    bio: "Coffee enthusiast",
  },
  {
    firstName: "Sarah",
    lastName: "Connor",
    email: "sarah.connor@email.com",
    username: "sarahconnor",
    bio: "Fitness and wellness",
  },
  {
    firstName: "Mike",
    lastName: "Johnson",
    email: "mike.johnson@email.com",
    username: "mikejohnson",
    bio: "Traveller and foodie",
  },
  {
    firstName: "Emily",
    lastName: "Davis",
    email: "emily.davis@email.com",
    username: "emilydavis",
    bio: null,
  },
  {
    firstName: "Chris",
    lastName: "Brown",
    email: "chris.brown@email.com",
    username: "chrisbrown",
    bio: "Music and art lover",
  },
  {
    firstName: "Anna",
    lastName: "Wilson",
    email: "anna.wilson@email.com",
    username: "annawilson",
    bio: "Reading and writing",
  },
  {
    firstName: "Tom",
    lastName: "Miller",
    email: "tom.miller@email.com",
    username: "tommiller",
    bio: null,
  },
  {
    firstName: "Lisa",
    lastName: "Taylor",
    email: "lisa.taylor@email.com",
    username: "lisataylor",
    bio: "Yoga and meditation",
  },
];

const main = async () => {
  console.log("Seeding...");

  for (const user of users) {
    await prisma.user.upsert({
      where: { email: user.email },
      update: {},
      create: user,
    });
  }

  // Fetch users for reference
  const john = await prisma.user.findUnique({
    where: { email: "john.smith@email.com" },
  });
  const jane = await prisma.user.findUnique({
    where: { email: "jane.smith@email.com" },
  });
  const mike = await prisma.user.findUnique({
    where: { email: "mike.johnson@email.com" },
  });
  const sarah = await prisma.user.findUnique({
    where: { email: "sarah.connor@email.com" },
  });
  const chris = await prisma.user.findUnique({
    where: { email: "chris.brown@email.com" },
  });

  const posts = [
    {
      title: "My first hike",
      body: "Had an amazing time on the trails today",
      published: true,
      authorId: john!.id,
    },
    {
      title: "Best coffee shops in town",
      body: "Here are my top picks for coffee this week",
      published: true,
      authorId: jane!.id,
    },
    {
      title: "Travel tips for beginners",
      body: "Everything I wish I knew before my first trip",
      published: true,
      authorId: mike!.id,
    },
    {
      title: "My workout routine",
      body: "How I stay consistent with fitness",
      published: false,
      authorId: sarah!.id,
    },
    {
      title: "Trail photography tips",
      body: "How to take great photos while hiking",
      published: true,
      authorId: john!.id,
    },
    {
      title: "Best music festivals",
      body: "My top picks for music festivals this year",
      published: true,
      authorId: chris!.id,
    },
  ];

  for (const post of posts) {
    await prisma.post.upsert({
      where: { id: posts.indexOf(post) + 1 },
      update: {},
      create: post,
    });
  }

  // Fetch posts for reference
  const post1 = await prisma.post.findFirst({
    where: { title: "My first hike" },
  });
  const post2 = await prisma.post.findFirst({
    where: { title: "Best coffee shops in town" },
  });
  const post3 = await prisma.post.findFirst({
    where: { title: "Travel tips for beginners" },
  });
  const post5 = await prisma.post.findFirst({
    where: { title: "Trail photography tips" },
  });

  const comments = [
    {
      body: "Great post! Which trail was this?",
      authorId: jane!.id,
      postId: post1!.id,
    },
    { body: "I love hiking too!", authorId: mike!.id, postId: post1!.id },
    {
      body: "Have you tried the new place on Main St?",
      authorId: john!.id,
      postId: post2!.id,
    },
    {
      body: "These tips are super helpful!",
      authorId: sarah!.id,
      postId: post3!.id,
    },
    {
      body: "Amazing photos on your last hike!",
      authorId: jane!.id,
      postId: post5!.id,
    },
  ];

  for (const comment of comments) {
    await prisma.comment.upsert({
      where: { id: comments.indexOf(comment) + 1 },
      update: {},
      create: comment,
    });
  }

  // Fetch comments for reference
  const comment1 = await prisma.comment.findFirst({
    where: { body: "Great post! Which trail was this?" },
  });
  const comment3 = await prisma.comment.findFirst({
    where: { body: "Have you tried the new place on Main St?" },
  });

  const postLikes = [
    { userId: jane!.id, postId: post1!.id },
    { userId: mike!.id, postId: post1!.id },
    { userId: sarah!.id, postId: post2!.id },
    { userId: john!.id, postId: post3!.id },
  ];

  for (const like of postLikes) {
    await prisma.postLike.upsert({
      where: { userId_postId: { userId: like.userId, postId: like.postId } },
      update: {},
      create: like,
    });
  }

  const commentLikes = [
    { userId: mike!.id, commentId: comment1!.id },
    { userId: sarah!.id, commentId: comment3!.id },
  ];

  for (const like of commentLikes) {
    await prisma.commentLike.upsert({
      where: {
        userId_commentId: { userId: like.userId, commentId: like.commentId },
      },
      update: {},
      create: like,
    });
  }

  console.log("Seeding complete");
};

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
