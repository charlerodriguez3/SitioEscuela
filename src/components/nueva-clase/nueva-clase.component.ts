import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MateriaService } from '../../services/materia.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-nueva-clase',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './nueva-clase.component.html',
  styleUrl: './nueva-clase.component.css'
})
export class NuevaClaseComponent {
  profesores = [
    { id: 1, nombre: 'Martin', apellido: 'Caballero' },
    { id: 2, nombre: 'Luciano', apellido: 'Pereira' },
    { id: 3, nombre: 'Antonia', apellido: 'Grisales' },
    { id: 4, nombre: 'Paola', apellido: 'Jimenez' },
    { id: 5, nombre: 'Felipe', apellido: 'Solis' }
  ];

  materias = [
    { id: 1, nombre: 'Español' },
    { id: 2, nombre: 'Matematicas' },
    { id: 3, nombre: 'Sociales' },
    { id: 4, nombre: 'Historia' },
    { id: 5, nombre: 'EdFisica' },
    { id: 6, nombre: 'Artes' },
    { id: 7, nombre: 'Danza' },
    { id: 8, nombre: 'Quimica' },
    { id: 9, nombre: 'Etica' },
    { id: 10, nombre: 'Mecanica' }
  ];
  
  estudiante = JSON.parse(localStorage.getItem('estudiante') || '{}');
  profesorId: number = 0;  
  materiaId: number = 0; 
  estudianteId: number = this.estudiante?.id ?? null;
  formSubmitted: boolean = false;  
  constructor(private materiaService: MateriaService, private router : Router) {}
  onSubmit() {
    this.materiaService.crearMateria(this.profesorId, this.materiaId, this.estudianteId).subscribe({
      next: (response) => {
        if (response) {
          this.formSubmitted = true;
          this.router.navigate(['/home'])
        } else {
          console.error('Error al crear la materia');
        }
      },
      error: (err) => {
        // En caso de error en la solicitud HTTP
        console.error('Error en la solicitud HTTP:', err);
      }
    });
  }
}
