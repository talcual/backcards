import { studentReporitory } from "./student.repository"

const { getAllStudents, createStudent, getStudentById, updateStudent, deleteStudent } = studentReporitory;

export const studentService = {
    getAllStudents: async () => {
        return await getAllStudents();
    },
    createStudent: async (studentData: any) => {
        return await createStudent(studentData);
    },
    getStudentById: async (id: string) => {
        return await getStudentById(id);
    },
    updateStudent: async (id: string, studentData: any) => {
        return await updateStudent(id, studentData);
    },
    deleteStudent: async (id: string) => {
        return await deleteStudent(id);
    }
}