// importar toda la fiuncionalidad de express
import express from 'express';
import dotenv from 'dotenv';
import { conectaDB, supabase } from './db/db.js';
import userRoutes from './routers/user.js';
import pedidoRoutes from './routers/pedido.js';
import facturasRoutes from './routers/factura.js';


dotenv.config(); // cargar las variables de entorno desde el archivo .env

conectaDB(); // establecer la conexion a la base de datos de supabase


//crear la aplicacion de express
    const app = express();

    // leer el json de la peticiones
    app.use(express.json());

    //crear la primera ruta 
    app.get('/',(req,res) => {
        res.json({
            mensaje:" Bienvenido a mi clase de express",
            estado:"En linea",
            version:"1.0.0"
        });
    });

    app.use("/usuarios",userRoutes);
    app.use("/pedidos",pedidoRoutes);
    app.use("/factura",facturasRoutes);






    //definimos el puerto
    const PORT=5000;
    //PONER A ESCUCHAR EL SERVIDOR
    app.listen(PORT, ()=>{
        console.log(`Servidor escuchando en el puerto ${PORT}`);
        console.log(`http://localhost:${PORT}`);
    });

    //