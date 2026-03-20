import { Router } from "express";
import { getTasks, createTask, updatetask, deleteTask } from "../controllers/task.controller.js";

const router = Router()

router.get("/", getTasks)
router.post("/", createTask)
router.put("/:id", updatetask)
router.delete("/:id", deleteTask)

export default router
