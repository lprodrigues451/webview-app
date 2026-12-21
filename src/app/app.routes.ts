import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { InforAngular } from './components/infor-angular/infor-angular';
import { FirstComponent } from './first-component/first-component';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    title: 'Início'
  },
  {
    path: 'infor-angular',
    component: InforAngular,
    title: 'Informações sobre Angular'
  },
  {
    path: 'first-component',
    component: FirstComponent,
    title: 'Criação de um Primeiro Componente'
  },
  {
    path: '**',
    redirectTo: ''
  }
];