

import { userReporitory } from "./user.repository"

const { getAllUsers, createUser, getUserById, updateUser, deleteUser } = userReporitory;

export const userService = {
    getAllUsers: async () => {
        return await getAllUsers();
    },
    createUser: async (userData: any) => {
        return await createUser(userData);
    },
    getUserById: async (id: number) => {
        return await getUserById(id);
    },
    updateUser: async (id: number, userData: any) => {
        return await updateUser(id, userData);
    },
    deleteUser: async (id: number) => {
        return await deleteUser(id);
    }
}