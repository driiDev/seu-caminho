import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { QuizComponent } from './pages/quiz/quiz.component';
import { ResultadoComponent } from './pages/resultado/resultado.component';
import { CarreirasComponent } from './pages/carreiras/carreiras.component';
import { OndeEstudarComponent } from './pages/onde-estudar/onde-estudar.component';
import { PrimeiroEmpregoComponent } from './pages/primeiro-emprego/primeiro-emprego.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'Início — Escolha Seu Caminho'
  },
  {
    path: 'quiz',
    component: QuizComponent,
    title: 'Teste Vocacional — Escolha Seu Caminho'
  },
  {
    path: 'resultado',
    component: ResultadoComponent,
    title: 'Seu Resultado — Escolha Seu Caminho'
  },
  {
    path: 'carreiras',
    component: CarreirasComponent,
    title: 'Carreiras em Alta — Escolha Seu Caminho'
  },
  {
    path: 'onde-estudar',
    component: OndeEstudarComponent,
    title: 'Onde Estudar — Escolha Seu Caminho'
  },
  {
    path: 'primeiro-emprego',
    component: PrimeiroEmpregoComponent,
    title: 'Primeiro Emprego — Escolha Seu Caminho'
  },
  { path: '**', redirectTo: '' }
];
