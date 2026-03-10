export type Status = "todo" | "in-progress" | "done";

export type Priority = "low" | "medium" | "high";

export interface Task {
  _id: string;
  title: string;
  description?: string;
  status: Status;
  priority: Priority;
  createdAt: string;
}