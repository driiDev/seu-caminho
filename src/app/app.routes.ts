import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { QuizComponent } from './pages/quiz/quiz.component';
import { ResultadoComponent } from './pages/resultado/resultado.component';
import { OndeEstudarComponent } from './pages/onde-estudar/onde-estudar.component';
import { PrimeiroEmpregoComponent } from './pages/primeiro-emprego/primeiro-emprego.component';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'quiz', component: QuizComponent },
    { path: 'resultado', component: ResultadoComponent },
    { path: 'onde-estudar', component: OndeEstudarComponent },
    { path: 'primeiro-emprego', component: PrimeiroEmpregoComponent },
    { path: '**', redirectTo: ''}
];
