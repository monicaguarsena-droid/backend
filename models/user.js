//importarmos la conexion a la base de datos
import nodemon from 'nodemon';
import {supabase} from '../db/db.js';

//obtener todos los usuarios 
export const UserModel={
    obtenerTodos: async()=>{
        const {data,error}= await supabase.from("usuarios").select("*");

        return{data,error}
    }
};
//creamos un nuevo usuario
export const CrearUser= async (id,nombre,email,rol) => {
    const {data,error} = await supabase
    .from("usuarios").insert({id,nombre,email,rol}).select("*").single();
    return{data,error};
};

//actualizar un usuario
export const actualizaUser= async(id,nombre,email,rol)=>{
    const {data,error}= await supabase.from("usuarios").update({id,nombre,email,rol}).eq("id",id).select("*").single();
    return {data,error};
};

//eliminar usuario
export const eliminarUser = async(id)=>{
    const {data,error}= await supabase.from("usuarios").delete().eq("id",id).select("*").single();
    return {data,error};
};