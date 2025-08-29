import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { Router } from '@angular/router';
import { Estudiante } from '../../models/estudiante.model';
import { UserStateService } from '../../services/user-state.service';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  estudiante: Estudiante = {
    id: 0,
    nombre: '',
    apellido: '',
    correo: '',
    clave: '',
    creditos: 0
  };

  constructor(
    private authService: AuthService,
    private userService: UserService,
    private router: Router,
    private userStateService: UserStateService 
  ) {}

  
  onSubmit() {
    this.authService.login(this.estudiante).subscribe({
      next: (response: any) => {
        console.log('Login exitoso:', response);

  
        const userEmail = this.estudiante.correo; 
        

        this.userService.getUserInfoByEmail(userEmail).subscribe({
          next: (estudiante: Estudiante) => {
            localStorage.setItem('estudiante', JSON.stringify(estudiante));
            this.userStateService.setEstudiante(estudiante);
            this.router.navigate(['/home']);
          }
        });
      },
      error: (error) => {
        console.error('Error de login:', error);
      },
    });
  }
}
