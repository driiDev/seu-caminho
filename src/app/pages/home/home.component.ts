import { Component, inject } from '@angular/core';
import { QuizService } from '../../services/quiz.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  readonly quizService = inject(QuizService);

}
