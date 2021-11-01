export interface PokerSchoolQuestionProps {
  currentQuestion: any
  questionNumber: number
  totalQuestions: number
  nextQuestion: () => void
  prevQuestion: () => void
  saveQuestionResponse: (answers) => void
  isMultiSelect: boolean
  userRecordedAnswers: any
  isShowSolution: boolean
  quizStatus: string
  goBackRoute: string
  quizSubmitting: boolean
}
