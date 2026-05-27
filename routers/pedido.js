import {Router} from "express";

//importamos la logica del controlador
import { pedidos,crearPedido,actualizarPedido,eliminarPedido} from "../controllers/pedido.js";


const router = Router();
//definimos la rutas para los usuario
router.get("/",pedidos);
router.post("/CrearPedido",crearPedido);
router.put("/actualizarPedido/:id",actualizarPedido);
router.delete("/eliminarPedido/:id",eliminarPedido);

export default router;