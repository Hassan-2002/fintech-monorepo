import mongoose from "mongoose";
import { request, type Request, type Response } from "express";
import UserModel from "../config/schema";

export const loginController = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "email or password not received" });
    }
    const user = await UserModel.findOne({ email: email });
    if (!user) {
      return res.status(400).json({ message: "user not found" });
    }
    if (user.password !== password) {
      return res.status(400).json({ message: "wrong password" });
    }
    return res.status(200).json({
      success: true,
      data: {
        user: {
          id: user._id,
          username: user.username,
          email: user.email,
          subscriptionType: user.subscriptionType,
          subscriptionStatus: user.subscriptionStatus,
        },
      },
    });
  } catch (err: any) {
    console.log(err.message);
  }
};

export const signupController = async (req: Request, res: Response) => {
  try {
    const { email, password, username } = req.body;
    if (!email || !password || !username) {
      return res.status(400).json({ message: "all fields required" });
    }
    const user = await UserModel.findOne({ email });
    if (user) {
      return res.status(400).json({ message: "user already exists" });
    }
    const newUser = new UserModel({ email, password, username });
    const savedUser = await newUser.save();
    return res.status(200).json({
      success: true,
      data: {
        user: {
          id: savedUser._id,
          username: savedUser.username,
          email: savedUser.email,
          subscriptionType: savedUser.subscriptionType,
          subscriptionStatus: savedUser.subscriptionStatus,
        },
      },
    });
  } catch (err: any) {
    console.log(err.message);
  }
};
