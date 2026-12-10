import type { Request, Response, NextFunction } from "express";
import { signIn, signUp } from "../services/authService";
import { UserModel } from "../models/User";

export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    res.status(201).json(await signUp(req.body));
  } catch (error) {
    next(error);
  }
};

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    res.json(await signIn(req.body));
  } catch (error) {
    next(error);
  }
};

export const profile = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await UserModel.findById(req.userId);
    if (!user) {
      res.status(404).json({ message: "Account not found" });
      return;
    }
    res.json({ user: { id: user.id, name: user.name, email: user.email } });
  } catch (error) {
    next(error);
  }
};
