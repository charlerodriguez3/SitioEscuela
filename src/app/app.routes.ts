import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from '../components/login/login.component';
import { HomeComponent } from '../components/home/home.component';
import { CompanerosComponent } from '../components/companeros/companeros.component';
import { NuevaClaseComponent } from '../components/nueva-clase/nueva-clase.component';
import { NgModule } from '@angular/core';

export const routes: Routes = [
    { path: 'login', component: LoginComponent },
  { path: 'home', component: HomeComponent },
  { path: 'companeros', component: CompanerosComponent }, 
  { path: 'nueva-clase', component: NuevaClaseComponent },
  { path: '', redirectTo: '/login', pathMatch: 'full' }, 
  { path: '**', redirectTo: '/login' }, 
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }