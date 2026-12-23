import { Router } from "express";
import { usersListGet, usersCreateGet, usersCreatePost } from "../controllers/usersController";


const usersRouter = Router()

usersRouter.get("/", usersListGet);
usersRouter.get("/create", usersCreateGet);
usersRouter.post("/create", usersCreatePost);
usersRouter.get("/:id/update", )
usersRouter.post("/:id/update", )

export { usersRouter };