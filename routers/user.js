import {Router} from "express";

//importamos la logica del controlador
import { Usuarios, crearUsuario, actualizarUsuario, eliminarUsuario} from "../controllers/user.js";


const router = Router();
//definimos la rutas para los usuario
router.get("/",Usuarios);
router.post("/Crear",crearUsuario);
router.put("/actualizar/:id",actualizarUsuario);
router.delete("/eliminar/:id",eliminarUsuario);

export default router;
