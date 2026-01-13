//* ============================================
//* ¿QUÉ HACE ESTE ARCHIVO EN RESUMEN?
//* ============================================
/*
*1. Alguien hace GET a http://localhost:3000/api/productos
2. Next.js ejecuta esta función GET()
3. La función consulta Supabase: "Dame todos los productos con stock"
4. Supabase responde con los datos
*5. La función devuelve esos datos como JSON
6. El navegador recibe el JSON

FLUJO: Navegador → GET /api/productos → Next.js → Supabase → Respuesta
*/


// NextResponse: Utilidad de Next.js para crear respuestas HTTP
// Es como el "res.json()" de Express, pero de Next.js
import { NextResponse } from 'next/server';
// supabase: Cliente configurado para conectarse a nuestra base de datos
import { supabase } from '@/lib/supabase';

// ============================================
// FUNCIÓN GET - Se ejecuta cuando alguien hace GET a /api/productos
// ============================================

//* "export async function GET()" es la sintaxis especial de Next.js
// - GET = método HTTP (también puedes usar POST, PUT, DELETE, etc.)
// - No recibe parámetros porque no necesitamos nada del requestexport async function GET() {
export async function GET() {
  
  try {
    // ==========================================
    // LOG DE DEBUG (opcional)
    // ==========================================
    console.log('📦 Obteniendo productos...');
    //* Este mensaje aparece en la TERMINAL del servidor (no en el navegador)
    
   
    // ==========================================
    // CONSULTA A SUPABASE
    // ==========================================
    // Hacemos una consulta a la base de datos usando el cliente de Supabase
    const { data: productos, error } = await supabase
      .from('productos')
      .select('*')
       // .select('*'): Traemos TODAS las columnas (id, nombre, precio, etc.)
      // También podrías hacer: .select('id, nombre, precio') para traer solo esas
      .gt('stock', 0)
       // .gt('stock', 0): Filtro WHERE stock > 0
      // gt = "greater than" (mayor que)
      // Solo trae productos que tengan stock disponible
      .order('created_at', { ascending: false });
      // .order(): Ordena los resultados
      // 'created_at': Ordena por fecha de creación
      // ascending: false = más recientes primero (DESC en SQL)


    //! ==========================================
    //! MANEJO DE ERRORES
    //! ==========================================
    // Si hubo un error en la consulta a Supabase
    if (error) {
      console.error('❌Error al obtener productos:', error);
      // Devolvemos un JSON con el error y código HTTP 500 (Internal Server Error)
      return NextResponse.json(
        { error: 'Error al obtener productos'+ error.message  },
        { status: 500 }
      );
    }


    //* ==========================================
    //* LOG DE ÉXITO
    //* ==========================================
    // Mostramos cuántos productos obtuvimos
    // productos?.length = cantidad de productos (el "?" es por si es null)
    console.log('✅ Productos obtenidos:', productos?.length || 0);
    
    
    //* ==========================================
    //* RESPUESTA EXITOSA
    //* ==========================================
    // Devolvemos los productos en formato JSON
    // NextResponse.json() automáticamente:
    // 1. Convierte el array a JSON
    // 2. Agrega el header Content-Type: application/json
    // 3. Devuelve código 200 (OK) por defecto
    //TODO DESCOMENTARLO: return NextResponse.json(productos || []);
    // El "|| []" significa: si productos es null, devuelve array vacío

     //!QUITARLO LUEGO: ✅ CORS HEADERS AQUÍ (SOLO DESARROLLO)
    const response = NextResponse.json(productos || []);
    response.headers.set('Access-Control-Allow-Origin', '*');
    response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    return response;  
    //!

  } catch (error) {
    // Este catch atrapa errores que no sean de Supa: sintaxis, error de red, etc.
    console.error('❌ Error en productos:', error);
    return NextResponse.json(
      { error: 'Error en el servidor'+ error.message },
      { status: 500 }
    );
  }
}
