import "express-session";
import { UserType } from "./enum";

declare module "express-session" {
  interface SessionData {
    userId: number;
    userType: UserType;
  }
}
