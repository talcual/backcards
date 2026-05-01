/**
 * Archivo: src/modules/rooms/room.routes.ts
 * Descripción: Define las rutas para la gestión de salas.
 * Autor: [Tu Nombre]
 * Fecha: [Fecha de creación]
 */

import { roomController } from "./room.controller";

export const roomRouter = (expressInstance: any) => {
    const Router = expressInstance.Router();

    Router.get("/", roomController.getAllRooms);
    Router.post("/", roomController.createRoom);
    Router.get("/:id", roomController.getRoomById);
    Router.put("/:id", roomController.updateRoom);
    Router.delete("/:id", roomController.deleteRoom);

    return Router;
};
