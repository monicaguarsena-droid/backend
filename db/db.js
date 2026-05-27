import "dotenv/config";// variables de entorno para la conexion a la base de Base_de_datos
import { createClient } from "@supabase/supabase-js"; //importar la librerias de supabase

//crear la conexion de la base de datos utilizando las variablesde entorno
const superbaseUrl = process.env.SUPERBASE_URL;
const superbaseKey = process.env.SUPERBASE_KEY;

//verificar que las variables de entorno se hayan cargado correctamente
if(!superbaseUrl|| !superbaseKey){
    console.error("❌Error: Las variables de entorno SUPERBASE_URL y SUPERBASE_KEY no se ha cargado la variables de entorno")
    process.exit(1);
}

//conexion a la base de datos de supabase
export const supabase = createClient(superbaseUrl,superbaseKey);

export const conectaDB=()=>{
    console.log("✅ conexion a la base de datos de supabase establecidas correctamente")
}