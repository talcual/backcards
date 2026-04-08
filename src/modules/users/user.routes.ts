
/**
 * Archivo: src/modules/users/user.routes.ts
 * Descripción: Define las rutas para la gestión de usuarios.
 * Autor: [Tu Nombre]
 * Fecha: [Fecha de creación]
 */

import { userController } from "./user.controller";


export const userRouter = (expressInstance: any) => {

    const Router = expressInstance.Router();

    Router.get("/", userController.getAllUsers);
    Router.post("/", userController.createUser);
    Router.get("/:id", userController.getUserById);
    Router.put("/:id", userController.updateUser);
    Router.delete("/:id", userController.deleteUser);

    return Router;

}