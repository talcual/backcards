import { prisma } from "../../utils/prisma";
import { Room } from "./types/room.type";

export const roomReporitory = {
    getAllRooms: async () => {
        return await prisma.rooms.findMany();
    },
    createRoom: async (roomData: Room) => {
        return await prisma.rooms.create({
            data: roomData
        });
    },
    getRoomById: async (id: number) => {
        return await prisma.rooms.findUnique({
            where: {
                id: parseInt(id.toString())
            }
        });
    },
    updateRoom: async (id: number, roomData: Room) => {
        return await prisma.rooms.update({
            where: {
                id: parseInt(id.toString())
            },
            data: roomData
        });
    },
    deleteRoom: async (id: number) => {
        return await prisma.rooms.delete({
            where: {
                id: parseInt(id.toString())
            }
        });
    }
};
