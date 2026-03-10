import { Request, Response } from "express";
import { Task } from "../models/task.model";

export const createTask = async (req: Request, res: Response) => {
  try {
    const task = await Task.create(req.body);
    res.status(201).json({
      success: true,
      data: task
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const getTasks = async (req: Request, res: Response) => {
  try {

    const page = Number(req.query.page) || 1
    const limit = Number(req.query.limit) || 5
    const status = req.query.status
    const search = req.query.search
    const query: any = {}
    if (status) query.status = status

    if (search) {
      query.title = { $regex: search, $options: "i" }
    }

    const total = await Task.countDocuments(query)

    const tasks = await Task.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)

    res.json({
      tasks,
      total,
      page,
      totalPages: Math.ceil(total / limit)
    })

  } catch (error) {
    res.status(500).json({ message: "Server error" })
  }
}

export const updateTaskStatus = async (req: Request, res: Response) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );

    res.json(task);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const deleteTask = async (req: Request, res: Response) => {
  try {
    await Task.findByIdAndDelete(req.params.id);

    res.json({ message: "Task deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};