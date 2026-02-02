import { Component,Input,Output,EventEmitter} from '@angular/core';


@Component({
  selector: 'app-result',
  templateUrl: './result.html',
  styleUrl: './result.scss',
})
export class Result {
  @Input() score: number = 0;
  @Input() totalQuestions: number = 0;

  @Output() restart  = new EventEmitter();

  restartQuiz() {
    this.restart.emit();
  }
  getPerformanceMessage(): string {
  const percentage = (this.score / this.totalQuestions) * 100;

  if (percentage >= 80) return 'Excellent Performance ';
  if (percentage >= 50) return 'Good Job ';
  return 'Needs Improvement ';
}


}
