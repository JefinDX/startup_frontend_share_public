import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import MultipleChoiceQuestion from "@/components/survey/multiple-choice-question";
import OpinionScaleQuestion from "@/components/survey/opinion-scale-question";
import LikertScaleQuestion from "@/components/survey/likert-scale-question";
import RankOrderQuestion from "@/components/survey/rank-order-question";
import DichotomousQuestion from "@/components/survey/dichotomous-question";
import RatingQuestion from "@/components/survey/rating-question";
import SliderQuestion from "@/components/survey/slider-question";
import DemographicQuestion from "@/components/survey/demographic-question";
import OpenEndedQuestion from "@/components/survey/open-ended-question";
import DropdownQuestion from "@/components/survey/dropdown-question";
import MatrixQuestion from "@/components/survey/matrix-question";
import PictureChoiceQuestion from "@/components/survey/picture-choice-question";
import FileUploadQuestion from "@/components/survey/file-upload-question";
import DateTimeQuestion from "@/components/survey/date-time-question";
import NPSQuestion from "@/components/survey/nps-question";
import CheckboxGridQuestion from "@/components/survey/checkbox-grid-question";
import StarRatingQuestion from "@/components/survey/star-rating-question";

export default function SurveyComponentsShowcase() {
  return (
    <div className="container mx-auto py-10">
      <h1 className="mb-8 text-3xl font-bold">Survey Question Components</h1>

      <Tabs defaultValue="multiple-choice">
        <TabsList className="mb-6 flex flex-wrap">
          <TabsTrigger value="multiple-choice">Multiple Choice</TabsTrigger>
          <TabsTrigger value="opinion-scale">Opinion Scale</TabsTrigger>
          <TabsTrigger value="likert-scale">Likert Scale</TabsTrigger>
          <TabsTrigger value="rank-order">Rank Order</TabsTrigger>
          <TabsTrigger value="dichotomous">Dichotomous</TabsTrigger>
          <TabsTrigger value="rating">Rating</TabsTrigger>
          <TabsTrigger value="slider">Slider</TabsTrigger>
          <TabsTrigger value="demographic">Demographic</TabsTrigger>
          <TabsTrigger value="open-ended">Open-Ended</TabsTrigger>
          <TabsTrigger value="dropdown">Dropdown</TabsTrigger>
          <TabsTrigger value="matrix">Matrix</TabsTrigger>
          <TabsTrigger value="picture-choice">Picture Choice</TabsTrigger>
          <TabsTrigger value="file-upload">File Upload</TabsTrigger>
          <TabsTrigger value="date-time">Date/Time</TabsTrigger>
          <TabsTrigger value="nps">NPS</TabsTrigger>
          <TabsTrigger value="checkbox-grid">Checkbox Grid</TabsTrigger>
          <TabsTrigger value="star-rating">Star Rating</TabsTrigger>
        </TabsList>

        <div className="rounded-lg border p-6">
          <TabsContent value="multiple-choice">
            <MultipleChoiceQuestion
              question="What is your favorite programming language?"
              options={["JavaScript", "Python", "Java", "C#", "Ruby"]}
              required={true}
            />
          </TabsContent>

          <TabsContent value="opinion-scale">
            <OpinionScaleQuestion
              question="How satisfied are you with our service?"
              minLabel="Not at all satisfied"
              maxLabel="Extremely satisfied"
              scale={10}
            />
          </TabsContent>

          <TabsContent value="likert-scale">
            <LikertScaleQuestion
              question="The product is easy to use."
              options={[
                "Strongly Disagree",
                "Disagree",
                "Neutral",
                "Agree",
                "Strongly Agree",
              ]}
            />
          </TabsContent>

          <TabsContent value="rank-order">
            <RankOrderQuestion
              question="Rank the following features in order of importance to you:"
              options={[
                "Ease of use",
                "Performance",
                "Design",
                "Customer support",
                "Price",
              ]}
            />
          </TabsContent>

          <TabsContent value="dichotomous">
            <DichotomousQuestion
              question="Have you used our product before?"
              yesLabel="Yes"
              noLabel="No"
            />
          </TabsContent>

          <TabsContent value="rating">
            <RatingQuestion
              question="How would you rate our customer service?"
              maxRating={5}
            />
          </TabsContent>

          <TabsContent value="slider">
            <SliderQuestion
              question="How much would you be willing to pay for this product?"
              min={0}
              max={100}
              step={5}
              prefix="$"
            />
          </TabsContent>

          <TabsContent value="demographic">
            <DemographicQuestion />
          </TabsContent>

          <TabsContent value="open-ended">
            <OpenEndedQuestion
              question="What improvements would you suggest for our product?"
              placeholder="Type your answer here..."
              maxLength={500}
            />
          </TabsContent>

          <TabsContent value="dropdown">
            <DropdownQuestion
              question="Which country do you currently reside in?"
              options={[
                "United States",
                "Canada",
                "United Kingdom",
                "Australia",
                "Germany",
                "France",
                "Other",
              ]}
            />
          </TabsContent>

          <TabsContent value="matrix">
            <MatrixQuestion
              question="Please rate the following aspects of our service:"
              rows={[
                "Customer Support",
                "Product Quality",
                "Value for Money",
                "Ease of Use",
              ]}
              columns={["Poor", "Fair", "Good", "Excellent"]}
            />
          </TabsContent>

          <TabsContent value="picture-choice">
            <PictureChoiceQuestion
              question="Which design do you prefer?"
              options={[
                {
                  image: "/placeholder.svg?height=150&width=150",
                  label: "Design A",
                },
                {
                  image: "/placeholder.svg?height=150&width=150",
                  label: "Design B",
                },
                {
                  image: "/placeholder.svg?height=150&width=150",
                  label: "Design C",
                },
              ]}
            />
          </TabsContent>

          <TabsContent value="file-upload">
            <FileUploadQuestion
              question="Please upload your resume"
              acceptedFileTypes=".pdf,.doc,.docx"
              maxFileSize={5}
            />
          </TabsContent>

          <TabsContent value="date-time">
            <DateTimeQuestion
              question="When would you prefer to schedule your appointment?"
              includeTime={true}
            />
          </TabsContent>

          <TabsContent value="nps">
            <NPSQuestion question="How likely are you to recommend our product to a friend or colleague?" />
          </TabsContent>

          <TabsContent value="checkbox-grid">
            <CheckboxGridQuestion
              question="Which of the following products have you used? (Select all that apply)"
              rows={["Product A", "Product B", "Product C", "Product D"]}
              columns={["Currently Use", "Used in the Past", "Never Used"]}
            />
          </TabsContent>

          <TabsContent value="star-rating">
            <StarRatingQuestion
              question="How would you rate your overall experience?"
              maxStars={5}
            />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
