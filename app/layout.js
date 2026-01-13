import "./globals.css";
import { AuthProvider } from '../context/authContext';
import { Toaster } from 'react-hot-toast';
import Footer from '../components/Footer';

export const metadata = {
  title: "E-Commerce App 🛒",
  description: "Aplicación de comercio electrónico construida con Next.js y React.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`antialiased`} >

        <AuthProvider>
          <Toaster position="top-right" />
          {children}
        </AuthProvider>
        <Footer />  {/* Agregamos el Footer aquí para que aparezca en todas las páginas */}
      </body>
    </html>
  );
}
