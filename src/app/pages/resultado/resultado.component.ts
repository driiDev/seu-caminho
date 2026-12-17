import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { QuizService } from '../../services/quiz.service';
import { PerfilId } from '../../models/perfil-id.model';

@Component({
  selector: 'app-resultado',
  imports: [RouterLink],
  templateUrl: './resultado.component.html',
  styleUrl: './resultado.component.css'
})
export class ResultadoComponent implements OnInit {
  readonly quizService = inject(QuizService);
  private readonly router = inject(Router);

  // Controla qual card de profissão está aberto (começa com o 1º aberto)
  readonly carreiraExpandida = signal<number | null>(0);

  // Controla o painel "Não me identifiquei — explorar outras áreas"
  readonly mostrarExplorador = signal<boolean>(false);
  readonly perfilVisualizadoId = signal<PerfilId | null>(null);

  readonly perfilExibido = computed(() => {
    const idManual = this.perfilVisualizadoId();
    return idManual
      ? this.quizService.buscarPerfilPorId(idManual)
      : this.quizService.perfilVencedor();
  });

  readonly explorandoOutro = computed(() => {
    const idManual = this.perfilVisualizadoId();
    return idManual !== null && idManual !== this.quizService.perfilVencedor().id;
  });

  ngOnInit(): void {
    if (!this.quizService.quizFinalizado()) {
      this.router.navigate(['/quiz']);
    }
  }

  toggleCarreira(index: number): void {
    this.carreiraExpandida.update((atual) => (atual === index ? null : index));
  }

  toggleExplorador(): void {
    this.mostrarExplorador.update((aberto) => !aberto);
  }

  explorarArea(id: PerfilId): void {
    this.perfilVisualizadoId.set(id);
    this.carreiraExpandida.set(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  voltarResultadoOriginal(): void {
    this.perfilVisualizadoId.set(null);
    this.carreiraExpandida.set(0);
  }

  refazerQuiz(): void {
    this.quizService.reiniciar();
    this.router.navigate(['/quiz']);
  }

  compartilharWhatsApp(): void {
    const perfil = this.quizService.perfilVencedor();
    const texto = `Fiz o teste vocacional Escolha Seu Caminho e minha área principal deu: ${perfil.titulo}! Descobri profissões por dentro e cursos na região de Sapucaia do Sul.`;
    const url = `https://wa.me/?text=${encodeURIComponent(texto)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}