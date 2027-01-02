import mongoose from "mongoose";

interface ITask {
  title: string;
  description?: string;
  status: string;
  completed: boolean;
}


const taskSchema = new mongoose.Schema<ITask>({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
  },
  status: {
    type: String,
    default: "pending",
  },
  completed: {
    type: Boolean,
    default: false,
  }
});

const Task = mongoose.model<ITask>("Task", taskSchema);

export default Task;