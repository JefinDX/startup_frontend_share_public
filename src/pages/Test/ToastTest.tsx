import type React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ToastContainer } from "@/components/ui_custom/toast-container";
import { useToast2 } from "@/hooks/ui/use-toast2";

export default function ToastTest() {
  const [answer, setAnswer] = useState("");
  const { toast } = useToast2();

  const correctAnswer = "42";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (answer === correctAnswer) {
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

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4">
      <ToastContainer />

      <div className="w-full max-w-md space-y-6 rounded-lg border bg-card p-6 shadow-sm">
        <div className="space-y-2 text-center">
          <h1 className="text-2xl font-bold">Answer the Question</h1>
          <p className="text-muted-foreground">
            What is the answer to life, the universe, and everything?
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <input
              type="text"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              placeholder="Enter your answer"
            />
          </div>

          <Button type="submit" className="w-full">
            Submit Answer
          </Button>
        </form>

        <div className="text-center text-sm text-muted-foreground">
          <p>Hint: The answer is 42</p>
        </div>
      </div>
    </main>
  );
}
