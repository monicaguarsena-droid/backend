//importamos los modelos necesarios o  modelos del usuario
import { UserModel, CrearUser,actualizaUser, eliminarUser } from "../models/user.js";

//obtener todos los usuarios
export const Usuarios =async(req,res)=>{
    const {data,error}=await UserModel.obtenerTodos();
    if(error){
        return res.status(500).json({error:"Error al obtener los usuarios"});
    }
    return res.status(200).json(data);
};

//crear un nuevo usuario
export const crearUsuario =async(req,res)=>{
    const {id,nombre,email,rol}=req.body;

    //validacion de datos
    if (!id ||!nombre || !email || !rol){
        return res.status(400).json({error:"Faltan datos requeridos"});
    }

    //llamamos la funcion del modelo para crear el usuario
    const{data,error}=await CrearUser (id,nombre,email,rol);
    if(error){
        return res.status(500).json ({error:"Error al crear el usuario"});
    }
    return res.status(201).json({
    message:"Usuario creado exitosamente",
    usuario: data[0]
    });
};

//actualizar el usuario

export const actualizarUsuario=async(req,res)=>{
    const {id}=req.params;
    const {nombre,email,rol,CEDULA}=req.body;
//validamos los datos
    if (!id || !nombre || !email || !rol){
        return res.status(400).json({error:"Faltan datos requeridos"});
    }
    try {
        const {data,error}= await actualizaUser(id,nombre,email,rol);
        if(error){
            return res.status(400).json({message:"Error al actualizar el usuario", error:error});
        }
        return res.status(200).json({
            message:"Usuario actualizado correctamente",
            usuario:data[0]
        });
    }catch (error){
        return res.status(500).json({message:"Error del servidor",error:error});
    }
};

//eliminar usuario

export const eliminarUsuario = async (req,res)=>{
    const {id} =req.params;
    //validamos los datos
    try {
        const {data,error}=await eliminarUser(id);
        if(error){
            return res.status(400).json({message:"Error al eliminar el usuario", error:error});
        }
        //si el dato no tiene datos vacios
        if(!data || data.length ===0){
            return res.status(500).json({message:"Usuario no encontrado"});
        }
        return res.status(200).json({
            message:"Usuario eliminado correctamente",
            usuario:data[0]
        });
    }catch (error){
        return res.status(500).json({
            message:"Error del servidor",error:error
        });
    }
};