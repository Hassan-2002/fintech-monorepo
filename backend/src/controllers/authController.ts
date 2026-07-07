import { type Request, type Response } from "express";
import { UserModel } from "../config/schema";
export const loginController = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body || {};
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
    req.session.user = {
      id: user._id.toString(),
      username: user.username,
      email: user.email,
      subscriptionType: user?.subscriptionType,
      subscriptionStatus: user?.subscriptionStatus,
    };
    return res.status(200).json({ success: true });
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
          id: savedUser._id.toString(),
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

export const meController = (req: Request, res: Response) => {
  if (req.session && req.session.user) {
    return res.status(200).json(req.session.user);
  }
  return res.status(401).json({ success: false, message: "Not authenticated" });
};

export const logoutController = (req: Request, res: Response) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ message: "Failed to logout" });
    }
    res.clearCookie("connect.sid");
    return res.status(200).json({ success: true, message: "user logged out" });
  });
};
