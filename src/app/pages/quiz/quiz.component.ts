import { Component, inject } from '@angular/core';
import { QuizService } from '../../services/quiz.service';
import { Router } from '@angular/router';
import { PerfilId } from '../../models/perfil-id.model';

@Component({
  selector: 'app-quiz',
  imports: [],
  templateUrl: './quiz.component.html',
  styleUrl: './quiz.component.css',
})
export class QuizComponent {
  readonly quizService = inject(QuizService);
  private readonly router = inject(Router);

  selecionarOpcao(perfil: PerfilId): void {
    const estavaNaUltima =
      this.quizService.indiceAtual() === this.quizService.totalPerguntas() - 1;

    this.quizService.responder(perfil);

    if(estavaNaUltima){
      this.router.navigate(['/resultado']);
    }
  }

}
