import type { TaskInput } from "@taskora/shared";
import { TaskModel } from "../models/Task";

export const listTasks = (owner: string, search?: string, status?: string, priority?: string, category?: string) => {
  const filter: Record<string, unknown> = { owner };
  if (status) filter.status = status;
  if (priority) filter.priority = priority;
  if (category) filter.category = category;
  if (search?.trim()) filter.title = { $regex: escapeRegex(search.trim()), $options: "i" };
  return TaskModel.find(filter).sort({ dueDate: 1, createdAt: -1 });
};

const escapeRegex = (value: string): string => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const createTask = (owner: string, input: TaskInput) =>
  TaskModel.create({ ...input, dueDate: input.dueDate ? new Date(input.dueDate) : null, owner });

export const updateTask = (owner: string, id: string, input: Partial<TaskInput>) =>
  TaskModel.findOneAndUpdate(
    { _id: id, owner },
    { ...input, ...(input.dueDate !== undefined ? { dueDate: input.dueDate ? new Date(input.dueDate) : null } : {}) },
    { new: true, runValidators: true }
  );

export const deleteTask = (owner: string, id: string) => TaskModel.findOneAndDelete({ _id: id, owner });
