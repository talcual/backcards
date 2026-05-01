
import { studentService } from "./student.service";
import { Student } from "./types/student.type";

const { getAllStudents, createStudent, getStudentById, updateStudent, deleteStudent } = studentService;

export const studentController = {
    getAllStudents: async (req: any, res: any) => {
        let students = await getAllStudents();
        res.json({ message: "Lista de estudiantes", data: students });
    },
    createStudent: async (req: any, res: any) => {

        let studentData = req.body; 

        let student: Student = {
            name: studentData.name,
            email: studentData.email,
            ciudad: studentData.ciudad
        };
        
        await createStudent(student);

        res.json({ message: "Estudiante creado" });
    },
    getStudentById: async (req: any, res: any) => {

        let id = req.params.id;
        let student = await getStudentById(id);

        res.json({ message: "Detalle del estudiante", data: student });
    },
    updateStudent: async (req: any, res: any) => {

        let id = req.params.id;
        let studentData = req.body;

        let student: Student = {
            ...studentData
        };
        
        await updateStudent(id, student);

        res.json({ message: "Estudiante actualizado" });
    },
    deleteStudent: async (req: any, res: any) => {

        let id = req.params.id;
        await deleteStudent(id);

        res.json({ message: "Estudiante eliminado" });
    }
};