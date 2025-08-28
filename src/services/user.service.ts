// src/app/user.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Estudiante } from '../models/estudiante.model';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private apiUrl = 'https://localhost:7220/api';

  constructor(private http: HttpClient) {}

  getUserInfoByEmail(email: string): Observable<Estudiante> {
    // Este endpoint debe devolver un objeto Estudiante completo
    return this.http.get<Estudiante>(`${this.apiUrl}/estudiantes/byemail/${email}`);
  }
}