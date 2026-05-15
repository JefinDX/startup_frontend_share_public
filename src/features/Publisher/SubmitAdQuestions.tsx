import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
// import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";
import { Trash2, Plus } from "lucide-react";

interface ComponentProps {
  adId: string;
  setAdId: React.Dispatch<React.SetStateAction<string>>;
  updateSubmitted: () => void;
}

interface Option {
  id: string;
  text: string;
}

interface Question {
  id: string;
  text: string;
  type: "single";
  options: Option[];
  answer: string;
}

export default function QuestionForm({
  adId,
  setAdId,
  updateSubmitted,
}: ComponentProps) {
  const [questions, setQuestions] = useState<Question[]>([
    {
      id: "1",
      text: "",
      type: "single",
      options: [{ id: "1", text: "" }],
      answer: "",
    },
  ]);

  const addQuestion = () => {
    const newQuestion: Question = {
      id: String(questions.length + 1),
      text: "",
      type: "single",
      options: [{ id: "1", text: "" }],
      answer: "",
    };
    setQuestions([...questions, newQuestion]);
  };

  const addOption = (questionId: string) => {
    setQuestions(
      questions.map((q) => {
        if (q.id === questionId) {
          return {
            ...q,
            options: [
              ...q.options,
              { id: String(q.options.length + 1), text: "" },
            ],
          };
        }
        return q;
      })
    );
  };

  const removeOption = (questionId: string, optionId: string) => {
    setQuestions(
      questions.map((q) => {
        if (q.id === questionId) {
          return {
            ...q,
            options: q.options.filter((o) => o.id !== optionId),
          };
        }
        return q;
      })
    );
  };

  const updateQuestionText = (questionId: string, text: string) => {
    setQuestions(
      questions.map((q) => {
        if (q.id === questionId) {
          return { ...q, text };
        }
        return q;
      })
    );
  };

  const updateOptionText = (
    questionId: string,
    optionId: string,
    text: string
  ) => {
    setQuestions(
      questions.map((q) => {
        if (q.id === questionId) {
          return {
            ...q,
            options: q.options.map((o) => {
              if (o.id === optionId) {
                return { ...o, text };
              }
              return o;
            }),
          };
        }
        return q;
      })
    );
  };

  const updateQuestionAnswer = (questionId: string, answer: string) => {
    setQuestions(
      questions.map((q) => {
        if (q.id === questionId) {
          return {
            ...q,
            answer: answer,
          };
        }
        return q;
      })
    );
  };

  // const updateQuestionType = (
  //   questionId: string,
  //   type: "single" | "multiple"
  // ) => {
  //   setQuestions(
  //     questions.map((q) => {
  //       if (q.id === questionId) {
  //         return { ...q, type };
  //       }
  //       return q;
  //     })
  //   );
  // };

  const handleSave = async (adId: string) => {
    console.log("Saving questions:", questions);

    let dataToPostToApi = questions.map((eachQuestionDetails) => {
      return {
        adId: adId,
        questionText: eachQuestionDetails.text,
        questionType: eachQuestionDetails.type,
        options: eachQuestionDetails.options.map((eachOption) => {
          return eachOption.text;
        }),
        answer: eachQuestionDetails.answer,
      };
    });

    const response = await fetch(
      `${import.meta.env.VITE_BACKEND_URL}/ads/questions`,
      {
        method: "POST",
        credentials: "include",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          "ngrok-skip-browser-warning": "true",
        },
        body: JSON.stringify(dataToPostToApi),
      }
    );

    const content = await response.json();
    console.log(content);
    updateSubmitted();
    alert("saved");
    setAdId("");
    updateSubmitted();
  };

  return (
    <div className="container mx-auto max-w-3xl p-4 space-y-6">
      <h1 className="text-2xl font-bold mb-6">Create Questions</h1>

      {questions.map((question, questionIndex) => (
        <Card key={question.id} className="p-6">
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor={`question-${question.id}`}>
                Question {questionIndex + 1}
              </Label>
              <Input
                id={`question-${question.id}`}
                value={question.text}
                onChange={(e) =>
                  updateQuestionText(question.id, e.target.value)
                }
                placeholder="Enter your question"
              />
            </div>

            {/* <div className="space-y-2">
              <Label>Answer Type</Label>
              <RadioGroup
                value={question.type}
                onValueChange={(value: "single" | "multiple") =>
                  updateQuestionType(question.id, value)
                }
                className="flex space-x-4"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="single" id={`single-${question.id}`} />
                  <Label htmlFor={`single-${question.id}`}>Single Answer</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem
                    value="multiple"
                    id={`multiple-${question.id}`}
                  />
                  <Label htmlFor={`multiple-${question.id}`}>
                    Multiple Answers
                  </Label>
                </div>
              </RadioGroup>
            </div> */}

            <div className="space-y-4">
              <Label>Options</Label>
              <RadioGroup
                value={question.answer}
                onValueChange={(value) =>
                  // updateQuestionType(question.id, value)
                  // updateOptionText(question.id, option.id, value)
                  updateQuestionAnswer(question.id, value)
                }
                className="space-y-2"
              >
                {question.options.map((option) => (
                  <div key={option.id} className="flex items-center space-x-2">
                    <RadioGroupItem value={option.text} />
                    <Input
                      value={option.text}
                      onChange={(e) =>
                        updateOptionText(question.id, option.id, e.target.value)
                      }
                      placeholder={`Option ${option.id}`}
                      className="flex-1"
                    />
                    {question.options.length > 1 && (
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeOption(question.id, option.id)}
                        className="text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ))}
              </RadioGroup>
              <Button
                variant="outline"
                size="sm"
                onClick={() => addOption(question.id)}
                className="mt-2"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Option
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}

      <div className="flex space-x-4">
        <Button onClick={addQuestion} variant="outline">
          <Plus className="h-4 w-4 mr-2" />
          Add Question
        </Button>
        <Button onClick={() => handleSave(adId)}>Save All Questions</Button>
      </div>
    </div>
  );
}

// V0 original code
// import { useState } from "react"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Card, CardContent } from "@/components/ui/card"
// import { Trash2, Plus } from "lucide-react"

// interface Option {
//   id: string
//   text: string
// }

// interface Question {
//   id: string
//   text: string
//   type: "single" | "multiple"
//   options: Option[]
// }

// export default function QuestionForm() {
//   const [questions, setQuestions] = useState<Question[]>([
//     {
//       id: "1",
//       text: "",
//       type: "single",
//       options: [{ id: "1", text: "" }],
//     },
//   ])

//   const addQuestion = () => {
//     const newQuestion: Question = {
//       id: String(questions.length + 1),
//       text: "",
//       type: "single",
//       options: [{ id: "1", text: "" }],
//     }
//     setQuestions([...questions, newQuestion])
//   }

//   const addOption = (questionId: string) => {
//     setQuestions(
//       questions.map((q) => {
//         if (q.id === questionId) {
//           return {
//             ...q,
//             options: [...q.options, { id: String(q.options.length + 1), text: "" }],
//           }
//         }
//         return q
//       }),
//     )
//   }

//   const removeOption = (questionId: string, optionId: string) => {
//     setQuestions(
//       questions.map((q) => {
//         if (q.id === questionId) {
//           return {
//             ...q,
//             options: q.options.filter((o) => o.id !== optionId),
//           }
//         }
//         return q
//       }),
//     )
//   }

//   const updateQuestionText = (questionId: string, text: string) => {
//     setQuestions(
//       questions.map((q) => {
//         if (q.id === questionId) {
//           return { ...q, text }
//         }
//         return q
//       }),
//     )
//   }

//   const updateOptionText = (questionId: string, optionId: string, text: string) => {
//     setQuestions(
//       questions.map((q) => {
//         if (q.id === questionId) {
//           return {
//             ...q,
//             options: q.options.map((o) => {
//               if (o.id === optionId) {
//                 return { ...o, text }
//               }
//               return o
//             }),
//           }
//         }
//         return q
//       }),
//     )
//   }

//   const updateQuestionType = (questionId: string, type: "single" | "multiple") => {
//     setQuestions(
//       questions.map((q) => {
//         if (q.id === questionId) {
//           return { ...q, type }
//         }
//         return q
//       }),
//     )
//   }

//   const handleSave = () => {
//     console.log("Saving questions:", questions)
//     // Here you would typically send the data to your backend
//   }

//   return (
//     <div className="container mx-auto max-w-3xl p-4 space-y-6">
//       <h1 className="text-2xl font-bold mb-6">Create Questions</h1>

//       {questions.map((question, questionIndex) => (
//         <Card key={question.id} className="p-6">
//           <CardContent className="space-y-4">
//             <div className="space-y-2">
//               <Label htmlFor={`question-${question.id}`}>Question {questionIndex + 1}</Label>
//               <Input
//                 id={`question-${question.id}`}
//                 value={question.text}
//                 onChange={(e) => updateQuestionText(question.id, e.target.value)}
//                 placeholder="Enter your question"
//               />
//             </div>

//             <div className="space-y-2">
//               <Label>Answer Type</Label>
//               <RadioGroup
//                 value={question.type}
//                 onValueChange={(value: "single" | "multiple") => updateQuestionType(question.id, value)}
//                 className="flex space-x-4"
//               >
//                 <div className="flex items-center space-x-2">
//                   <RadioGroupItem value="single" id={`single-${question.id}`} />
//                   <Label htmlFor={`single-${question.id}`}>Single Answer</Label>
//                 </div>
//                 <div className="flex items-center space-x-2">
//                   <RadioGroupItem value="multiple" id={`multiple-${question.id}`} />
//                   <Label htmlFor={`multiple-${question.id}`}>Multiple Answers</Label>
//                 </div>
//               </RadioGroup>
//             </div>

//             <div className="space-y-4">
//               <Label>Options</Label>
//               {question.options.map((option) => (
//                 <div key={option.id} className="flex items-center space-x-2">
//                   {question.type === "single" ? <RadioGroupItem value={option.id} disabled /> : <Checkbox disabled />}
//                   <Input
//                     value={option.text}
//                     onChange={(e) => updateOptionText(question.id, option.id, e.target.value)}
//                     placeholder={`Option ${option.id}`}
//                     className="flex-1"
//                   />
//                   {question.options.length > 1 && (
//                     <Button
//                       variant="ghost"
//                       size="icon"
//                       onClick={() => removeOption(question.id, option.id)}
//                       className="text-destructive"
//                     >
//                       <Trash2 className="h-4 w-4" />
//                     </Button>
//                   )}
//                 </div>
//               ))}
//               <Button variant="outline" size="sm" onClick={() => addOption(question.id)} className="mt-2">
//                 <Plus className="h-4 w-4 mr-2" />
//                 Add Option
//               </Button>
//             </div>
//           </CardContent>
//         </Card>
//       ))}

//       <div className="flex space-x-4">
//         <Button onClick={addQuestion} variant="outline">
//           <Plus className="h-4 w-4 mr-2" />
//           Add Question
//         </Button>
//         <Button onClick={handleSave}>Save All Questions</Button>
//       </div>
//     </div>
//   )
// }
