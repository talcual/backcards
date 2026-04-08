

import { userSeed } from "../../utils/users.db"


export const cardReporitory = {
    getAllCards: async () => {
        return await userSeed;
    },
    createCard: async (userData: any) => {
        // Aquí iría la lógica para crear un nuevo usuario en la base de datos
    },
    getCardById: async (id: string) => {
        // Aquí iría la lógica para obtener un usuario por su ID de la base de datos
    },
    updateCard: async (id: string, userData: any) => {
        // Aquí iría la lógica para actualizar un usuario en la base de datos
    },
    updateCardWhere: async (condition: any, updateData: any) => {
        // Aquí iría la lógica para actualizar un usuario en la base de datos basado en una condición
    },
    deleteCard: async (id: string) => {
        // Aquí iría la lógica para eliminar un usuario de la base de datos
    }
}
