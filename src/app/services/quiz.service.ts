import { Injectable } from '@angular/core';
import { Question } from '../models/question.model';

@Injectable({
  providedIn: 'root'
})
export class QuizService {

  /*private questions: Question[] = [
    {
      question: 'What does AdTech refer to?',
      options: [
        'Only TV advertisements',
        'Technology used to manage digital advertising',
        'Print media advertising',
        'Radio marketing'
      ],
      correctAnswer: 1
    },
    {
      question: 'What does CPM stand for?',
      options: [
        'Cost Per Marketing',
        'Clicks Per Minute',
        'Cost Per Mille (1000 impressions)',
        'Cost Per Month'
      ],
      correctAnswer: 2
    }
  ];

  getQuestions(): Question[] {
    return this.questions;
  }*/
 private questions: Question[] = [
  {
    question: 'What does AdTech refer to?',
    options: [
      'Only TV advertisements',
      'Technology used to manage digital advertising',
      'Print media advertising',
      'Radio marketing'
    ],
    correctAnswer: 1
  },
  {
    question: 'What does CPM stand for?',
    options: [
      'Cost Per Month',
      'Cost Per Mille (1000 impressions)',
      'Cost Per Click',
      'Campaign Performance Metric'
    ],
    correctAnswer: 1
  },
  {
    question: 'Which platform helps advertisers buy ad inventory?',
    options: ['SSP', 'DSP', 'DMP', 'Ad Server'],
    correctAnswer: 1
  },
  {
    question: 'What is an impression?',
    options: [
      'When an ad is clicked',
      'When an ad is viewed',
      'When an ad is purchased',
      'When an ad is shared'
    ],
    correctAnswer: 1
  },
  {
    question: 'What does CPC mean?',
    options: [
      'Cost Per Campaign',
      'Click Per Cost',
      'Cost Per Click',
      'Cost Per Conversion'
    ],
    correctAnswer: 2
  },
  {
    question: 'Which is responsible for selling ad inventory?',
    options: ['DSP', 'SSP', 'DMP', 'CDN'],
    correctAnswer: 1
  },
  {
    question: 'What is programmatic advertising?',
    options: [
      'Manual ad buying',
      'Automated ad buying using software',
      'Social media advertising',
      'Email marketing'
    ],
    correctAnswer: 1
  },
  {
    question: 'What does CTR stand for?',
    options: [
      'Click Through Rate',
      'Cost To Reach',
      'Campaign Tracking Ratio',
      'Cost Through Revenue'
    ],
    correctAnswer: 0
  },
  {
    question: 'Which data platform manages audience data?',
    options: ['DSP', 'SSP', 'DMP', 'Ad Exchange'],
    correctAnswer: 2
  },
  {
    question: 'What is RTB?',
    options: [
      'Real Time Bidding',
      'Revenue Tracking Base',
      'Return To Business',
      'Reach Target Buyer'
    ],
    correctAnswer: 0
  }
];
getQuestions(): Question[] {
    return this.questions;
  }
}
