//importamos los modelos necesarios o  modelos del usuario
import { PedidoModel, CrearPedidos,ActualizaPedido,EliminaPedido } from "../models/pedido.js";

//obtener todos los usuarios
export const pedidos=async(req,res)=>{
    const {data,error}=await PedidoModel.obtenerTodos();
    if(error){
        return res.status(500).json({error:"Error al obtener los usuarios"});
    }
    return res.status(200).json(data);
};

//crear un nuevo pedido
export const crearPedido =async(req,res)=>{
    const {id_pedido,nombre_producto,detalle_pedido,precio,fecha,id_usuario}=req.body;

    //validacion de datos
    if (!id_pedido || !nombre_producto || !detalle_pedido || !precio || !fecha || !id_usuario){
        return res.status(400).json({error:"Faltan datos requeridos"});
    }

    //llamamos la funcion del modelo para crear el usuario
    const{data,error}=await CrearPedidos (id_pedido,nombre_producto,detalle_pedido,precio,fecha,id_usuario);
    if(error){
        return res.status(500).json ({error:"Error al crear el pedido"});
    }
    return res.status(201).json({
    message:"pedido creado exitosamente",
    pedido: data[0]
    });
};

//actualizar el pedido

export const actualizarPedido=async(req,res)=>{
    const {id_pedido}=req.params;
    const {nombre_producto,detalle_pedido,precio,fecha,id_usuario}=req.body;
//validamos los datos
    if (!id_pedido || !nombre_producto || !detalle_pedido || !precio || !fecha || !id_usuario){
        return res.status(400).json({error:"Faltan datos requeridos"});
    }
    try {
        const {data,error}= await ActualizaPedido(id_pedido,nombre_producto,detalle_pedido,precio,fecha,id_usuario);
        if(error){
            return res.status(400).json({message:"Error al actualizar el pedido", error:error});
        }
        return res.status(200).json({
            message:"Pedido actualizado correctamente",
            pedido:data[0]
        });
    }catch (error){
        return res.status(500).json({message:"Error del servidor", error:error});
    }
};

//eliminar pedido

export const eliminarPedido = async (req,res)=>{
    const {id_pedido} =req.params;
    //validamos los datos
    try {
        const {data,error}=await EliminaPedido(id_pedido);
        if(error){
            return res.status(400).json({message:"Error al eliminar el pedido", error:error});
        }
        //si el dato no tiene datos vacios
        if(!data || data.length ===0){
            return res.status(500).json({message:"Pedido no encontrado"});
        }
        return res.status(200).json({
            message:"Pedido eliminado correctamente",
            pedido:data[0]
        });
    }catch (error){
        return res.status(500).json({
            message:"Error del servidor",error:error
        });
    }
};