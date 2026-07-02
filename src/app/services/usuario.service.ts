import { Injectable } from '@angular/core';
import { Usuario } from '../../models/usuario';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {

  private usuarios: Usuario[] = [
    { id: 1, nombre: 'Juan', correo: 'juan@gmail.com' },
    { id: 2, nombre: 'Ana', correo: 'ana@gmail.com' }
  ];

  obtenerTodos(): Usuario[] {
    return this.usuarios;
  }

  agregar(usuario: Usuario) {
    this.usuarios.push(usuario);
  }

  actualizar(usuario: Usuario) {
    const index = this.usuarios.findIndex(u => u.id === usuario.id);
    if (index !== -1) {
      this.usuarios[index] = usuario;
    }
  }

  eliminar(id: number) {
    this.usuarios = this.usuarios.filter(u => u.id !== id);
  }
}
