//importarmos la conexion a la base de datos
import nodemon from 'nodemon';
import {supabase} from '../db/db.js';

//obtener todos los usuarios 
export const FacturaModel={
    obtenerTodos: async()=>{
        const {data,error}= await supabase
        .from("facturas")
        .select("*");

        return{data,error}
    }
    
};

//creamos un nueva factura
export const crearFacturas= async(id_factura,usuario,descripcion_pedido,total,id_pedido)=>{
    const {data,error} = await supabase
    .from("factura")
    .insert({id_factura,usuario,descripcion_pedido,total,id_pedido})
    .select("*")
    .single();
    return{data,error};
};

//actializar una factura
export const actualizaFacturas= async(id_factura,usuario,descripcion_pedido,total,id_pedido)=>{
    const {data,error}= await supabase
    .from("factura")
    .update({usuario,descripcion_pedido,total,id_pedido})
    .eq("id_factura",id_factura)
    .select("*")
    .single();
    return {data,error};
};

//eliminar una factura
export const eliminaFacturas = async(id_factura)=>{
    const {data,error}= await supabase
    .from("factura")
    .delete()
    .eq("id_factura",id_factura)
    .select("*")
    .single();
    return {data,error};
};

//
