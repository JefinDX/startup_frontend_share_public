import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { Img } from "react-image";

// import { createRequire } from "module";
// const require = createRequire(import.meta.url);
// let youtubeThumbnail = require("youtube-thumbnail");
// @ts-ignore
import youtubeThumbnail from "youtube-thumbnail";

interface MyComponentProps {
  setAdId: React.Dispatch<React.SetStateAction<string>>;
  updateSubmitted: () => void;
}

export default function DetailsForm({
  updateSubmitted,
  setAdId,
}: MyComponentProps) {
  const [adDetailsFormData, setAdDetailsFormData] = useState({
    title: "",
    description: "",
    coins: 100,
    type: "video",
    src: "",
    alt: "",
    duration: 0,
  });

  const [ytVideoThumnailUrl, setYtVideoThumnailUrl] = useState(null);

  function handleFormDataChange(e: any) {
    // person.firstName = e.target.value;
    setAdDetailsFormData({
      ...adDetailsFormData,
      [e.target.id]: e.target.value,
    });
  }

  const handleAdSubmit = async () => {
    const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/ads`, {
      method: "POST",
      credentials: "include",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "ngrok-skip-browser-warning": "true",
      },
      body: JSON.stringify({
        ...adDetailsFormData,
        thumbnailUrl: getYtVideoThumbnail(),
      }),
    });

    const content = await response.json();
    console.log(content);
    setAdId(content.adId);
    alert("ad submitted successfully!");
    updateSubmitted();
  };

  const getYtVideoThumbnail = () => {
    if (adDetailsFormData.src) {
      var thumbnail = youtubeThumbnail(adDetailsFormData.src);
      console.log(thumbnail);
      setYtVideoThumnailUrl(thumbnail.medium.url);
      return thumbnail.medium.url;
    }
  };

  return (
    // <Card className="w-full max-w-lg">
    <Card className="m-10">
      <CardHeader>
        <CardTitle>Submit Details</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="title">Title</Label>
          <Input
            id="title"
            placeholder="Enter title"
            value={adDetailsFormData.title}
            onChange={handleFormDataChange}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            placeholder="Enter description"
            value={adDetailsFormData.description}
            onChange={handleFormDataChange}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="url">URL</Label>
          <Input
            id="src"
            type="url"
            placeholder="https://example.com"
            value={adDetailsFormData.src}
            onChange={handleFormDataChange}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="duration">Duration (in seconds)</Label>
          <Input
            id="duration"
            type="number"
            placeholder="Enter the duration in seconds"
            value={adDetailsFormData.duration}
            onChange={handleFormDataChange}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="url">IMAGE THUMBNAIL</Label>
          <Button
            type="button"
            className="w-full"
            onClick={getYtVideoThumbnail}
          >
            get thumbnail
          </Button>
          {ytVideoThumnailUrl && <Img src={ytVideoThumnailUrl} />}
        </div>

        <div className="space-y-2">
          <Label htmlFor="number">Number</Label>
          <Input
            id="coins"
            type="number"
            placeholder="Enter a number"
            value={adDetailsFormData.coins}
            onChange={handleFormDataChange}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="type">Select an option</Label>
          <Select
            defaultValue="video"
            value={adDetailsFormData.type}
            onValueChange={handleFormDataChange}
          >
            <SelectTrigger id="type">
              <SelectValue placeholder="Select an option" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Image">Image</SelectItem>
              <SelectItem value="video">Video</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
      <CardFooter>
        <Button type="submit" className="w-full" onClick={handleAdSubmit}>
          Submit
        </Button>
      </CardFooter>
    </Card>
  );
}

// V0 original code
// // import { Button } from "@/components/ui/button"
// import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Textarea } from "@/components/ui/textarea"

// export default function DetailsForm() {
//   return (
//     <Card className="w-full max-w-lg">
//       <CardHeader>
//         <CardTitle>Submit Details</CardTitle>
//       </CardHeader>
//       <CardContent className="space-y-4">
//         <div className="space-y-2">
//           <Label htmlFor="title">Title</Label>
//           <Input id="title" placeholder="Enter title" />
//         </div>
//         <div className="space-y-2">
//           <Label htmlFor="description">Description</Label>
//           <Textarea id="description" placeholder="Enter description" />
//         </div>
//         <div className="space-y-2">
//           <Label htmlFor="url">URL</Label>
//           <Input id="url" type="url" placeholder="https://example.com" />
//         </div>
//         <div className="space-y-2">
//           <Label htmlFor="number">Number</Label>
//           <Input id="number" type="number" placeholder="Enter a number" />
//         </div>
//         <div className="space-y-2">
//           <Label htmlFor="dropdown">Select an option</Label>
//           <Select>
//             <SelectTrigger id="dropdown">
//               <SelectValue placeholder="Select an option" />
//             </SelectTrigger>
//             <SelectContent>
//               <SelectItem value="option1">Option 1</SelectItem>
//               <SelectItem value="option2">Option 2</SelectItem>
//               <SelectItem value="option3">Option 3</SelectItem>
//             </SelectContent>
//           </Select>
//         </div>
//       </CardContent>
//       <CardFooter>
//         <Button type="submit" className="w-full">
//           Submit
//         </Button>
//       </CardFooter>
//     </Card>
//   )
// }
