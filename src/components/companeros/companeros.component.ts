import { Component } from '@angular/core';
import { MateriaService } from '../../services/materia.service';
import { Companero } from '../../models/companero.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-companeros',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './companeros.component.html',
  styleUrl: './companeros.component.css'
})
export class CompanerosComponent {
  estudiante = JSON.parse(localStorage.getItem('estudiante') || '{}');
  companeros: Companero[] = [];  
  estudianteId: number = this.estudiante?.id ?? null;

  constructor(private companerosService: MateriaService) {}

  ngOnInit(): void {
    this.companerosService.obtenerCompanerosPorEstudiante(this.estudianteId).subscribe({
      next: (data) => {
        this.companeros = data;
      },
      error: (error) => {
        console.error('Error al obtener los compañeros:', error);
      }
    });
  }
}
