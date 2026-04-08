

import { userReporitory } from "./user.repository"

const { getAllUsers, createUser, getUserById, updateUser, deleteUser } = userReporitory;

export const userService = {
    getAllUsers: async () => {
        return await getAllUsers();
    },
    createUser: async (userData: any) => {
        return await createUser(userData);
    },
    getUserById: async (id: string) => {
        return await getUserById(id);
    },
    updateUser: async (id: string, userData: any) => {
        return await updateUser(id, userData);
    },
    deleteUser: async (id: string) => {
        return await deleteUser(id);
    }
}