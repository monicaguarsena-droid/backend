//importamos los modelos necesarios o  modelos de las facturas
import { FacturaModel, crearFacturas ,actualizaFacturas, eliminaFacturas } from "../models/factura.js";

//obtener todos las facturas
export const factura = async(req,res)=>{
    const {data,error}= await FacturaModel.obtenerTodos();
    if(error){
        return res.status(500).json({error:"Error al obtener las facturas"});
    }
    return res.status(200).json(data);
};

//crear una nueva factura
export const crearFactura =async(req,res)=>{
    const {id_factura,usuario,descripcion_pedido,total,id_pedido}=req.body;

    //validacion de datos
    if (!id_factura || !usuario || !descripcion_pedido|| !total || !id_pedido){
        return res.status(400).json({error:"Faltan datos requeridos"});
    }

    //llamamos la funcion del modelo para crear la factura
    const{data,error}=await crearFacturas (id_factura,usuario,descripcion_pedido,fecha,total,id_pedido);
    if(error){
        return res.status(500).json ({error:"Error al crear la factura"});
    }
    return res.status(201).json({
    message:"factura creada exitosamente",
    factura: data[0]
    });
};

//actualizar la factura

export const actualizarFactura=async(req,res)=>{
    const {id_factura}=req.params;
    const {usuario,descripcion_pedido,total,id_pedido}=req.body;
//validamos los datos
    if ( !usuario || !descripcion_pedido || !total || !id_pedido){
        return res.status(400).json({error:"Faltan datos requeridos"});
    }
    try {
        const {data,error}= await actualizaFacturas(id_factura,usuario,descripcion_pedido,total,id_pedido);
        if(error){
            return res.status(400).json({message:"Error al actualizar la factura", error:error});
        }
        return res.status(200).json({
            message:"Factura actualizada correctamente",
            factura:data
        });
    }catch (error){
        console.error(error);
        return res.status(500).json({message:"Error del servidor", error:error});
    }
};

//eliminar factura

export const eliminarFactura = async (req,res)=>{
    const {id_factura} =req.params;
    //validamos los datos
    try {
        const {data,error}=await eliminaFacturas(id_factura);
        if(error){
            return res.status(400).json({message:"Error al eliminar la factura", error:error});
        }
        //si el dato no tiene datos vacios
        if(!data || data.length ===0){
            return res.status(500).json({message:"Factura no encontrada"});
        }
        return res.status(200).json({
            message:"Factura eliminada correctamente",
            factura:data[0]
        });
    }catch (error){
        return res.status(500).json({
            message:"Error del servidor",error:error
        });
    }
};