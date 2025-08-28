import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Estudiante } from '../models/estudiante.model';

@Injectable({
  providedIn: 'root'
})
export class UserStateService {
  private estudianteSubject = new BehaviorSubject<Estudiante | null>(null);
  estudiante$ = this.estudianteSubject.asObservable();

  constructor() { }

  setEstudiante(estudiante: Estudiante): void {
    this.estudianteSubject.next(estudiante);
  }

  getEstudiante(): Estudiante | null {
    return this.estudianteSubject.value;
  }
}