

import { userSeed } from "../../utils/users.db"


export const userReporitory = {
    getAllUsers: async () => {
        return await userSeed;
    },
    createUser: async (userData: any) => {
        // Aquí iría la lógica para crear un nuevo usuario en la base de datos
    },
    getUserById: async (id: string) => {
        // Aquí iría la lógica para obtener un usuario por su ID de la base de datos
    },
    updateUser: async (id: string, userData: any) => {
        // Aquí iría la lógica para actualizar un usuario en la base de datos
    },
    deleteUser: async (id: string) => {
        // Aquí iría la lógica para eliminar un usuario de la base de datos
    }
}