import { Router } from "express";
import multer from "multer";
import { profilePictureController } from "./profilePicture/controllers/profilePicture.controller";
import { userLoginController } from "./login/controllers/login.controller";
import { userAddressController } from "./address/controllers/address.controller";
import { userContactController } from "./contact/controllers/contact.controller";

export const UserRouter = Router();

const storage = multer.memoryStorage();
const upload = multer({ storage });

UserRouter.post("/user/:userId/profile-picture", upload.single("file"), profilePictureController.uploadProfilePicture);
UserRouter.post("/user/:userId/profile-picture", profilePictureController.uploadProfilePicture);
UserRouter.get("/user/:userId/profile-picture", profilePictureController.getProfilePictureUrl);
UserRouter.delete("/user/:userId/profile-picture", profilePictureController.deleteProfilePicture);

UserRouter.get("/login", userLoginController.userRead);
UserRouter.post("/login", userLoginController.userLogin);
UserRouter.put("/login", userLoginController.userLoginUpdate);

UserRouter.post("/addresses", userAddressController.createAddresses);
UserRouter.get("/addresses", userAddressController.readAddresses);
UserRouter.put("/addresses", userAddressController.updateAddresses);
UserRouter.delete("/addresses/:id", userAddressController.deleteAddress);

UserRouter.post("/contacts", userContactController.createContacts);
UserRouter.get("/contacts", userContactController.readContacts);
UserRouter.put("/contacts", userContactController.updateContacts);
UserRouter.delete("/contacts/:id", userContactController.deleteContact);
