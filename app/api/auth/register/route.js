import { supabase } from '@/lib/supabase';
import bcrypt from 'bcryptjs';
import { NextResponse } from 'next/server';
import { crearToken } from '@/lib/auth';

export async function POST(request) {
  try {
    const { nombre, email, password } = await request.json();

    console.log('📝 Registro iniciado:', { nombre, email }); // Debug

    // Validaciones
    if (!nombre || !email || !password) {
      return NextResponse.json(
        { error: 'Todos los campos son requeridos' },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: 'La contraseña debe tener al menos 6 caracteres' },
        { status: 400 }
      );
    }

    // Verificar si el usuario ya existe
    const { data: existingUser } = await supabase
      .from('usuarios')
      .select('email')
      .eq('email', email)
      .single();

    if (existingUser) {
      return NextResponse.json(
        { error: 'El email ya está registrado' },
        { status: 400 }
      );
    }

    //*Si paso todos los controles anteriores, se crea el usuario
    // Encriptar contraseña: Nunca se guarda la contraseña tal cual la escribe el usuario. 
    // Si alguien hackeara la base de datos, no podría ver las contraseñas reales.
    const hashedPassword = await bcrypt.hash(password, 10);

    // Crear usuario
    const { data: newUser, error } = await supabase
      .from('usuarios')
      .insert([
        {
          nombre,
          email,
          password: hashedPassword
        }
      ])
      .select()
      .single();

    if (error) {
      console.error('❌ Error al crear usuario:', error);
      return NextResponse.json(
        { error: 'Error al crear usuario: ' + error.message },
        { status: 500 }
      );
    }

    console.log('✅ Usuario creado:', newUser);
    // La Entrega del "Carnet de Identidad" (JWT)
    // Tras crear el usuario, el servidor no le pide que inicie sesión otra vez. En su lugar:
    // Genera un Token JWT usando crearToken().
    // Este token lleva dentro los datos del usuario (id, email).
    // El servidor responde enviando ese token al navegador.

    // Crear token JWT
    const token = crearToken({
      id: newUser.id,
      email: newUser.email,
      nombre: newUser.nombre
    });

    return NextResponse.json({ //El servidor responde enviando ese token al navegador, para no le pide que inicie sesión otra vez. 
      token,
      user: {
        id: newUser.id,
        email: newUser.email,
        nombre: newUser.nombre
      }
    });
  } catch (error) {
    console.error('❌ Error en registro:', error);
    return NextResponse.json(
      { error: 'Error en el servidor: ' + error.message },
      { status: 500 }
    );
  }
}
