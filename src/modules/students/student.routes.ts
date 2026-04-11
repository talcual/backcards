/**
 * Archivo: src/modules/students/student.routes.ts
 * Descripción: Define las rutas para la gestión de estudiantes.
 * Autor: [Tu Nombre]
 * Fecha: [Fecha de creación]
 */

import { studentController } from "./student.controller";


export const studentRouter = (expressInstance: any) => {

    const Router = expressInstance.Router();

    Router.get("/", studentController.getAllStudents);
    Router.post("/", studentController.createStudent);
    Router.get("/:id", studentController.getStudentById);
    Router.put("/:id", studentController.updateStudent);
    Router.delete("/:id", studentController.deleteStudent);

    return Router;

}