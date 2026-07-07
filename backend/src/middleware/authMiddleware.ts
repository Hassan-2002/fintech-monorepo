import type { Request, Response, NextFunction } from "express";

declare module "express-session" {
  interface SessionData {
    user: {
      id: string | any; // Supports MongoDB ObjectId
      username: string;
      email: string;
      subscriptionType: string | null | undefined;
      subscriptionStatus: string | null | undefined;
    };
  }
}

export const isAuth = (req: Request, res: Response, next: NextFunction) => {
  if (!req.session || !req.session.user) {
    return res.status(400).json({ success: false, message: "auth failed" });
  }
  next();
};
