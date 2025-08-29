
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';
import { Companero } from '../models/companero.model';

@Injectable({
  providedIn: 'root'
})
export class MateriaService {

  private apiUrl = environment.apiUrl;  

  constructor(private http: HttpClient) { }

  crearMateria(profesorId: number, materia: number, estudianteId: number): Observable<boolean> {

    profesorId = +profesorId;
    materia = +materia;
    const body = {
      IdProfesor : profesorId,
      IdMateria : materia,
      IdEstudiante : estudianteId
    };
    //console.log(body);
    return this.http.post<boolean>(`${this.apiUrl}/ApiMaterias/CrearMateria`, body); 
  }

  obtenerCompanerosPorEstudiante(estudianteId: number): Observable<Companero[]> {
    console.log(estudianteId);
    return this.http.get<Companero[]>(`${this.apiUrl}/ApiMaterias/GetCompaneros/${estudianteId}`);
  }

}
