const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Task = require("./models/Task");

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(
    "mongodb://tisha:tisha123@ac-0vkagaa-shard-00-00.qcrejtj.mongodb.net:27017,ac-0vkagaa-shard-00-01.qcrejtj.mongodb.net:27017,ac-0vkagaa-shard-00-02.qcrejtj.mongodb.net:27017/?ssl=true&replicaSet=atlas-s0qsmy-shard-0&authSource=admin&appName=Cluster0"
  )
  .then(() => console.log("MongoDB Connected 😎"))
  .catch((err) => console.log(err));


// GET TASKS
app.get("/tasks", async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});


// ADD TASK
app.post("/tasks", async (req, res) => {
  const newTask = new Task({
    text: req.body.text,
  });

  await newTask.save();

  res.json(newTask);
});


// DELETE TASK
app.delete("/tasks/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);

  res.json({ message: "Task deleted" });
});


app.listen(5000, () => {
  console.log("Server running on port 5000");
});