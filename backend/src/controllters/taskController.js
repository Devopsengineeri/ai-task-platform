import Task from "../models/Task.js";

// title: Create a new task
// description: This endpoint allows an authenticated user to create a new task by providing a title and an optional description. The task is associated with the user who created it and is stored in the database with a default status of "pending".
// public: public

const createTask = async (req, res) => {
  try {
    const { title, description } = req.body;
    if (!title) {
      return res
        .status(400)
        .json({ message: "Please provide a title for the task" });
    }
    const task = await Task.create({
      user: req.user.id,
      title,
      description,
    });
    return res.status(201).json({ message: "Task created successfully", task });
  } catch (error) {
    return res.status(500).json({ message: "Error creating task" });
  }
};

// title :  update the task
// description : update the task by id, only the owner of the task can update it
// public : public

const updateTask = async (req, res) => {
  try {
    const { title, description } = req.body;
    console.log(title, description, "scafffg");
    if (!title || !description) {
      return res.status(400).json({
        message: "Please provide a title and description for the task",
      });
    }

    const task = await Task.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
      },
      {
        title,
        description,
      },
      { new: true, runValidators: true },
    );
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    return res.json({ message: "Task updated successfully", task });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Error updating task", error: error.message });
  }
};

// title : delete the task
// description : delete the task by id, only the owner of the task can delete it
// public : public

const deletedTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
    return res.json({ message: "Task deleted successfully", task });
  } catch (error) {
    return res.status(500).json({ message: "Error updating task" });
  }
};

// title : get all tasks of the user
// description : get all tasks of the user, only the owner of the task can get it
// public : public

const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user.id });
    return res.json({ tasks });
  } catch (error) {
    return res.status(500).json({ message: "Error fetching tasks" });
  }
};

// title : run the task
// description : run the task by id, only the owner of the task can run it, the task status will be updated to "running" and after 5 seconds it will be updated to "completed" with a result message
// public : public
const runTask = async (req, res) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user.id,
    });
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
    // Simulate task execution
    task.status = "running";
    await task.save();

    // Simulate async work (replace with real logic)
    setTimeout(async () => {
      task.status = "completed";
      task.result = `Task "${task.title}" finished at ${new Date().toISOString()}`;
      await task.save();
    }, 5000); // Simulate a 5-second task execution
    return res.json({ message: "Task is running", task });
  } catch (error) {
    return res.status(500).json({ message: "Error running task" });
  }
};

export { createTask, updateTask, deletedTask, getTasks, runTask };
