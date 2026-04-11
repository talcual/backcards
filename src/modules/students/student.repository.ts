import { studentSeed } from "../../utils/students.db"


export const studentReporitory = {
    getAllStudents: async () => {
        return await studentSeed;
    },
    createStudent: async (studentData: any) => {
        // Aquí iría la lógica para crear un nuevo estudiante en la base de datos
    },
    getStudentById: async (id: string) => {
        // Aquí iría la lógica para obtener un estudiante por su ID de la base de datos
    },
    updateStudent: async (id: string, studentData: any) => {
        // Aquí iría la lógica para actualizar un estudiante en la base de datos
    },
    deleteStudent: async (id: string) => {
        // Aquí iría la lógica para eliminar un estudiante de la base de datos
    }
}