import { model, models, Schema, type InferSchemaType } from "mongoose";

const userSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true, select: false }
  },
  { timestamps: true,   toJSON: {
    virtuals: true,
    transform: (_doc, value) => {
      const { _id, __v, passwordHash: _passwordHash, ...publicFields } = value;
      return { ...publicFields, id: _id.toString() };
    }
  } }
);

export type UserDocument = InferSchemaType<typeof userSchema> & { _id: { toString(): string } };
export const UserModel = models.User || model("User", userSchema);
