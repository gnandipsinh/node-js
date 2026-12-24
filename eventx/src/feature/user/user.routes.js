
import express from "express";
import userController from "./user.controller.js";

const router = express.Router();

router.post("/register", userController.registerUser);

router.get("/all",userController.getAllUser);

Routes.get("/:id",userController.getById)

Routes.put("/UserUpdate/:id",userController.UpdateUser);

Routes.delete("/deleteUser/:id",userController.deleteUser)

export default router;
