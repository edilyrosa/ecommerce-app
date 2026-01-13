// 'use client';
// import { useState, useEffect } from 'react';
// import { useRouter } from 'next/navigation';
// import { useAuth } from '../../context/authContext';
// import Header from '../../components/Header';
// import toast from 'react-hot-toast';
// import Cookies from 'js-cookie';
// import { Trash2 } from 'lucide-react';

// export default function Carrito() {
//   const [items, setItems] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const { user } = useAuth();
//   const router = useRouter();

//   useEffect(() => {
//     if (!user) {
//       router.push('/login');
//       return;
//     }
//     fetchCarrito();
//   }, [user]);

//   const fetchCarrito = async () => {
//     try {
//       const token = Cookies.get('token');
//       const res = await fetch('/api/carrito', {
//         headers: { 'Authorization': `Bearer ${token}` }
//       });

//       if (res.ok) {
//         const data = await res.json();
//         setItems(data);
//       } else {
//         toast.error('Error al cargar carrito');
//       }
//     } catch (error) {
//       toast.error('Error de conexión');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const eliminarItem = async (carritoId) => {
//     try {
//       const token = Cookies.get('token');
//       const res = await fetch('/api/carrito/eliminar', {
//         method: 'DELETE',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`
//         },
//         body: JSON.stringify({ carritoId })
//       });

//       if (res.ok) {
//         toast.success('Producto eliminado');
//         fetchCarrito();
//       } else {
//         toast.error('Error al eliminar');
//       }
//     } catch (error) {
//       toast.error('Error de conexión');
//     }
//   };

//   const total = items.reduce((sum, item) => sum + (Number(item.precio) * item.cantidad), 0);

//   if (loading) {
//     return (
//       <div className="min-h-screen flex flex-col bg-gray-50">
//         <Header />
//         <main className="flex-1 container mx-auto px-4 py-8">
//           <p className="text-center text-gray-600">Cargando carrito...</p>
//         </main>

//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen flex flex-col bg-gray-50">
//       <Header />
      
//       <main className="flex-1 container mx-auto px-4 py-8">
//         <h1 className="text-3xl font-bold mb-8 text-gray-800">Mi Carrito</h1>
        
//         {items.length === 0 ? (
//           <div className="text-center py-12 bg-white rounded-lg shadow-md">
//             <p className="text-gray-600 text-lg mb-4">Tu carrito está vacío</p>
//             <button
//               onClick={() => router.push('/')}
//               className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
//             >
//               Ir a comprar
//             </button>
//           </div>
//         ) : (
//           <div className="max-w-4xl mx-auto">
//             <div className="bg-white rounded-lg shadow-md p-6 mb-6">
//               {items.map(item => (
//                 <div key={item.carrito_id} className="flex items-center gap-4 py-4 border-b last:border-b-0">
//                   <img
//                     src={item.imagen_url}
//                     alt={item.nombre}
//                     className="w-24 h-24 object-cover rounded"
//                   />
//                   <div className="flex-1">
//                     <h3 className="font-bold text-lg text-gray-800">{item.nombre}</h3>
//                     <p className="text-gray-600 text-sm">{item.descripcion}</p>
//                     <div className="flex items-center gap-4 mt-2">
//                       <p className="text-gray-600">Cantidad: {item.cantidad}</p>
//                       <p className="text-xl font-bold text-blue-600">
//                         ${Number(item.precio).toFixed(2)}
//                       </p>
//                     </div>
//                   </div>
//                   <button
//                     onClick={() => eliminarItem(item.carrito_id)}
//                     className="text-red-600 hover:text-red-800 p-2"
//                     title="Eliminar"
//                   >
//                     <Trash2 size={24} />
//                   </button>
//                 </div>
//               ))}
//             </div>

//             <div className="bg-white rounded-lg shadow-md p-6">
//               <div className="flex justify-between items-center mb-4">
//                 <span className="text-xl font-bold text-gray-800">Total:</span>
//                 <span className="text-3xl font-bold text-blue-600">
//                   ${total.toFixed(2)}
//                 </span>
//               </div>
//               <button
//                 onClick={() => router.push('/checkout')}
//                 className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 text-xl font-bold transition"
//               >
//                 Proceder al Pago
//               </button>
//             </div>
//           </div>
//         )}
//       </main>
      
//     </div>
//   );
// }

'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/authContext';
import Header from '../../components/Header';
import toast from 'react-hot-toast';
import Cookies from 'js-cookie';
import { Trash2 } from 'lucide-react';

export default function Carrito() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }
    fetchCarrito();
  }, [user]);

  const fetchCarrito = async () => {
    try {
      // ✅ GET usa Authorization header (funciona)
      const token = Cookies.get('token');
      const res = await fetch('/api/carrito', {
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (res.ok) {
        const data = await res.json();
        setItems(data);
      } else {
        toast.error('Error al cargar carrito');
      }
    } catch (error) {
      toast.error('Error de conexión');
    } finally {
      setLoading(false);
    }
  };



  const eliminarItem = async (carritoId) => {
  try {
    const token = Cookies.get('token');
    const res = await fetch('/api/carrito/eliminar', {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`  // ← IGUAL que tu POST
      },
      body: JSON.stringify({ carritoId })
    });

    if (res.ok) {
      toast.success('Producto eliminado');
      fetchCarrito();
    } else {
      toast.error('Error al eliminar');
    }
  } catch (error) {
    toast.error('Error de conexión');
  }
};


  const total = items.reduce((sum, item) => sum + (Number(item.precio) * item.cantidad), 0);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-8">
          <p className="text-center text-gray-600">Cargando carrito...</p>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 text-gray-800">Mi Carrito</h1>
        
        {items.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <p className="text-gray-600 text-lg mb-4">Tu carrito está vacío</p>
            <button
              onClick={() => router.push('/')}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Ir a comprar
            </button>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              {items.map(item => (
                <div key={item.carrito_id} className="flex items-center gap-4 py-4 border-b last:border-b-0">
                  <img
                    src={item.imagen_url}
                    alt={item.nombre}
                    className="w-24 h-24 object-cover rounded"
                  />
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-gray-800">{item.nombre}</h3>
                    <p className="text-gray-600 text-sm">{item.descripcion}</p>
                    <div className="flex items-center gap-4 mt-2">
                      <p className="text-gray-600">Cantidad: {item.cantidad}</p>
                      <p className="text-xl font-bold text-blue-600">
                        ${Number(item.precio).toFixed(2)}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => eliminarItem(item.carrito_id)}
                    className="text-red-600 hover:text-red-800 p-2 hover:bg-red-50 rounded transition"
                    title="Eliminar"
                  >
                    <Trash2 size={24} />
                  </button>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-xl font-bold text-gray-800">Total:</span>
                <span className="text-3xl font-bold text-blue-600">
                  ${total.toFixed(2)}
                </span>
              </div>
              <button
                onClick={() => router.push('/checkout')}
                className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 text-xl font-bold transition"
              >
                Proceder al Pago
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
