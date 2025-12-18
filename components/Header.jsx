'use client';
import { ShoppingCart, User, LogOut, Search } from 'lucide-react';
import { useAuth } from '../context/authContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Header({ searchTerm, setSearchTerm }) {
  const { user, logout } = useAuth();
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
        
        {setSearchTerm && (
          <div className="flex gap-2">
            <Link href="/">
              <button className="px-4 py-2 bg-blue-700 rounded hover:bg-blue-800 transition">
                Inicio
              </button>
            </Link>
            <div className="flex-1 flex items-center bg-white rounded overflow-hidden">
              <Search className="ml-3 text-gray-400" size={20} />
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