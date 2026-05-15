import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { questions, type SurveyQuestion } from "@/data/ads-survey/surveyData";

export default function SurveyFullViewPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});

  const question: SurveyQuestion = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const handleAnswer = (value: string) => {
    setAnswers((prev) => ({ ...prev, [question.id]: value }));
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  };

  const handleSubmit = () => {
    console.log("Survey answers:", answers);
    // Here you would typically send the answers to your backend
    alert("Survey submitted successfully!");
  };

  const [open, setOpen] = useState(false);

  return (
    // <Dialog>
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {/* <Button variant="outline">VIEW AD</Button> */}
        <Button variant="secondary">TAKE SURVEY</Button>
      </DialogTrigger>
      <DialogContent className="max-w-full max-h-full w-screen h-screen p-0 [&>button]:hidden">
        <div className="container mx-auto p-4 max-w-2xl">
          <Progress value={progress} className="w-full mb-8" />
          <Card>
            <CardHeader>
              <CardTitle>
                Question {currentQuestion + 1} of {questions.length}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <h2 className="text-2xl font-bold mb-4">{question.question}</h2>
              <RadioGroup
                onValueChange={handleAnswer}
                value={answers[question.id]}
              >
                {question.options.map((option, index) => (
                  <div className="flex items-center space-x-2 mb-2" key={index}>
                    <RadioGroupItem value={option} id={`option-${index}`} />
                    <Label htmlFor={`option-${index}`}>{option}</Label>
                  </div>
                ))}
              </RadioGroup>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button onClick={handlePrevious} disabled={currentQuestion === 0}>
                Previous
              </Button>
              {currentQuestion === questions.length - 1 ? (
                <Button onClick={handleSubmit}>Submit</Button>
              ) : (
                <Button onClick={handleNext}>Next</Button>
              )}
            </CardFooter>

            <div className="bg-gray-100 p-4 flex justify-center gap-4">
              <Button variant={"outline"} onClick={() => setOpen(false)}>
                Close
              </Button>
            </div>
          </Card>
        </div>

        {/* <div className="bg-gray-100 p-4 flex justify-end gap-4">
          <Button onClick={() => setOpen(false)}>Close</Button>
        </div> */}
      </DialogContent>
    </Dialog>
  );
}
