//* ============================================
//* DIRECTIVA 'use client', porque necesitamos:
//* ============================================
// - useState (estado que cambia)
// - useEffect (ejecutar código cuando se carga la página)
// - Interactividad (búsqueda, clicks, etc.)

//& Next.js tiene dos tipos de componentes:
// - Server Components (por defecto): Se renderizan en el servidor
// - Client Components: Se renderizan en el navegador
// 
'use client';

//* ============================================
//* IMPORTS
//* ============================================
// Hooks de React para manejar estado y efectos
import { useState, useEffect } from 'react';
// Componentes que creamos nosotros
import Header from '../components/Header';
import ProductCard from '../components/ProductCard';
// Librería para mostrar notificaciones tipo "toast"
// Ejemplo: "✅ Producto agregado", "❌ Error"
import toast from 'react-hot-toast';


//* ============================================
//* COMPONENTE PRINCIPAL
//* ============================================
export default function Home() {
 
  //* ==========================================
  //* ESTADO DEL COMPONENTE (useState)
  //* ==========================================
  const [productos, setProductos] = useState([]); //Array que guarda TODOS los productos de la BD
  const [filteredProductos, setFilteredProductos] = useState([]); //Array de productos FILTRADOS por búsqueda. Si buscas "laptop", este array solo tendrá laptops
  const [loading, setLoading] = useState(true);  // Indica si estamos cargando datos (true) o no (false). Lo usamos para mostrar "Cargando..." mientras traemos productos

  const [searchTerm, setSearchTerm] = useState('');//Texto que el usuario escribe en el buscador. Ejemplo: "mouse", "teclado", etc.


  //* ==========================================
  //* useEffect #1 - Cargar TODOS los productos, al inicio
  //* ==========================================
  // useEffect: Se ejecuta cuando el componente se monta (aparece en pantalla), //&muestrando TODOS, usando la VE productos. 
  // El array vacío [] significa: "ejecuta solo UNA VEZ al inicio"
  useEffect(() => {
    fetchProductos(); //🔥 llama a la API y settea las VE: setProductos y setFilteredProductos y, setLoading(false)
  }, []);

  //* ==========================================
  //* useEffect #2 - Filtrar cuando hay o cambia la búsqueda
  //* ==========================================
  //& Este useEffect se ejecuta cada vez que cambia searchTerm o productos. 
  // [searchTerm, productos] = "dependencias": si alguna cambia, se ejecuta
  useEffect(() => {
  // Filtramos los productos basado en lo que escribió el usuario
    const filtered = productos.filter(p => 
      //&🔥 Filtramos con la VE "productos", que los tiene TODOS,  y mostramos con la VE "filteredProductos"
      //&🔥 ← Usamos la VE "productos" para NO perder el array original ante una nueva busuqeda.
       // .toLowerCase(): Convertimos a minúsculas para buscar sin importar mayúsculas
      // .includes(): Verifica si el nombre contiene el texto buscado
      // Ejemplo: "LAPTOP HP".toLowerCase() = "laptop hp"
      //          "laptop hp".includes("lap") = true
      p.nombre.toLowerCase().includes(searchTerm.toLowerCase())
    );
     //& Actualizamos el estado con los productos filtrados
    setFilteredProductos(filtered);
  }, [searchTerm, productos]); //& ← Se ejecuta cuando estas cambian, ejemplo cada que hay cambio en el input

  //* ==========================================
  //* FUNCIÓN PARA OBTENER PRODUCTOS
  //* ==========================================
  const fetchProductos = async () => {
    try {
      // ========================================
      // AQUÍ ES DONDE CONSUMIMOS LA API
      // ========================================
      // fetch(): Función nativa de JS para hacer peticiones HTTP
      // Le pasamos la URL de nuestra API
      const res = await fetch('/api/productos');
      //& ¿Qué pasa por detrás?
      // 1. El navegador hace: GET http://localhost:3000/api/productos
      // 2. Next.js ve que existe app/api/productos/route.js
      // 3. Ejecuta la función GET() de ese archivo
      // 4. Esa función consulta Supabase
      // 5. Supabase devuelve los datos
      // 6. La API devuelve JSON
      // 7. fetch() recibe la respuesta
      
      //* ========================================
      //* VERIFICAR SI LA RESPUESTA FUE EXITOSA
      //* ========================================
      // res.ok: Es true si el código HTTP es 200-299 (éxito)
      // Es false si es 400, 404, 500, etc. (error)
      if (res.ok) {
        // .json(): Convierte la respuesta de texto JSON a objeto JavaScript
        // Ejemplo: '{"id": 1}' (texto) → { id: 1 } (objeto)
        const data = await res.json();
        
        // Actualizamos el estado con los productos obtenidos
        setProductos(data);         //🔥
        setFilteredProductos(data); //🔥 También los filtrados (al inicio son todos)
      } else {
        // Si la respuesta no fue exitosa (error 500, 404, etc.)
        toast.error('Error al cargar productos');
      }
    } catch (error) {
      //! Este catch atrapa errores de red
      // Ejemplo: No hay internet, el servidor está caído, etc.
      toast.error('Error de conexión');
    } finally {
      // finally: Se ejecuta SIEMPRE, haya éxito o error
      // Lo usamos para quitar el estado de "cargando"
      setLoading(false); //🔥
    }
  };

  //* ==========================================
  //* RENDERIZADO (JSX): con filteredProductos: que tendra TODOS los productos o los filtrados.
  //* ==========================================
  return (
    // Contenedor principal con altura mínima de pantalla completa
    <div className="min-h-screen flex flex-col bg-gray-50">
        
      {/* //* ====================================== */}
      {/* //* HEADER - Barra superior */}
      {/* //* ====================================== */}
      
      {/* 
        //&🔥Le pasamos:
        - searchTerm: Valor actual del buscador
        - setSearchTerm: Función para actualizar ese valor
        
        Cuando el usuario escribe en el input del Header:
        1. Header llama a setSearchTerm("nuevo texto")
        2. searchTerm cambia
        3. useEffect #2 detecta el cambio
        4. Filtra los productos
        5. Se actualizan los productos mostrados
      */}
      <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      
      {/* //* ====================================== */}
      {/* //* MAIN - Contenido principal */}
      {/* //* ====================================== */}
      <main className="flex-1 container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 text-gray-800">Nuestros Productos</h1>
        
        {/* //* ====================================== */}
        {/* //* RENDERIZADO CONDICIONAL */}
        {/* //* ====================================== */}
        {
          loading ? ( //!loading === true: mostramos mensaje de carga
            <div className="text-center py-12">
              <p className="text-gray-600">Cargando productos...</p>
            </div>
          
              //*🔥loading === false: Renderizaremos VE "filteredProductos", que tienen TODOS o los filtrados.
          ) : filteredProductos.length === 0 
              ? ( //!Si no hay productos filtrados, mostramos mensaje
                <div className="text-center py-12">
                  <p className="text-gray-600">No se encontraron productos</p>
                </div>
          
              ) : (//* 🔥Si hay productos, los mostramos en un grid
                  <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {filteredProductos.map(producto => (
                      <ProductCard 
                        key={producto.id} // key: React necesita esto para identificar elementos
                        producto={producto} // Le pasamos el objeto completo del producto
                      />
                    ))}
                  </div>
              )
        }
      </main>
      
    </div>
  );
}




//* ============================================
//* RESUMEN DEL FLUJO COMPLETO
//* ============================================
/*
1. Usuario abre http://localhost:3000
2. Next.js renderiza app/page.js
3. Se ejecuta useEffect #1 (al montarse el componente)
4. useEffect llama a fetchProductos()
5. fetchProductos hace fetch('/api/productos')
6. Next.js recibe la petición y ejecuta app/api/productos/route.js
7. route.js consulta Supabase
8. Supabase devuelve los productos
9. route.js devuelve JSON con los productos
10. fetchProductos recibe el JSON
11. Actualiza el estado: setProductos(data)
12. React detecta el cambio de estado
13. Re-renderiza el componente
14. Se muestran los productos en pantalla
*/







//& version 1.0

//  "use client"
//  import { useState } from 'react';
//  import Header from '../components/Header';
//  export default function Home() {
//    const [searchTerm, setSearchTerm] = useState('');
//    return (

//      <div className="min-h-screen flex flex-col bg-gray-50">
//         {/* Contenedor principal con altura mínima de pantalla completa */}
//         <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>
        
//         <main className="flex-1 container mx-auto px-4 py-8">
//           <h1 className="text-3xl font-bold mb-8 text-gray-800">Nuestros Productos</h1>
//           <p>El filtrado de las cards de pructos se filtraran por el termino:</p>
//           <div className='m-auto border-2 border-red-500 w-75 h-75 p-4'>
//             <p>CARD PRODUCTO: {searchTerm}</p>
//           </div>
//         </main>
//       </div>
  
//    )
//  }





//& version 2.0

//  "use client"
//  import Header from '../components/Header';
// import { useState, useEffect } from 'react';
// import ProductCard from '../components/ProductCard';
// import toast from 'react-hot-toast';


//  export default function Home() {
//    const [searchTerm, setSearchTerm] = useState('');
//      //TODO ==========================================
//      const [productos, setProductos] = useState([]); //Array que guarda TODOS los productos de la BD
//      const [filteredProductos, setFilteredProductos] = useState([]); //Array de productos FILTRADOS por búsqueda. Si buscas "laptop", este array solo tendrá laptops
//      const [loading, setLoading] = useState(true);  // Indica si estamos cargando datos (true) o no (false). Lo usamos para mostrar "Cargando..." mientras traemos productos

//     useEffect(() => {
//       fetchProductos(); //🔥 llama a la API y settea las VE: setProductos y setFilteredProductos y, setLoading(false)
//     }, []);

//     const fetchProductos = async () => {
//       try {
 
//         const res = await fetch('http://localhost:3000/api/productos'); //TODO: Levantar este servidor 
//         if (res.ok) {
//           const data = await res.json();
//           setProductos(data);         //🔥
//           setFilteredProductos(data); //🔥 También los filtrados (al inicio son todos)
//         } else {
//           toast.error('Error al cargar productos');
//         }
//       } catch (error) {
//         //! Este catch atrapa errores de red: Ejemplo: No hay internet, el servidor está caído, etc.
//         toast.error('Error de conexión');
//       } finally {
//         setLoading(false); //🔥 // Lo usamos para quitar el estado de "cargando"
//       }
//     };
//      //TODO ==========================================

//    return (

//      <div className="min-h-screen flex flex-col bg-gray-50">
//         {/* Contenedor principal con altura mínima de pantalla completa */}
//         <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>
        
//         <main className="flex-1 container mx-auto px-4 py-8">
//           {/* //TODO: QUITAR: <p>El filtrado de las cards de pructos se filtraran por el termino:</p> */}
//           {/* //TODO: QUITAR: <div className='m-auto border-2 border-red-500 w-75 h-75 p-4'> */}
//            <h1 className="text-3xl font-bold mb-8 text-gray-800">Nuestros Productos</h1> {/* //TODO: PONER} */}

//         {/* //* RENDERIZADO CONDICIONAL */}
        
//         {
//           loading ? ( //!loading === true: mostramos mensaje de carga
//             <div className="text-center py-12">
//               <p className="text-gray-600">Cargando productos...</p>
//             </div>
          
//               //*🔥loading === false: Renderizaremos VE "filteredProductos", que tienen TODOS o los filtrados.
//           ) : filteredProductos.length === 0 
//               ? ( //!Si no hay productos filtrados, mostramos mensaje
//                 <div className="text-center py-12">
//                   <p className="text-gray-600">No se encontraron productos</p>
//                 </div>
          
//               ) : (//* 🔥Si hay productos, los mostramos en un grid
//                   <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
//                     {filteredProductos.map(producto => (
//                       <ProductCard 
//                         key={producto.id} // key: React necesita esto para identificar elementos
//                         producto={producto} // Le pasamos el objeto completo del producto
//                       />
//                     ))}
//                   </div>
//               )
//         }
          
//         </main>
//       </div>
  
//    )
//  }