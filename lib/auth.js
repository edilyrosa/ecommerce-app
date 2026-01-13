// lib/auth.js
import jwt from 'jsonwebtoken';

export function verificarToken(token) {
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return { valid: true, data: decoded };
  } catch (error) {
    return { valid: false, error: error.message };
  }
}

export function crearToken(payload) {
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });
}
// Usado en:
//En app/api/auth/register/route.js → En funct POST, despues de hacer el INSERT del nuevo usuario
//En app/api/auth/login/route.js 
// Para crear el token y enviarlo como NextResponse.json(token, user)
    
 //* const token = crearToken({
    //   id: newUser.id,
    //   email: newUser.email,
    //   nombre: newUser.nombre
    // });