import { Router } from "express";
import { userLoginController } from "./login/controllers/login.controller";
import { userAddressController } from "./address/controllers/address.controller";
import { userContactController } from "./contact/controllers/contact.controller";

export const UserRouter = Router();

UserRouter.get("/:user/login", userLoginController.userRead);
UserRouter.post("/:user/login", userLoginController.userLogin);
UserRouter.put("/:user/login", userLoginController.userLoginUpdate);

UserRouter.post("/:user/addresses", userAddressController.createAddresses);
UserRouter.get("/:user/addresses", userAddressController.readAddresses);
UserRouter.put("/:user/addresses", userAddressController.updateAddresses);
UserRouter.post("/:user/addresses/delete", userAddressController.deleteAddresses);

UserRouter.post("/:user/contacts", userContactController.createContacts);
UserRouter.get("/:user/contacts", userContactController.readContacts);
UserRouter.put("/:user/contacts", userContactController.updateContacts);
UserRouter.post("/:user/contacts/delete", userContactController.deleteContacts);
