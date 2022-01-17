import { colors } from '@theme'

export enum StatusType {
  COMPLETED = 'View Results',
  RESUME = 'Resume Quiz',
  STARTED = 'Start Quiz'
}

export enum AnswerType {
  WRONG = 'WRONG',
  SKIPPED = 'SKIPPED',
  CORRECT = 'CORRECT'
}

export enum ChapterDetailsTabs {
  VIDEOS = 'VIDEOS',
  QUIZ = 'QUIZ'
}

export enum SchoolItemType {
  VIDEO = 'video',
  QUIZ = 'quiz'
}

export enum SchoolQuizVideoFinalStatus {
  COMPLETED = 'completed',
  INCOMPLETED = 'incompleted'
}

export const promotionalData = [
  {
    id: 1,
    promotionalTitle: 'Play Cash Games',
    promotionalSubTitle: 'Instant money withdrawal',
    buttonBackgroundColor: colors.palette.grey41,
    backgroundImage3x: './assets/cash-games.png',
  },
  {
    id: 2,
    promotionalTitle: 'Play Freerolls',
    promotionalSubTitle: 'Instant money withdrawal',
    buttonBackgroundColor: colors.palette.brownB1,
    backgroundImage3x: './assets/cash-games.png',
  },
  {
    id: 3,
    promotionalTitle: 'Play Featured Tournament',
    promotionalSubTitle: 'Instant money withdrawal',
    buttonBackgroundColor: colors.palette.brownAD7,
    backgroundImage3x: './assets/cash-games.png',
  },
]
