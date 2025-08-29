// src/app/user.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Estudiante } from '../models/estudiante.model';
import { MisMaterias } from '../models/misMaterias.model';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getUserInfoByEmail(email: string): Observable<Estudiante> {
    return this.http.get<Estudiante>(`${this.apiUrl}/Estudiante/GetEstudianteByCorreo/${email}`);
  }

  getInfoHomeByEstudianteId(id: number): Observable<MisMaterias[]>{
    return this.http.get<MisMaterias[]>(`${this.apiUrl}/Estudiante/GetMisMaterias/${id}`);
  }
  eliminarMateria(claseId: number, estudianteId : number): Observable<boolean> {
    return this.http.delete<boolean>(`${this.apiUrl}/ApiMaterias/EliminarMateria/${estudianteId}/${claseId}`);
  }


}