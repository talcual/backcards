
import { prisma } from "../../utils/prisma";
import { Student } from "./types/student.type";


export const studentReporitory = {
    getAllStudents: async () => {
        return await prisma.students.findMany();
    },
    createStudent: async (studentData: Student) => {
        return await prisma.students.create({
            data: studentData
        });
    },
    getStudentById: async (id: number) => {
        return await prisma.students.findUnique({
            where: {
                id: parseInt(id.toString())
            }
        });
    },
    updateStudent: async (id: number, studentData: Student) => {
        return await prisma.students.update({
            where: {
                id: parseInt(id.toString())
            },
            data: studentData
        }); 
    },
    deleteStudent: async (id: number) => {
        return await prisma.students.delete({
            where: {
                id: parseInt(id.toString())
            }
        });
    }
}