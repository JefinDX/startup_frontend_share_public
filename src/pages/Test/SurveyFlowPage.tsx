"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

// Import question components
import MultipleChoiceQuestion from "@/components/survey02/multiple-choice-question";
import LikertScaleQuestion from "@/components/survey02/likert-scale-question";
import SliderQuestion from "@/components/survey02/slider-question";
import PictureChoiceQuestion from "@/components/survey02/picture-choice-question";
import StarRatingQuestion from "@/components/survey02/star-rating-question";
import OpenEndedQuestion from "@/components/survey02/open-ended-question";
import DateTimeQuestion from "@/components/survey02/date-time-question";
import NPSQuestion from "@/components/survey02/nps-question";
import DropdownQuestion from "@/components/survey02/dropdown-question";

export default function SurveyFlowPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [responses, setResponses] = useState<Record<string, any>>({});
  const [submitted, setSubmitted] = useState(false);

  const totalSteps = 9;

  const updateResponse = (questionId: string, value: any) => {
    setResponses((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
      window.scrollTo(0, 0);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      window.scrollTo(0, 0);
    }
  };

  const handleSubmit = () => {
    // In a real application, you would send the responses to your backend here
    console.log("Survey responses:", responses);
    setSubmitted(true);
  };

  const isQuestionAnswered = (questionId: string) => {
    const response = responses[questionId];
    if (response === undefined || response === null) return false;
    if (typeof response === "string" && response.trim() === "") return false;
    if (Array.isArray(response) && response.length === 0) return false;
    return true;
  };

  const currentQuestionId = `question_${currentStep + 1}`;
  const canProceed =
    currentStep === totalSteps || isQuestionAnswered(currentQuestionId);

  const renderQuestion = () => {
    switch (currentStep) {
      case 0:
        return (
          <MultipleChoiceQuestion
            question="How did you hear about our product?"
            options={[
              "Social Media",
              "Friend or Colleague",
              "Search Engine",
              "Blog or Publication",
              "Advertisement",
            ]}
            onChange={(value) => updateResponse("question_1", value)}
            value={responses.question_1 || ""}
          />
        );
      case 1:
        return (
          <LikertScaleQuestion
            question="Our product is easy to use."
            onChange={(value) => updateResponse("question_2", value)}
            value={responses.question_2 || ""}
          />
        );
      case 2:
        return (
          <SliderQuestion
            question="How much would you be willing to pay for our product monthly?"
            min={0}
            max={100}
            step={5}
            prefix="$"
            onChange={(value) => updateResponse("question_3", value)}
            defaultValue={responses.question_3 || 0}
          />
        );
      case 3:
        return (
          <PictureChoiceQuestion
            question="Which design style do you prefer?"
            options={[
              {
                image: "/placeholder.svg?height=150&width=150",
                label: "Minimalist",
              },
              {
                image: "/placeholder.svg?height=150&width=150",
                label: "Colorful",
              },
              {
                image: "/placeholder.svg?height=150&width=150",
                label: "Classic",
              },
            ]}
            onChange={(value) => updateResponse("question_4", value)}
          />
        );
      case 4:
        return (
          <StarRatingQuestion
            question="How would you rate your overall experience with our product?"
            maxStars={5}
            onChange={(value) => updateResponse("question_5", value)}
          />
        );
      case 5:
        return (
          <OpenEndedQuestion
            question="What features would you like to see added to our product?"
            placeholder="Share your ideas here..."
            maxLength={500}
            onChange={(value) => updateResponse("question_6", value)}
            value={responses.question_6 || ""}
          />
        );
      case 6:
        return (
          <DateTimeQuestion
            question="When did you first start using our product?"
            includeTime={false}
            onChange={(value) => updateResponse("question_7", value)}
          />
        );
      case 7:
        return (
          <NPSQuestion
            question="How likely are you to recommend our product to a friend or colleague?"
            onChange={(value) => updateResponse("question_8", value)}
          />
        );
      case 8:
        return (
          <DropdownQuestion
            question="Which of our product categories do you use most frequently?"
            options={[
              "Productivity Tools",
              "Communication Features",
              "Analytics Dashboard",
              "Collaboration Tools",
              "Integration Options",
            ]}
            onChange={(value) => updateResponse("question_9", value)}
            value={responses.question_9 || ""}
          />
        );
      case 9:
        return (
          <div className="space-y-6 py-4">
            <h3 className="text-xl font-medium">Survey Summary</h3>
            <p className="text-muted-foreground">
              Thank you for taking the time to complete our survey. Your
              feedback is valuable to us and will help us improve our products
              and services.
            </p>
            <div className="rounded-lg border p-4">
              <h4 className="mb-4 font-medium">Your Responses:</h4>
              <div className="space-y-3">
                {Object.entries(responses).map(([key, value]) => (
                  <div
                    key={key}
                    className="grid grid-cols-2 gap-2 border-b pb-2"
                  >
                    <div className="font-medium">{getQuestionText(key)}</div>
                    <div>{formatResponse(value)}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const getQuestionText = (questionId: string) => {
    const questions: Record<string, string> = {
      question_1: "How did you hear about our product?",
      question_2: "Our product is easy to use.",
      question_3: "How much would you be willing to pay monthly?",
      question_4: "Which design style do you prefer?",
      question_5: "How would you rate your overall experience?",
      question_6: "What features would you like to see added?",
      question_7: "When did you first start using our product?",
      question_8: "How likely are you to recommend our product?",
      question_9: "Which product category do you use most?",
    };
    return questions[questionId] || questionId;
  };

  const formatResponse = (value: any) => {
    if (value instanceof Date) {
      return value.toLocaleDateString();
    }
    return String(value);
  };

  if (submitted) {
    return (
      <Card className="text-center">
        <CardContent className="pt-10">
          <div className="mb-4 flex justify-center">
            <CheckCircle2 className="h-16 w-16 text-green-500" />
          </div>
          <h2 className="text-2xl font-bold">Thank You!</h2>
          <p className="mt-2 text-muted-foreground">
            Your survey has been submitted successfully. We appreciate your
            feedback!
          </p>
        </CardContent>
        <CardFooter className="flex justify-center pb-10">
          <Button onClick={() => window.location.reload()}>
            Take Another Survey
          </Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">
              Question {currentStep + 1} of {totalSteps}
            </h2>
            <span className="text-sm text-muted-foreground">
              {Math.round((currentStep / totalSteps) * 100)}% Complete
            </span>
          </div>
          <Progress value={(currentStep / totalSteps) * 100} className="h-2" />
        </div>
      </CardHeader>
      <CardContent>{renderQuestion()}</CardContent>
      <CardFooter
        className={cn(
          "flex justify-between",
          currentStep === 0 && "justify-end"
        )}
      >
        {currentStep > 0 && (
          <Button variant="outline" onClick={handlePrevious}>
            <ArrowLeft className="mr-2 h-4 w-4" /> Previous
          </Button>
        )}
        {currentStep < totalSteps ? (
          <Button onClick={handleNext} disabled={!canProceed}>
            Next <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        ) : (
          <Button onClick={handleSubmit}>Submit Survey</Button>
        )}
      </CardFooter>
    </Card>
  );
}
