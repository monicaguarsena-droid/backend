//importarmos la conexion a la base de datos
import nodemon from 'nodemon';
import {supabase} from '../db/db.js';

//obtener todos los pedidos
export const PedidoModel={
    obtenerTodos: async()=>{
        const {data,error}= await supabase
        .from("pedidos")
        .select("*");

        return{data,error}
    }
    
};

//creamos un nuevo pedido
export const CrearPedidos= async(id_pedido,nombre_pedido,detalle_pedido,precio,fecha,id_usuario)=>{
    const {data,error} = await supabase
    .from("pedidos")
    .insert({id_pedido,nombre_pedido,detalle_pedido,precio,fecha,id_usuario})
    .select("*")
    .single();
    return{data,error};
};

//actualizar un pedido
export const ActualizaPedido= async(id_pedido,nombre_pedido,detalle_pedido,precio,fecha,id_usuario)=>{
    const {data,error}= await supabase.from("pedidos").update({id_pedido,nombre_pedido,detalle_pedido,precio,fecha,id_usuario}).eq("id",id).select("*").single();
    return {data,error};
};

//eliminar pedido
export const EliminaPedido = async(id_pedido)=>{
    const {data,error}= await supabase.from("pedidos").delete().eq("id",id_pedido).select("*").single();
    return {data,error};
};

//
