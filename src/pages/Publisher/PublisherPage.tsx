import QuestionForm from "@/features/Publisher/SubmitAdQuestions";
import DetailsForm from "@/features/Publisher/SubmitAd";
import { useState } from "react";

export default function PublisherPage() {
  const [isAdSubmitted, setIsAdSubmitted] = useState(false);
  const [adId, setAdId] = useState("");

  return (
    <>
      {!isAdSubmitted ? (
        <DetailsForm
          setAdId={setAdId}
          updateSubmitted={() => setIsAdSubmitted(true)}
        />
      ) : (
        <>
          <QuestionForm
            setAdId={setAdId}
            adId={adId}
            updateSubmitted={() => setIsAdSubmitted(false)}
          />
        </>
      )}
    </>
  );
}
