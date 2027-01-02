import { Router } from "express";
import * as userController from "./user.controller"
import { validateRequest } from "../../middleware/validateRequest";
import { createUserSchema } from "./user.validation";

export const userRouters = Router()

userRouters.post("/", validateRequest(createUserSchema), userController.createUser)
userRouters.get("/", userController.AllUser)
userRouters.get("/:id", userController.allUserById)