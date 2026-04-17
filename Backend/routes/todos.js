const express = require("express");
const Todo = require("../models/todos");
const auth = require("../middleware/auth");

const router = express.Router();

router.post("/", auth, async (req, res) => {
  const todo = new Todo({
    title: req.body.title,
    userId: req.user.userId
  });

  await todo.save();
  res.json(todo);
});

router.get("/", auth, async (req, res) => {
  const todos = await Todo.find({ userId: req.user.userId });
  res.json(todos);
});

module.exports = router;