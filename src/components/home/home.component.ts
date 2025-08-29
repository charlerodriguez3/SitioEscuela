import { Component } from '@angular/core';
import { UserService } from '../../services/user.service';
import { Estudiante } from '../../models/estudiante.model';
import { UserStateService } from '../../services/user-state.service';
import { CommonModule } from '@angular/common';
import { MisMaterias } from '../../models/misMaterias.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  estudiante: Estudiante | null = null;
  misMaterias: MisMaterias[] = [];

  constructor(private userStateService: UserStateService,
    private userService: UserService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.userStateService.estudiante$.subscribe(estudiante => {
      this.estudiante = estudiante;
    });
    if (this.estudiante?.id !== undefined) {
    this.userService.getInfoHomeByEstudianteId(this.estudiante?.id).subscribe({
      next: (data) => {
        this.misMaterias = data || [];  
      },
      error: (error) => {
        console.error('Error al cargar la info del home:', error);
      }
    });
    }else{
      console.error('El id del estudiante no está disponible.');
    }
  }
  eliminarMateria(claseId: number, estudianteId: number): void {
    this.userService.eliminarMateria(claseId, estudianteId).subscribe({
      next: (seElimino: boolean) => {
        if(seElimino){
          this.misMaterias = this.misMaterias.filter(materia => materia.claseId !== claseId);
          this.router.navigate(['/home'])
        }
      },
      error: (error) => {
        console.error('Error al eliminar la materia:', error);
      }
    });
  }

  navegar(comp: string): void {
    this.router.navigate([comp]);
  }

}
