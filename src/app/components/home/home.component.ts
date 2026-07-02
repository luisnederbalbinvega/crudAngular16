import { Component } from '@angular/core';
import { UsuarioService } from 'src/app/services/usuario.service';
import { Usuario } from 'src/models/usuario';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {

    empresa:string='Desarrollo de Software';
    contador=0;
    isDisabled= true;
    nombre:string='didier';
    modoEdicion = false;

    usuarios:Usuario[]=[];

    formulario: FormGroup;

    constructor( private fb: FormBuilder,private usuarioService: UsuarioService) {
      this.formulario = this.fb.group({
        id: [''],
        nombre: [''],
        correo: ['']
      });
    }
    
    ngOnInit() {
      this.usuarios = this.usuarioService.obtenerTodos();
    } 

    cargarUsuario(usuario: any) {
      this.formulario.patchValue(usuario);

    }
    guardar() {
      //console.log("formulario-->"+ JSON.stringify(this.formulario.value)); 
      if(this.formulario.value.id==''){
        console.log("guardar");
        this.formulario.value.id=this.usuarios.length+1;
        this.usuarioService.agregar(this.formulario.value);
        alert('Usuario guardado');
        this.formulario.reset();
      }
      else{  
      //console.log(this.formulario.value.id);
      this.usuarioService.actualizar(this.formulario.value);
      alert('Usuario actualizado');
      this.formulario.reset();
      
      }
    }

    eliminar(id:number){
      this.usuarioService.eliminar(id);
      this.usuarios = this.usuarioService.obtenerTodos();
    }

    editar(usuario:Usuario){
      this.cargarUsuario(usuario);
      this.modoEdicion = true;
    }

    aumentar(){
      this.contador= this.contador+1;
    }
    disminuir(){
      this.contador= this.contador-1;
    }
}
