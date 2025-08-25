import express, { Router } from "express"
import { loginAdmin, loginUser, registerUser } from "../controllers/user.controller.js";

const userRouter=Router();

userRouter.post("/register", registerUser);
userRouter.post('/login',loginUser);
userRouter.post("/admin", loginAdmin);


export default userRouter;