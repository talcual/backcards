
import { userService } from "./user.service";

const { getAllUsers, createUser, getUserById, updateUser, deleteUser } = userService;

export const userController = {
    getAllUsers: async (req: any, res: any) => {
        let users = await getAllUsers();
        res.json({ message: "Lista de usuarios", data: users });
    },
    createUser: async (req: any, res: any) => {

        let userData = req.body;

        await createUser(userData);

        res.json({ message: "Usuario creado" });
    },
    getUserById: async (req: any, res: any) => {

        let id = req.params.id;
        let user = await getUserById(id);

        res.json({ message: "Detalle del usuario", data: user });
    },
    updateUser: async (req: any, res: any) => {

        let id = req.params.id;
        let userData = req.body;
        await updateUser(id, userData);

        res.json({ message: "Usuario actualizado" });
    },
    deleteUser: async (req: any, res: any) => {

        let id = req.params.id;
        await deleteUser(id);

        res.json({ message: "Usuario eliminado" });
    }
};