import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { QuizComponent } from './pages/quiz/quiz.component';
import { ResultadoComponent } from './pages/resultado/resultado.component';
import { OportunidadesComponent } from './pages/oportunidades/oportunidades.component';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'quiz', component: QuizComponent },
    { path: 'resultado', component: ResultadoComponent },
    { path: 'oportunidades', component: OportunidadesComponent },
    { path: '**', redirectTo: ''}
];
