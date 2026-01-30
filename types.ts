
export interface Question {
  id: number;
  category: string;
  text: string;
  answer: string;
  explanation: string;
  options: string[];
}

export interface UserStats {
  score: number;
  correctAnswers: number;
  totalAnswered: number;
}
