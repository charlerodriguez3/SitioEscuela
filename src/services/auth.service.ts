import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { Estudiante } from '../models/estudiante.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'https://localhost:7220/api'; 

  constructor(private http: HttpClient) {}

  login(estudiante: Estudiante): Observable<any> {
    const credentials = {
      Correo: estudiante.Correo,
      Clave: estudiante.Clave
    };
    return this.http.post(`${this.apiUrl}/Auth`, credentials).pipe(
      tap((response: any) =>{
        if(response.token){
          localStorage.setItem('jwtToken',response.token);
        }
      })
    );
  }


  getToken(): string | null {
    return localStorage.getItem('jwtToken');
  }

  // Método para eliminar el token al cerrar sesión
  logout(): void {
    localStorage.removeItem('jwtToken');
  }

}
