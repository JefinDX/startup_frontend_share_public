"use client";

// import { useState } from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Checkbox } from "@/components/ui/checkbox";
// import { homePageAdsData } from "@/data/homePageAdsData";
import { homePageSurveyData } from "@/data/ads-survey/homePageSurveyData";
import SurveyFullViewPage from "./SurveyFullView";
import { Badge } from "@/components/ui/badge";

// const options = [
//   { value: "strongly-disagree", label: "Strongly Disagree" },
//   { value: "disagree", label: "Disagree" },
//   //   { value: "neutral", label: "Neutral" },
//   //   { value: "agree", label: "Agree" },
//   //   { value: "strongly-agree", label: "Strongly Agree" },
// ];

export default function HomePageSurveyCards02() {
  // const [selectedValue, setSelectedValue] = useState("");
  // const [selectedValue] = useState("");

  // const handleSubmit = (event: React.FormEvent) => {
  //   event.preventDefault();
  //   console.log("Submitted value:", selectedValue);
  //   // Here you would typically send the data to your backend
  // };

  return (
    <>
      <div className="container px-4 py-4">
        <div className="grid lg:grid-cols-2 sm:grid-cols-1 w-full">
          {homePageSurveyData.map((survey) => (
            // <form onSubmit={handleSubmit}>
            <Card className="w-full relative">
              {/* <div className="w-full justify-end p-2 absolute top-0"> */}
              <Badge variant="secondary" className="absolute right-4 top-4">
                {survey.coins} rewards
              </Badge>
              {/* </div> */}
              <CardHeader>
                <CardTitle className="text-center">{survey.title}</CardTitle>
              </CardHeader>
              <CardContent>
                {/* <p className="text-center mb-4">
                    How satisfied are you with our product? {survey.alt}
                  </p> */}
                {/* <div className="space-y-6">
                    {options.map((option) => (
                      // <div key={option.value} className="flex items-center space-x-2">
                      //   <Checkbox />
                      //   <Label htmlFor={option.value} className="text-sm">
                      //     {option.label}
                      //   </Label>
                      // </div>
                      <div
                        key={option.value}
                        className="flex items-center space-x-4"
                      >
                        <Checkbox id={option.value} />
                        <label
                          htmlFor={option.value}
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          Accept terms and conditions
                        </label>
                      </div>
                    ))}{" "}
                  </div> */}
              </CardContent>
              <CardFooter className="flex justify-center">
                {/* <Button type="submit">TAKE SURVEY</Button> */}
                <SurveyFullViewPage />
              </CardFooter>
            </Card>
            // </form>

            // <Card key={index} className="p-4 flex justify-center items-center">
            //   <CardContent className="h-full w-full p-0 relative">
            //     <Img
            //       src={image.src}
            //       alt={image.alt}
            //       className="max-h-full w-1/2"
            //     />
            //     <CardFooter className="w-full justify-end p-2 absolute bottom-0 right-0">
            //       <AdFullViewPage AdId="abc" />
            //     </CardFooter>
            //   </CardContent>
            // </Card>
          ))}
        </div>
      </div>
    </>
  );
}
