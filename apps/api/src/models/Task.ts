import { model, models, Schema } from "mongoose";
import { priorities, taskStatuses } from "@taskora/shared";

const taskSchema = new Schema(
  {
    owner: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 120 },
    description: { type: String, default: "", maxlength: 2000 },
    priority: { type: String, enum: priorities, default: "medium" },
    status: { type: String, enum: taskStatuses, default: "todo" },
    category: { type: String, trim: true, maxlength: 40, default: "Personal" },
    dueDate: { type: Date, default: null }
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: (_doc, value) => {
        const { _id, __v: _version, owner: _owner, ...fields } = value;
        return { ...fields, id: _id.toString() };
      }
    }
  }
);

taskSchema.index({ owner: 1, dueDate: 1 });
export const TaskModel = models.Task || model("Task", taskSchema);
