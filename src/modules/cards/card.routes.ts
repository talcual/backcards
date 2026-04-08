
/**
 * Archivo: src/modules/cards/card.routes.ts
 * Descripción: Define las rutas para la gestión de tarjetas.
 * Autor: [Tu Nombre]
 * Fecha: [Fecha de creación]
 */

import { cardController } from "./card.controller";


export const cardRouter = (expressInstance: any) => {

    const Router = expressInstance.Router();

    Router.post("/transfer", cardController.transferCard);

    Router.get("/", cardController.getAllCards);
    Router.post("/", cardController.createCard);
    Router.get("/:id", cardController.getCardById);
    Router.put("/:id", cardController.updateCard);
    Router.delete("/:id", cardController.deleteCard);



    return Router;

}