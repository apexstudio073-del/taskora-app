import { z } from "zod";

export const priorities = ["low", "medium", "high"] as const;
export const taskStatuses = ["todo", "in_progress", "completed"] as const;

export const signUpSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(254),
  password: z.string().min(8).max(128)
});

export const signInSchema = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(8).max(128)
});

export const taskInputSchema = z.object({
  title: z.string().trim().min(1).max(120),
  description: z.string().trim().max(2000).default(""),
  priority: z.enum(priorities).default("medium"),
  status: z.enum(taskStatuses).default("todo"),
  category: z.string().trim().max(40).default("Personal"),
  dueDate: z.string().datetime().nullable().default(null)
});

export const taskUpdateSchema = taskInputSchema.partial();

export type Priority = (typeof priorities)[number];
export type TaskStatus = (typeof taskStatuses)[number];
export type SignUpInput = z.infer<typeof signUpSchema>;
export type SignInInput = z.infer<typeof signInSchema>;
export type TaskInput = z.infer<typeof taskInputSchema>;
export type Task = TaskInput & {
  id: string;
  createdAt: string;
  updatedAt: string;
};
export type User = {
  id: string;
  name: string;
  email: string;
};
