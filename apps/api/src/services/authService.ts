import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { UserModel } from "../models/User";
import { env } from "../config/env";
import type { SignInInput, SignUpInput } from "@taskora/shared";

const publicUser = (user: { _id: { toString(): string }; name: string; email: string }) => ({
  id: user._id.toString(),
  name: user.name,
  email: user.email
});

const issueToken = (id: string): string =>
  jwt.sign({}, env.jwtSecret, { subject: id, expiresIn: env.jwtExpiresIn as jwt.SignOptions["expiresIn"] });

export const signUp = async (input: SignUpInput) => {
  const email = input.email.toLowerCase();
  if (await UserModel.exists({ email })) {
    const error = new Error("An account with this email already exists");
    Object.assign(error, { status: 409 });
    throw error;
  }
  const user = await UserModel.create({
    name: input.name,
    email,
    passwordHash: await bcrypt.hash(input.password, 12)
  });
  return { token: issueToken(user._id.toString()), user: publicUser(user) };
};

export const signIn = async (input: SignInInput) => {
  const user = await UserModel.findOne({ email: input.email.toLowerCase() }).select("+passwordHash");
  if (!user || !(await bcrypt.compare(input.password, user.passwordHash))) {
    const error = new Error("Email or password is incorrect");
    Object.assign(error, { status: 401 });
    throw error;
  }
  return { token: issueToken(user._id.toString()), user: publicUser(user) };
};
