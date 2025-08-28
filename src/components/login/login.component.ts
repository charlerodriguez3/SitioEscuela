import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { Router } from '@angular/router';
import { Estudiante } from '../../models/estudiante.model';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  estudiante: Estudiante = {
    Id: 0,
    Nombre: '',
    Apellido: '',
    Correo: '',
    Clave: '',
    Creditos: 0
  };

  constructor(private authService: AuthService,  private router: Router) {}

  onSubmit() {
    this.authService.login(this.estudiante).subscribe({
      next: (response) => {
        console.log('Login exitoso:', response);
        this.router.navigate(['/home']);
      },
      error: (error) => {
        console.error('Error de login:', error);
      },
    });

  }
}
