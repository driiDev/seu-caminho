import { Component, OnInit, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { QuizService } from '../../services/quiz.service';

@Component({
  selector: 'app-resultado',
  imports: [RouterLink],
  templateUrl: './resultado.component.html',
  styleUrl: './resultado.component.css'
})
export class ResultadoComponent implements OnInit {
  readonly quizService = inject(QuizService);
  private readonly router = inject(Router);

  ngOnInit(): void {
    if (!this.quizService.quizFinalizado()) {
      this.router.navigate(['/quiz']);
    }
  }

  refazerQuiz(): void {
    this.quizService.reiniciar();
    this.router.navigate(['/quiz']);
  }

  compartilharWhatsApp(): void {
    const perfil = this.quizService.perfilVencedor();
    const texto = `Fiz o teste vocacional Escolha Seu Caminho e meu perfil deu: ${perfil.titulo}! Descobri várias ideias de carreiras e cursos gratuitos em Sapucaia do Sul.`;
    const url = `https://wa.me/?text=${encodeURIComponent(texto)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}