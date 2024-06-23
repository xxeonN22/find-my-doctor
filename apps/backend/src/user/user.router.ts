import { Router } from "express";
import multer from "multer";
import { profilePictureController } from "./profilePicture/controllers/profilePicture.controller";

export const UserRouter = Router();

const storage = multer.memoryStorage();
const upload = multer({ storage });

UserRouter.post("/:userId/profile-picture", upload.single("file"), profilePictureController.upoloadProfilePicture);
UserRouter.get("/:userId/profile-picture", profilePictureController.getProfilePicture);
UserRouter.delete("/:userId/profile-picture", profilePictureController.deleteProfilePicture);
