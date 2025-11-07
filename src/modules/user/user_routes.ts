import Elysia from "elysia";
import { user_controller } from "./user_controller";

export const user_routes = (app: Elysia) =>
    app
        .post("/user", user_controller.create_user)