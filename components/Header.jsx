'use client';
import { ShoppingCart, User, LogOut, Search } from 'lucide-react';
import { useAuth } from '../context/authContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Header({ searchTerm, setSearchTerm }) {
  //& 🔥<Padre home/, les pasa esta VE searchTerm, setSearchTerm, para que le pase el valor input y hacer el filtrado.
  const { user, logout } = useAuth();

  
  //*💡Lógica y eventos condicional → router.push(), <Link es para navegar entre páginas
  // user ? onClick={() => router.push('/carrito') : onClick={() => router.push('/login')}
  const router = useRouter();

  return (
    <header className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          <Link href="/">
            <h1 className="text-2xl font-bold cursor-pointer hover:text-blue-200">
              Mi E-Commerce
            </h1>
          </Link>
          
          <div className="flex items-center gap-4">
            {user ? (
              <>
                <span className="text-sm">Hola, {user.nombre}</span>
                <button 
                  onClick={() => router.push('/carrito')}
                  className="flex items-center gap-2 hover:bg-blue-700 px-3 py-2 rounded transition"
                >
                  <ShoppingCart size={20} />
                  <span>Carrito</span>
                </button>
                <button 
                  onClick={logout}
                  className="flex items-center gap-2 hover:bg-blue-700 px-3 py-2 rounded transition"
                >
                  <LogOut size={20} />
                  <span>Salir</span>
                </button>
              </>
            ) : (
              <button 
                onClick={() => router.push('/login')}
                className="flex items-center gap-2 hover:bg-blue-700 px-3 py-2 rounded transition"
              >
                <User size={20} />
                <span>Ingresar</span>
              </button>
            )}
          </div>
        </div>
         {/* //* PARTE INCIAL PARA EXPLICAR EL DRILLING */}
        {setSearchTerm && ( //💡si a su llamado le pasan setSearchTerm, mostramos el buscador
          <div className="flex gap-2">
            <Link href="/">
              <button className="px-4 py-2 bg-blue-700 rounded hover:bg-blue-800 transition">
                Inicio
              </button>
            </Link>
            <div className="flex-1 flex items-center bg-white rounded overflow-hidden">
              <Search className="ml-3 text-gray-400" size={20} />
               
               {/* //& 🔥Con la info del <input, seteamos la VE setSearchTerm(e.target.value) */}
              <input
                type="text"
                placeholder="Buscar productos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 px-3 py-2 text-gray-800 outline-none"
              />
            </div>
          </div>
        )}
      </div>
    </header>
  );
}






//& version 1.0
// 'use client';
// import { ShoppingCart, User, LogOut, Search } from 'lucide-react';
// import Link from 'next/link';
// import { useState } from 'react'; //TODO:  → import { useAuth } from '../context/authContext';

// export default function Header({ searchTerm, setSearchTerm }) {
//   //*🔥PROPS de <Padre home/, para que le pase el valor input y hacer el filtrado.
  
//   const [user, setUser] = useState('Edily Mora');   //TODO: → const { user, logout } = useAuth();

//   return (
//     <header className="bg-blue-600 text-white shadow-lg">
//       <div className="container mx-auto px-4 py-4">
//         <div className="flex items-center justify-between mb-4">
//           <Link href="/">
//             <h1 className="text-2xl font-bold cursor-pointer hover:text-blue-200">
//               Mi E-Commerce
//             </h1>
//           </Link>
          
//           <div className="flex items-center gap-4">
//             { user //Simulamos que hay un usuario logueado
//             ? ( 
//               <>
//                 <span className="text-sm">Hola, {"NombreUsuario"}</span>
//                 <button 
//                   onClick={() => router.push('/carrito')}
//                   className="flex items-center gap-2 hover:bg-blue-700 px-3 py-2 rounded transition"
//                 >
//                   <ShoppingCart size={20} />
//                   <span>Carrito</span>
//                 </button>
//                 <button 
//                   //TODO:  onClick={logout}
//                   onClick={Funcionlogout=>{}} 
//                   className="flex items-center gap-2 hover:bg-blue-700 px-3 py-2 rounded transition"
//                 >
//                   <LogOut size={20} />
//                   <span>Salir</span>
//                 </button>
//               </>
//               ) : (
//                 <button 
//                   onClick={() => router.push('/login')}
//                   className="flex items-center gap-2 hover:bg-blue-700 px-3 py-2 rounded transition"
//                 >
//                   <User size={20} />
//                   <span>Ingresar</span>
//                 </button>
//               )}
//           </div>
//         </div>
//          {/* //* PARTE INCIAL PARA EXPLICAR EL DRILLING */}
//         {setSearchTerm && (
//           <div className="flex gap-2">
//             <Link href="/">
//               <button className="px-4 py-2 bg-blue-700 rounded hover:bg-blue-800 transition">
//                 Inicio
//               </button>
//             </Link>
//             <div className="flex-1 flex items-center bg-white rounded overflow-hidden">
//               <Search className="ml-3 text-gray-400" size={20} />
               
//                {/* //& 🔥Con la info del <input, seteamos la VE setSearchTerm(e.target.value) */}
//               <input
//                 type="text"
//                 placeholder="Buscar productos..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="flex-1 px-3 py-2 text-gray-800 outline-none"
//               />
//             </div>
//           </div>
//         )}
//       </div>
//     </header>
//   );
// }