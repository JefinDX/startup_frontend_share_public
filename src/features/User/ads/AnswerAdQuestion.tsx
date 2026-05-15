import { useState } from "react";
import { Button } from "@/components/ui/button";
// import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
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
import { useToast2 } from "@/hooks/ui/use-toast2";
// import { Toaster } from "@/components/ui/toaster";
// import { ToastAction } from "@/components/ui/toast";
// import { cn } from "@/lib/utils";
import { ToastContainer } from "@/components/ui_custom/toast-container";
import { useUserContext } from "@/context/UserContext";

interface AdQuestion {
  _id: number;
  ad_id: string;
  questionText: string;
  options: string[];
}

type AdQuestions = {
  questions: AdQuestion[];
  closeTheModal: () => void;
};

let isAnswerSubmitted = false;

export default function AdQuestion({ questions, closeTheModal }: AdQuestions) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});

  const { toast } = useToast2();

  const { updateRewardPoints } = useUserContext();

  const question: AdQuestion = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const handleAnswer = (value: string) => {
    setAnswers((prev) => ({ ...prev, [question._id]: value }));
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

  const handleSubmit = async () => {
    if (answers[question._id] == null) {
      toast({
        title: "Please select an option as answer",
        // description: "That's not the right answer. Try again!",
        variant: "default",
      });
      return;
    }

    if (!isAnswerSubmitted) {
      isAnswerSubmitted = true;
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/ads/questions/response`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            "ngrok-skip-browser-warning": "true",
          },
          body: JSON.stringify({
            adId: question.ad_id,
            questionId: question._id,
            submittedAnswer: answers[question._id],
          }),
        }
      );
      const content = await response.json();
      console.log(content);
      showToast(content.isAnswerCorrect);
      updateRewardPoints(content.pointToAdd);

      setTimeout(() => {
        isAnswerSubmitted = false;
        closeTheModal();
      }, 3000);

      // if (content.isAnswerCorrect) {
      //   alert("answer crct!");
      //   showToast();
      //   // closeTheModal();
      // } else {
      //   alert("answer false!");
      //   showToast();
      //   // closeTheModal();
      // }
    }
  };

  const showToast = (responseResult: boolean) => {
    if (responseResult) {
      toast({
        title: "Correct!",
        description: "That's the right answer. Well done!",
        variant: "success",
      });
    } else {
      toast({
        title: "Incorrect",
        description: "That's not the right answer. Try again!",
        variant: "error",
      });
    }
  };

  // const showToast = () => {
  //   toast({
  //     title: "Scheduled: Catch up ",
  //     description: "Friday, February 10, 2023 at 5:57 PM",
  //     className: cn(
  //       "top-0 right-0 flex fixed md:max-w-[420px] md:top-4 md:right-4"
  //     ),
  //     // action: <ToastAction altText="Goto schedule to undo">Undo</ToastAction>,
  //   });
  // };

  //   const [open, setOpen] = useState(false);

  return (
    //   <DialogContent className="max-w-full max-h-full w-screen h-screen p-0 [&>button]:hidden">
    <div className="container mx-auto p-4 max-w-2xl">
      <ToastContainer />
      <Progress value={progress} className="w-full mb-8" />
      <Card>
        <CardHeader>
          <CardTitle>
            Question {currentQuestion + 1} of {questions.length}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <h2 className="text-2xl font-bold mb-8">{question.questionText}</h2>
          <RadioGroup
            onValueChange={handleAnswer}
            value={answers[question._id]}
          >
            {question.options.map((option, index) => (
              <div className="flex items-center space-x-4 m-3" key={index}>
                <RadioGroupItem value={option} id={`option-${index}`} />
                <Label htmlFor={`option-${index}`}>{option}</Label>
              </div>
            ))}
          </RadioGroup>
        </CardContent>
        <CardFooter className="flex justify-between">
          {/* <Button onClick={handlePrevious} disabled={currentQuestion === 0}>
            Previous
          </Button> */}
          {currentQuestion === questions.length - 1 ? (
            <Button onClick={handleSubmit}>Submit</Button>
          ) : (
            <Button onClick={handleNext}>Next</Button>
          )}
        </CardFooter>

        {/* <div className="bg-gray-100 p-4 flex justify-center gap-4">
              <Button variant={"outline"} onClick={() => setOpen(false)}>
                Close
              </Button>
            </div> */}
      </Card>
      {/* toaster was the old way of doing */}
      {/* <Toaster /> */}
    </div>

    // {/* <div className="bg-gray-100 p-4 flex justify-end gap-4">
    //   <Button onClick={() => setOpen(false)}>Close</Button>
    // </div> */}
    //   </DialogContent>
  );
}
