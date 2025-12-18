'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/authContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import toast from 'react-hot-toast';
import Cookies from 'js-cookie';
import { CheckCircle } from 'lucide-react';

export default function Checkout() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [procesando, setProcesando] = useState(false);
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
      const token = Cookies.get('token');
      const res = await fetch('/api/carrito', {
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (res.ok) {
        const data = await res.json();
        if (data.length === 0) {
          toast.error('Tu carrito está vacío');
          router.push('/carrito');
          return;
        }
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

  const confirmarPago = async () => {
    setProcesando(true);
    
    // Simulación de pago (aquí integrarías Stripe, PayPal, etc.)
    setTimeout(() => {
      toast.success('¡Pago procesado exitosamente!', {
        icon: '🎉',
        duration: 4000
      });
      setProcesando(false);
      
      // En una app real, aquí limpiarías el carrito después de un pago exitoso
      setTimeout(() => {
        router.push('/');
      }, 2000);
    }, 2000);
  };

  const subtotal = items.reduce((sum, item) => sum + (Number(item.precio) * item.cantidad), 0);
  const iva = subtotal * 0.16; // 16% IVA
  const total = subtotal + iva;

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-8">
          <p className="text-center text-gray-600">Cargando...</p>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 text-gray-800">Resumen de Compra</h1>
        
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-bold mb-4 text-gray-800">Productos</h2>
            <div className="space-y-3">
              {items.map(item => (
                <div key={item.carrito_id} className="flex justify-between items-center py-2 border-b">
                  <div className="flex-1">
                    <p className="font-semibold text-gray-800">{item.nombre}</p>
                    <p className="text-sm text-gray-600">Cantidad: {item.cantidad}</p>
                  </div>
                  <p className="font-bold text-gray-800">
                    ${(Number(item.precio) * item.cantidad).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-bold mb-4 text-gray-800">Detalles del Pago</h2>
            <div className="space-y-2">
              <div className="flex justify-between text-gray-700">
                <span>Subtotal:</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>IVA (16%):</span>
                <span>${iva.toFixed(2)}</span>
              </div>
              <div className="border-t pt-2 mt-2">
                <div className="flex justify-between text-2xl font-bold text-gray-800">
                  <span>Total:</span>
                  <span className="text-blue-600">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold mb-4 text-gray-800">Información de Entrega</h2>
            <div className="space-y-2 text-gray-700 mb-6">
              <p><strong>Nombre:</strong> {user?.nombre}</p>
              <p><strong>Email:</strong> {user?.email}</p>
              <p className="text-sm text-gray-500 mt-4">
                * En una aplicación real, aquí agregarías dirección de envío y método de pago
              </p>
            </div>

            <button
              onClick={confirmarPago}
              disabled={procesando}
              className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 text-xl font-bold transition disabled:bg-gray-400 flex items-center justify-center gap-2"
            >
              {procesando ? (
                <>
                  <span className="animate-spin">⏳</span>
                  Procesando...
                </>
              ) : (
                <>
                  <CheckCircle size={24} />
                  Confirmar Pago
                </>
              )}
            </button>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}