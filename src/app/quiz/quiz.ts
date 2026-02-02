import { Component, OnInit,NgZone } from '@angular/core';
import { QuizService } from '../services/quiz.service';
import { Question } from '../models/question.model';
import { CommonModule } from '@angular/common';
import { Result } from '../result/result';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-quiz',
  imports: [CommonModule,Result],
  templateUrl: './quiz.html',
  styleUrl: './quiz.scss',
})
export class Quiz implements OnInit{
   /* quizStarted = false;
    isQuizCompleted = false;
    timeLeft = 120; 
    timer: any;

currentQuestionIndex = 0;
selectedOption: number | null = null;
score = 0;


questions: Question[] = [];

constructor(private quizService: QuizService) {}

ngOnInit(): void {
  this.questions = this.quizService.getQuestions();
}


startQuiz() {
  this.quizStarted = true;
  this.startTimer();
}

startTimer() {
  this.timer = setInterval(() => {
    this.timeLeft--;

    if (this.timeLeft <= 0) {
      clearInterval(this.timer);
      this.completeQuiz();
    }
  }, 1000);
}
selectOption(index: number) {
  this.selectedOption = index;
}

nextQuestion() {
  // check answer only if user selected
  if (this.selectedOption !== null) {
    if (
      this.selectedOption ===
      this.questions[this.currentQuestionIndex].correctAnswer
    ) {
      this.score++;
    }
  }

  this.selectedOption = null;
  this.currentQuestionIndex++;

  // quiz finished
  if (this.currentQuestionIndex === this.questions.length) {
    this.completeQuiz();
  }
}
//end quiz
completeQuiz() {
  this.isQuizCompleted = true;
  clearInterval(this.timer); // stop timer
}
resetQuiz() {
  clearInterval(this.timer);
  this.score = 0;
  this.currentQuestionIndex = 0;
  this.selectedOption = null;
  this.isQuizCompleted = false;
  this.quizStarted = false;
  this.timeLeft = 120;   // reset whole quiz timer
 
}
get isTimeLow(): boolean {
  return this.timeLeft <= 30;
}*/

/* quizStarted = false;

  // 👉 TOTAL QUIZ TIME (2 minutes)
  timeLeft = 120;
  timer: any;

  currentQuestionIndex = 0;
  selectedOption: number | null = null;
  score = 0;
  isQuizCompleted = false;

  questions: Question[] = [];

  constructor(private quizService: QuizService,
              private ngZone: NgZone
  ) {}

  ngOnInit(): void {
    this.questions = this.quizService.getQuestions();
  }

  // ================= TIMER =================
  startQuiz() {
    this.quizStarted = true;
    this.startTimer();
  }

 /* startTimer() {
    this.timer = setInterval(() => {
      this.timeLeft--;

      if (this.timeLeft <= 0) {
        this.completeQuiz();
      }
    }, 1000);
  }*/

    /*startTimer() {
  this.ngZone.run(() => {
    this.timer = setInterval(() => {
      this.timeLeft--;

      if (this.timeLeft <= 0) {
        this.completeQuiz();
      }
    }, 1000);
  });
}


  // ================= QUIZ LOGIC =================
  selectOption(index: number) {
    this.selectedOption = index;
  }

  nextQuestion() {
    // validate answer
    if (this.selectedOption !== null) {
      if (
        this.selectedOption ===
        this.questions[this.currentQuestionIndex].correctAnswer
      ) {
        this.score++;
      }
    }

    this.selectedOption = null;
    this.currentQuestionIndex++;

    // end quiz if last question
    if (this.currentQuestionIndex === this.questions.length) {
      this.completeQuiz();
    }
  }

  completeQuiz() {
    this.isQuizCompleted = true;
    clearInterval(this.timer); // STOP TIMER ONLY HERE
  }

  resetQuiz() {
    this.quizStarted = false;
    this.isQuizCompleted = false;

    this.score = 0;
    this.currentQuestionIndex = 0;
    this.selectedOption = null;

    this.timeLeft = 120;
    clearInterval(this.timer);
  }

  // ================= UI HELPERS =================
  get isTimeLow(): boolean {
    return this.timeLeft <= 30;
  }

  get progressPercent(): number {
    return ((this.currentQuestionIndex + 1) / this.questions.length) * 100;
  }

  get formattedTime(): string {
  const minutes = Math.floor(this.timeLeft / 60);
  const seconds = this.timeLeft % 60;

  return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}*/

quizStarted = false;
  timeLeft = 120; // 2 minutes (GLOBAL)
  timerSub!: Subscription;

  currentQuestionIndex = 0;
  selectedOption: number | null = null;
  score = 0;
  isQuizCompleted = false;

  questions: Question[] = [];

  constructor(private quizService: QuizService) {}

  ngOnInit(): void {
    this.questions = this.quizService.getQuestions();
  }

  // ================= TIMER =================
  startQuiz() {
    this.quizStarted = true;
    this.startTimer();
  }

  startTimer() {
    this.timerSub = interval(1000).subscribe(() => {
      this.timeLeft--;

      if (this.timeLeft <= 0) {
        this.completeQuiz();
      }
    });
  }

  // ================= QUIZ =================
  selectOption(index: number) {
    this.selectedOption = index;
  }

  nextQuestion() {
    if (this.selectedOption !== null) {
      if (
        this.selectedOption ===
        this.questions[this.currentQuestionIndex].correctAnswer
      ) {
        this.score++;
      }
    }

    this.selectedOption = null;
    this.currentQuestionIndex++;

    if (this.currentQuestionIndex === this.questions.length) {
      this.completeQuiz();
    }
  }

  completeQuiz() {
    this.isQuizCompleted = true;
    this.timerSub?.unsubscribe(); // STOP timer
  }

  resetQuiz() {
    this.quizStarted = false;
    this.isQuizCompleted = false;
    this.score = 0;
    this.currentQuestionIndex = 0;
    this.selectedOption = null;
    this.timeLeft = 120;
    this.timerSub?.unsubscribe();
  }

  // ================= UI =================
  get formattedTime(): string {
    const min = Math.floor(this.timeLeft / 60);
    const sec = this.timeLeft % 60;
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
  }

  get isTimeLow(): boolean {
    return this.timeLeft <= 30;
  }
}

