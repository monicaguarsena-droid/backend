import {Router} from "express";

//importamos la logica del controlador
import {factura,crearFactura,actualizarFactura,eliminarFactura} from "../controllers/factura.js";


const router = Router();
//definimos la rutas para los usuario
router.get("/",factura);
router.post("/Crearfactura",crearFactura);
router.put("/actualizarfactura/:id_factura",actualizarFactura);
router.delete("/eliminarfactura/:id_factura",eliminarFactura);

export default router;