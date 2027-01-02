import Task from "../models/task.model.js";

export const createTask = async (taskData: {
  title: string;
  description?: string;
}) => {
  const task = await Task.create(taskData);

  return task;
};