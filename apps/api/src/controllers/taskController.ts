import type { Request, Response, NextFunction } from "express";
import * as taskService from "../services/taskService";

export const list = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const tasks = await taskService.listTasks(
      req.userId!,
      String(req.query.search ?? ""),
      String(req.query.status ?? ""),
      String(req.query.priority ?? ""),
      String(req.query.category ?? "")
    );
    res.json({ tasks });
  } catch (error) {
    next(error);
  }
};

export const create = async (req: Request, res: Response, next: NextFunction) => {
  try {
    res.status(201).json({ task: await taskService.createTask(req.userId!, req.body) });
  } catch (error) {
    next(error);
  }
};

export const update = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = String(req.params.id);
    const task = await taskService.updateTask(req.userId!, id, req.body);
    if (!task) {
      res.status(404).json({ message: "Task not found" });
      return;
    }
    res.json({ task });
  } catch (error) {
    next(error);
  }
};

export const remove = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = String(req.params.id);
    const task = await taskService.deleteTask(req.userId!, id);
    if (!task) {
      res.status(404).json({ message: "Task not found" });
      return;
    }
    res.status(204).end();
  } catch (error) {
    next(error);
  }
};
