
import { cardService } from "./card.service";

const { getAllCards, createCard, getCardById, updateCard, deleteCard, transferCard } = cardService;

export const cardController = {
    getAllCards: async (req: any, res: any) => {
        let cards = await getAllCards();
        res.json({ message: "Lista de tarjetas", data: cards });
    },
    createCard: async (req: any, res: any) => {

        let userData = req.body;

        await createCard(userData);

        res.json({ message: "Tarjeta creada" });
    },
    getCardById: async (req: any, res: any) => {

        let id = req.params.id;
        let card = await getCardById(id);

        res.json({ message: "Detalle de la tarjeta", data: card });
    },
    updateCard: async (req: any, res: any) => {

        let id = req.params.id;
        let userData = req.body;
        await updateCard(id, userData);

        res.json({ message: "Tarjeta actualizada" });
    },
    deleteCard: async (req: any, res: any) => {

        let id = req.params.id;
        await deleteCard(id);

        res.json({ message: "Tarjeta eliminada" });
    },
    transferCard: async (req: any, res: any) => {
        let response = await transferCard(req.body);
        res.json({ message: "Tarjeta transferida", data: response });
    }

};