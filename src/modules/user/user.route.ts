import { Router } from "express";
import * as userController from "./user.controller"

export const userRouters = Router()

userRouters.post("/", userController.createUser)
userRouters.get("/", userController.AllUser)
userRouters.get("/:id", userController.allUserById)