import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { ImageIcon, Video } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const formSchema = z.object({
  title: z
    .string()
    .min(5, { message: "Title must be at least 5 characters" })
    .max(100),
  description: z
    .string()
    .min(10, { message: "Description must be at least 10 characters" })
    .max(500),
  adType: z.enum(["image", "video"]),
  mediaUrl: z.string().url({ message: "Please enter a valid URL" }),
  payPerView: z.coerce
    .number()
    .min(0.01, { message: "Pay per view must be at least 0.01" }),
});

type FormValues = z.infer<typeof formSchema>;

export default function AdSubmissionPage() {
  const [activeTab, setActiveTab] = useState<string>("form");

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: "",
      adType: "image",
      mediaUrl: "",
      payPerView: 0.05,
    },
  });

  const watchedValues = form.watch();

  function onSubmit(data: FormValues) {
    console.log(data);
    // Here you would typically send the data to your backend
    alert("Advertisement submitted successfully!");
  }

  return (
    <div className="container px-10 py-5">
      <h1 className="text-3xl font-bold mb-6">Submit New Advertisement</h1>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="form">Ad Details</TabsTrigger>
          <TabsTrigger value="preview">Preview</TabsTrigger>
        </TabsList>

        <TabsContent value="form" className="mt-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Advertisement Title</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter a catchy title" {...field} />
                    </FormControl>
                    <FormDescription>
                      This will be the main headline for your advertisement.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Advertisement Description</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Describe your product or service"
                        className="min-h-[120px]"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Provide a compelling description that will engage viewers.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="adType"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel>Advertisement Type</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1 sm:flex-row sm:space-y-0 sm:space-x-4"
                      >
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="image" />
                          </FormControl>
                          <FormLabel className="font-normal flex items-center">
                            <ImageIcon className="mr-2 h-4 w-4" />
                            Image
                          </FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="video" />
                          </FormControl>
                          <FormLabel className="font-normal flex items-center">
                            <Video className="mr-2 h-4 w-4" />
                            Video
                          </FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                    <FormDescription>
                      Select the type of advertisement you want to create.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="mediaUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      {form.watch("adType") === "image"
                        ? "Image URL"
                        : "Video URL"}
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder={
                          form.watch("adType") === "image"
                            ? "https://example.com/your-image.jpg"
                            : "https://example.com/your-video.mp4"
                        }
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      {form.watch("adType") === "image"
                        ? "Provide a direct link to your advertisement image."
                        : "Provide a direct link to your advertisement video."}
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="payPerView"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Pay Per View Amount ($)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        step="0.01"
                        min="0.01"
                        placeholder="0.05"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Set the amount you're willing to pay per view of your
                      advertisement.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex justify-between pt-4">
                <Button type="button" onClick={() => setActiveTab("preview")}>
                  Preview Ad
                </Button>
                <Button type="submit">Submit Advertisement</Button>
              </div>
            </form>
          </Form>
        </TabsContent>

        <TabsContent value="preview" className="mt-6">
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Advertisement Preview</h2>
              <Button variant="outline" onClick={() => setActiveTab("form")}>
                Back to Edit
              </Button>
            </div>

            <AdPreview adData={watchedValues} />

            <div className="flex justify-end pt-4">
              <Button onClick={form.handleSubmit(onSubmit)}>
                Submit Advertisement
              </Button>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function AdPreview({ adData }: { adData: FormValues }) {
  const { title, description, adType, mediaUrl, payPerView } = adData;

  const hasAllRequiredFields =
    title.length >= 5 &&
    description.length >= 10 &&
    mediaUrl.startsWith("http");

  if (!hasAllRequiredFields) {
    return (
      <Card>
        <CardContent className="p-6 text-center">
          <p className="text-muted-foreground">
            Please fill in all required fields to see the preview.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden">
      <CardContent className="p-0">
        <div className="bg-muted p-4">
          <div className="max-w-3xl mx-auto">
            <div className="bg-background rounded-lg overflow-hidden shadow-lg">
              <div className="p-4">
                <h3 className="text-xl font-bold mb-2">{title}</h3>

                <div className="my-4">
                  {adType === "image" ? (
                    <div className="relative aspect-video bg-muted rounded-md overflow-hidden">
                      {mediaUrl && (
                        <img
                          src={mediaUrl || "/placeholder.svg"}
                          alt={title}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src =
                              "/placeholder.svg?height=400&width=600";
                          }}
                        />
                      )}
                    </div>
                  ) : (
                    <div className="relative aspect-video bg-muted rounded-md overflow-hidden">
                      {mediaUrl && (
                        <video
                          src={mediaUrl}
                          controls
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            const target = e.target as HTMLVideoElement;
                            target.poster =
                              "/placeholder.svg?height=400&width=600";
                            target.controls = false;
                          }}
                        >
                          Your browser does not support the video tag.
                        </video>
                      )}
                    </div>
                  )}
                </div>

                <p className="text-muted-foreground mb-4">{description}</p>

                <div className="text-sm text-muted-foreground">
                  <p>Pay per view: ${payPerView.toFixed(2)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

/**
 * BELOW IS THE ORIGINAL PAGE FULL CODE
 */
// import { useState } from "react";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { useForm } from "react-hook-form";
// import { z } from "zod";
// import { ImageIcon, Video } from "lucide-react";

// import { Button } from "@/components/ui/button";
// import { Card, CardContent } from "@/components/ui/card";
// import {
//   Form,
//   FormControl,
//   FormDescription,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from "@/components/ui/form";
// import { Input } from "@/components/ui/input";
// import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
// import { Textarea } from "@/components/ui/textarea";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// const formSchema = z.object({
//   title: z
//     .string()
//     .min(5, { message: "Title must be at least 5 characters" })
//     .max(100),
//   description: z
//     .string()
//     .min(10, { message: "Description must be at least 10 characters" })
//     .max(500),
//   adType: z.enum(["image", "video"]),
//   mediaUrl: z.string().url({ message: "Please enter a valid URL" }),
//   payPerView: z.coerce
//     .number()
//     .min(0.01, { message: "Pay per view must be at least 0.01" }),
// });

// type FormValues = z.infer<typeof formSchema>;

// export default function AdSubmissionPage() {
//   const [activeTab, setActiveTab] = useState<string>("form");

//   const form = useForm<FormValues>({
//     resolver: zodResolver(formSchema),
//     defaultValues: {
//       title: "",
//       description: "",
//       adType: "image",
//       mediaUrl: "",
//       payPerView: 0.05,
//     },
//   });

//   const watchedValues = form.watch();

//   function onSubmit(data: FormValues) {
//     console.log(data);
//     // Here you would typically send the data to your backend
//     alert("Advertisement submitted successfully!");
//   }

//   return (
//     <div className="container px-10 py-5">
//       <h1 className="text-3xl font-bold mb-6">Submit New Advertisement</h1>

//       <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
//         <TabsList className="grid w-full grid-cols-2">
//           <TabsTrigger value="form">Ad Details</TabsTrigger>
//           <TabsTrigger value="preview">Preview</TabsTrigger>
//         </TabsList>

//         <TabsContent value="form" className="mt-6">
//           <Form {...form}>
//             <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
//               <FormField
//                 control={form.control}
//                 name="title"
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormLabel>Advertisement Title</FormLabel>
//                     <FormControl>
//                       <Input placeholder="Enter a catchy title" {...field} />
//                     </FormControl>
//                     <FormDescription>
//                       This will be the main headline for your advertisement.
//                     </FormDescription>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />

//               <FormField
//                 control={form.control}
//                 name="description"
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormLabel>Advertisement Description</FormLabel>
//                     <FormControl>
//                       <Textarea
//                         placeholder="Describe your product or service"
//                         className="min-h-[120px]"
//                         {...field}
//                       />
//                     </FormControl>
//                     <FormDescription>
//                       Provide a compelling description that will engage viewers.
//                     </FormDescription>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />

//               <FormField
//                 control={form.control}
//                 name="adType"
//                 render={({ field }) => (
//                   <FormItem className="space-y-3">
//                     <FormLabel>Advertisement Type</FormLabel>
//                     <FormControl>
//                       <RadioGroup
//                         onValueChange={field.onChange}
//                         defaultValue={field.value}
//                         className="flex flex-col space-y-1 sm:flex-row sm:space-y-0 sm:space-x-4"
//                       >
//                         <FormItem className="flex items-center space-x-3 space-y-0">
//                           <FormControl>
//                             <RadioGroupItem value="image" />
//                           </FormControl>
//                           <FormLabel className="font-normal flex items-center">
//                             <ImageIcon className="mr-2 h-4 w-4" />
//                             Image
//                           </FormLabel>
//                         </FormItem>
//                         <FormItem className="flex items-center space-x-3 space-y-0">
//                           <FormControl>
//                             <RadioGroupItem value="video" />
//                           </FormControl>
//                           <FormLabel className="font-normal flex items-center">
//                             <Video className="mr-2 h-4 w-4" />
//                             Video
//                           </FormLabel>
//                         </FormItem>
//                       </RadioGroup>
//                     </FormControl>
//                     <FormDescription>
//                       Select the type of advertisement you want to create.
//                     </FormDescription>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />

//               <FormField
//                 control={form.control}
//                 name="mediaUrl"
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormLabel>
//                       {form.watch("adType") === "image"
//                         ? "Image URL"
//                         : "Video URL"}
//                     </FormLabel>
//                     <FormControl>
//                       <Input
//                         placeholder={
//                           form.watch("adType") === "image"
//                             ? "https://example.com/your-image.jpg"
//                             : "https://example.com/your-video.mp4"
//                         }
//                         {...field}
//                       />
//                     </FormControl>
//                     <FormDescription>
//                       {form.watch("adType") === "image"
//                         ? "Provide a direct link to your advertisement image."
//                         : "Provide a direct link to your advertisement video."}
//                     </FormDescription>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />

//               <FormField
//                 control={form.control}
//                 name="payPerView"
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormLabel>Pay Per View Amount ($)</FormLabel>
//                     <FormControl>
//                       <Input
//                         type="number"
//                         step="0.01"
//                         min="0.01"
//                         placeholder="0.05"
//                         {...field}
//                       />
//                     </FormControl>
//                     <FormDescription>
//                       Set the amount you're willing to pay per view of your
//                       advertisement.
//                     </FormDescription>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />

//               <div className="flex justify-between pt-4">
//                 <Button type="button" onClick={() => setActiveTab("preview")}>
//                   Preview Ad
//                 </Button>
//                 <Button type="submit">Submit Advertisement</Button>
//               </div>
//             </form>
//           </Form>
//         </TabsContent>

//         <TabsContent value="preview" className="mt-6">
//           <div className="space-y-6">
//             <div className="flex justify-between items-center">
//               <h2 className="text-xl font-semibold">Advertisement Preview</h2>
//               <Button variant="outline" onClick={() => setActiveTab("form")}>
//                 Back to Edit
//               </Button>
//             </div>

//             <AdPreview adData={watchedValues} />

//             <div className="flex justify-end pt-4">
//               <Button onClick={form.handleSubmit(onSubmit)}>
//                 Submit Advertisement
//               </Button>
//             </div>
//           </div>
//         </TabsContent>
//       </Tabs>
//     </div>
//   );
// }

// function AdPreview({ adData }: { adData: FormValues }) {
//   const { title, description, adType, mediaUrl, payPerView } = adData;

//   const hasAllRequiredFields =
//     title.length >= 5 &&
//     description.length >= 10 &&
//     mediaUrl.startsWith("http");

//   if (!hasAllRequiredFields) {
//     return (
//       <Card>
//         <CardContent className="p-6 text-center">
//           <p className="text-muted-foreground">
//             Please fill in all required fields to see the preview.
//           </p>
//         </CardContent>
//       </Card>
//     );
//   }

//   return (
//     <Card className="overflow-hidden">
//       <CardContent className="p-0">
//         <div className="bg-muted p-4">
//           <div className="max-w-3xl mx-auto">
//             <div className="bg-background rounded-lg overflow-hidden shadow-lg">
//               <div className="p-4">
//                 <h3 className="text-xl font-bold mb-2">{title}</h3>

//                 <div className="my-4">
//                   {adType === "image" ? (
//                     <div className="relative aspect-video bg-muted rounded-md overflow-hidden">
//                       {mediaUrl && (
//                         <img
//                           src={mediaUrl || "/placeholder.svg"}
//                           alt={title}
//                           className="w-full h-full object-cover"
//                           onError={(e) => {
//                             (e.target as HTMLImageElement).src =
//                               "/placeholder.svg?height=400&width=600";
//                           }}
//                         />
//                       )}
//                     </div>
//                   ) : (
//                     <div className="relative aspect-video bg-muted rounded-md overflow-hidden">
//                       {mediaUrl && (
//                         <video
//                           src={mediaUrl}
//                           controls
//                           className="w-full h-full object-cover"
//                           onError={(e) => {
//                             const target = e.target as HTMLVideoElement;
//                             target.poster =
//                               "/placeholder.svg?height=400&width=600";
//                             target.controls = false;
//                           }}
//                         >
//                           Your browser does not support the video tag.
//                         </video>
//                       )}
//                     </div>
//                   )}
//                 </div>

//                 <p className="text-muted-foreground mb-4">{description}</p>

//                 <div className="text-sm text-muted-foreground">
//                   <p>Pay per view: ${payPerView.toFixed(2)}</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </CardContent>
//     </Card>
//   );
// }
