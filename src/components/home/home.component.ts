import { Component } from '@angular/core';
import { UserService } from '../../services/user.service';
import { Estudiante } from '../../models/estudiante.model';
import { UserStateService } from '../../services/user-state.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  estudiante: Estudiante | null = null;

  constructor(private userStateService: UserStateService) {}

  ngOnInit(): void {
    this.userStateService.estudiante$.subscribe(estudiante => {
      this.estudiante = estudiante;
    });
  }
}
