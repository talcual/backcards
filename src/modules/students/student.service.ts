
import { studentReporitory } from "./student.repository"
import { Student } from "./types/student.type";

const { getAllStudents, createStudent, getStudentById, updateStudent, deleteStudent } = studentReporitory;

export const studentService = {
    getAllStudents: async () => {
        return await getAllStudents();
    },
    createStudent: async (studentData: Student) => {
        return await createStudent(studentData);
    },
    getStudentById: async (id: number) => {
        return await getStudentById(id);
    },
    updateStudent: async (id: number, studentData: Student) => {
        return await updateStudent(id, studentData);
    },
    deleteStudent: async (id: number) => {
        return await deleteStudent(id);
    }
}