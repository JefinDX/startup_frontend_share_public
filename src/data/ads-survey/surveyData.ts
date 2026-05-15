export interface SurveyQuestion {
  id: number;
  question: string;
  options: string[];
}

export const questions: SurveyQuestion[] = [
  {
    id: 1,
    question: "How satisfied are you with our product?",
    options: [
      "Very Satisfied",
      "Satisfied",
      "Neutral",
      "Dissatisfied",
      "Very Dissatisfied",
    ],
  },
  {
    id: 2,
    question: "How likely are you to recommend our product to others?",
    options: ["Very Likely", "Likely", "Neutral", "Unlikely", "Very Unlikely"],
  },
  {
    id: 3,
    question: "How often do you use our product?",
    options: ["Daily", "Weekly", "Monthly", "Rarely", "Never"],
  },
  {
    id: 4,
    question: "What feature do you find most useful?",
    options: ["Feature A", "Feature B", "Feature C", "Feature D", "Other"],
  },
  {
    id: 5,
    question: "How would you rate the ease of use of our product?",
    options: ["Very Easy", "Easy", "Moderate", "Difficult", "Very Difficult"],
  },
];
