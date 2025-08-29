import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { Estudiante } from '../models/estudiante.model';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = environment.apiUrl; 

  constructor(private http: HttpClient) {}

  login(estudiante: Estudiante): Observable<any> {
    const credentials = {
      Correo: estudiante.correo,
      Clave: estudiante.clave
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

  logout(): void {
    localStorage.removeItem('jwtToken');
  }

}
