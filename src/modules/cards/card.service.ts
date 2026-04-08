
import { cardReporitory } from "./card.repository"

const { getAllCards, createCard, getCardById, updateCard, deleteCard, updateCardWhere } = cardReporitory;

export const cardService = {
    getAllCards: async () => {
        return await getAllCards();
    },
    createCard: async (userData: any) => {
        return await createCard(userData);
    },
    getCardById: async (id: string) => {
        return await getCardById(id);
    },
    updateCard: async (id: string, userData: any) => {
        return await updateCard(id, userData);
    },
    deleteCard: async (id: string) => {
        return await deleteCard(id);
    },
    transferCard: async (transferData: any) => {

        if(!transferData.fromCardId || !transferData.toCardId) {
            throw new Error("Datos de transferencia incompletos");
        }

        return await updateCardWhere({owner: transferData.fromCardId}, { owner: transferData.toCardId });

    }
}