

import { Prisma } from "../../generated/prisma/client";
import { prisma } from "../../utils/prisma";

type CreateUserInput = {
    email: string;
    name?: string | null;
    cards?:
        | Prisma.CardCreateWithoutOwnerInput[]
        | {
              create?: Prisma.CardCreateWithoutOwnerInput[];
              connect?: Prisma.CardWhereUniqueInput[];
          };
};

const buildCardCreateInput = ({ title, content, published }: Prisma.CardCreateWithoutOwnerInput): Prisma.CardCreateWithoutOwnerInput => ({
    title,
    ...(content !== undefined ? { content } : {}),
    ...(published !== undefined ? { published } : {}),
});


export const userReporitory = {
    getAllUsers: async () => {
        return await prisma.user.findMany({
            include: { cards: true },
        });
    },
    createUser: async (userData: CreateUserInput) => {
        const { cards, ...userFields } = userData;

        const data: Prisma.UserCreateInput = {
            ...userFields,
            ...(cards
                ? {
                      cards: Array.isArray(cards)
                          ? {
                                create: cards.map(buildCardCreateInput),
                            }
                          : {
                                ...(cards.create
                                    ? {
                                          create: cards.create.map(buildCardCreateInput),
                                      }
                                    : {}),
                                ...(cards.connect ? { connect: cards.connect } : {}),
                            },
                  }
                : {}),
        };

        return await prisma.user.create({
            data,
            include: { cards: true },
        });
    },
    getUserById: async (id: number) => {
        return await prisma.user.findUnique({
            where: {
                id: id
            }
        });
    },
    updateUser: async (id: number, userData: any) => {
        // Aquí iría la lógica para actualizar un usuario en la base de datos
    },
    deleteUser: async (id: number) => {
        // Aquí iría la lógica para eliminar un usuario de la base de datos
    }
}