import { roomReporitory } from "./room.repository";
import { Room } from "./types/room.type";

const { getAllRooms, createRoom, getRoomById, updateRoom, deleteRoom } = roomReporitory;

export const roomService = {
    getAllRooms: async () => {
        return await getAllRooms();
    },
    createRoom: async (roomData: Room) => {
        return await createRoom(roomData);
    },
    getRoomById: async (id: number) => {
        return await getRoomById(id);
    },
    updateRoom: async (id: number, roomData: Room) => {
        return await updateRoom(id, roomData);
    },
    deleteRoom: async (id: number) => {
        return await deleteRoom(id);
    }
};
