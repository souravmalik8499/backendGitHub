// const express = require("express");
// const userRouter = require("./user.router");
// const repoRouter = require("./repo.router");
// const issueRouter = require("./issue.router");

// const mainRouter = express.Router();

// mainRouter.use(userRouter);
// mainRouter.use(repoRouter);
// mainRouter.use(issueRouter);

// mainRouter.get("/", (req, res) => {
//   res.send("Welcome!");
// });

// module.exports = mainRouter;

const express = require("express");
const userRouter = require("./user.router");
const repoRouter = require("./repo.router");
const issueRouter = require("./issue.router");

const mainRouter = express.Router();

// Write main paths here
mainRouter.use("/users", userRouter);
mainRouter.use("/repos", repoRouter);
mainRouter.use("/issue", issueRouter);

mainRouter.get("/", (req, res) => {
  res.send("Welcome!");
});

module.exports = mainRouter;
