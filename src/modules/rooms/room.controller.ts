import { roomService } from "./room.service";
import { Room } from "./types/room.type";

const { getAllRooms, createRoom, getRoomById, updateRoom, deleteRoom } = roomService;

export const roomController = {
    getAllRooms: async (req: any, res: any) => {
        let rooms = await getAllRooms();
        res.json({ message: "Lista de salas", data: rooms });
    },
    createRoom: async (req: any, res: any) => {
        let roomData = req.body;

        let room: Room = {
            name: roomData.name,
            cap: roomData.cap
        };

        await createRoom(room);

        res.json({ message: "Sala creada" });
    },
    getRoomById: async (req: any, res: any) => {
        let id = req.params.id;
        let room = await getRoomById(id);

        res.json({ message: "Detalle de la sala", data: room });
    },
    updateRoom: async (req: any, res: any) => {
        let id = req.params.id;
        let roomData = req.body;

        let room: Room = {
            ...roomData
        };

        await updateRoom(id, room);

        res.json({ message: "Sala actualizada" });
    },
    deleteRoom: async (req: any, res: any) => {
        let id = req.params.id;
        await deleteRoom(id);

        res.json({ message: "Sala eliminada" });
    }
};
