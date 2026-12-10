import { create } from "zustand";
import type { Task, TaskInput } from "@taskora/shared";
import { api } from "@/lib/api";

type TaskState = {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  fetchTasks: () => Promise<void>;
  saveTask: (input: TaskInput | Partial<TaskInput>, id?: string) => Promise<Task>;
  toggleTask: (task: Task) => Promise<void>;
  removeTask: (id: string) => Promise<void>;
  clearError: () => void;
};

const messageFrom = (error: unknown) => {
  if (typeof error === "object" && error !== null && "response" in error) {
    const response = (error as { response?: { data?: { message?: string } } }).response;
    if (response?.data?.message) return response.data.message;
  }
  return "Something went wrong. Please try again.";
};

export const useTaskStore = create<TaskState>((set, get) => ({
  tasks: [],
  loading: false,
  error: null,
  fetchTasks: async () => {
    set({ loading: true, error: null });
    try {
      const { data } = await api.get<{ tasks: Task[] }>("/tasks");
      set({ tasks: data.tasks });
    } catch (error) {
      set({ error: messageFrom(error) });
    } finally {
      set({ loading: false });
    }
  },
  saveTask: async (input, id) => {
    try {
      const { data } = id
        ? await api.patch<{ task: Task }>(`/tasks/${id}`, input)
        : await api.post<{ task: Task }>("/tasks", input);
      const task = data.task;
      set((state) => ({
        tasks: id
          ? state.tasks.map((item) => item.id === id ? task : item)
          : [task, ...state.tasks],
        error: null
      }));
      return task;
    } catch (error) {
      const message = messageFrom(error);
      set({ error: message });
      throw new Error(message);
    }
  },
  toggleTask: async (task) => {
    const updated = await get().saveTask(
      { status: task.status === "completed" ? "todo" : "completed" },
      task.id
    );
    set((state) => ({ tasks: state.tasks.map((item) => item.id === task.id ? updated : item) }));
  },
  removeTask: async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      set((state) => ({ tasks: state.tasks.filter((task) => task.id !== id), error: null }));
    } catch (error) {
      const message = messageFrom(error);
      set({ error: message });
      throw new Error(message);
    }
  },
  clearError: () => set({ error: null })
}));
