'use client';
import { useAuth } from '../context/authContext';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import Cookies from 'js-cookie';

export default function ProductCard({ producto }) {
  const { user } = useAuth();
  const router = useRouter();

  const handleComprar = async () => {
    if (!user) {
      toast.error('Debes iniciar sesión para comprar');
      router.push('/login');
      return;
    }

    try {
      const token = Cookies.get('token');
      const res = await fetch('/api/carrito/agregar', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ productoId: producto.id, cantidad: 1 })
      });

      if (res.ok) {
        toast.success('Producto agregado al carrito');
      } else {
        const error = await res.json();
        toast.error(error.error || 'Error al agregar producto');
      }
    } catch (error) {
      toast.error('Error de conexión');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
      <img
        src={producto.imagen_url}
        alt={producto.nombre}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="font-bold text-lg mb-2 text-gray-800">{producto.nombre}</h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {producto.descripcion}
        </p>
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-blue-600">
            ${Number(producto.precio).toFixed(2)}
          </span>
          <button
            onClick={handleComprar}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            Comprar
          </button>
        </div>
        <p className="text-gray-500 text-xs mt-2">Stock: {producto.stock}</p>
      </div>
    </div>
  );
}