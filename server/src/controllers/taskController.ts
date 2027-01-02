import { Request, Response } from "express";
import { createTask as createTaskService } from "../services/task.service.js";

export const createTask = async (req: Request, res: Response) => {
  const { title, description } = req.body
  const task = await createTaskService({ title, description })

  return res.status(201).json(task)
}