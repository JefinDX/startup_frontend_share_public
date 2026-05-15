import { useState } from "react";
import { Img } from "react-image";
import ReactPlayer from "react-player/youtube";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import AdQuestion from "../../features/User/ads/AnswerAdQuestion";
import { ToastProvider } from "@/hooks/ui/use-toast2";
import { DialogTitle } from "@radix-ui/react-dialog";

interface Props {
  adId: string;
  url: string;
  videoUrl?: string;
  index: number;
  updateAdsWatched: (index: string) => void;
}

export default function AdFullView({
  adId,
  url,
  videoUrl,
  updateAdsWatched,
}: Props) {
  const [open, setOpen] = useState(false);
  const [videoEnded, setVideoEnded] = useState(false);
  const [questions, setQuestions] = useState([]);

  let isTheVideoAdWatched = false;

  // const handleAdWatched = () => {
  //   if (isTheVideoAdWatched) {
  //     updateAdsWatched(adId);
  //   }
  // };

  const onVideoStart = () => {
    fetch(`${import.meta.env.VITE_BACKEND_URL}/ads/watch`, {
      credentials: "include",
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        adId: adId,
      }),
    })
      .then((response) => {
        console.log(response);
      })
      .catch((err) => {
        console.error(err.message);
      });
  };

  const onVideoEnd = () => {
    fetch(`${import.meta.env.VITE_BACKEND_URL}/ads/watch`, {
      credentials: "include",
      method: "PATCH",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "ngrok-skip-browser-warning": "true",
      },
      body: JSON.stringify({
        adId: adId,
      }),
    })
      .then((response) => {
        console.log(response);
      })
      .catch((err) => {
        console.error(err.message);
      });

    setTimeout(() => {
      setVideoEnded(true);
      // updateAdsWatched(adId);
      fetch(`${import.meta.env.VITE_BACKEND_URL}/ads/questions/${adId}`, {
        credentials: "include",
        // headers: {
        //   "ngrok-skip-browser-warning": "true",
        // },
      })
        .then((response) => {
          return response.json();
        })
        .then((data) => {
          isTheVideoAdWatched = true;
          setQuestions(data);
        })
        .catch((err) => {
          console.error(err.message);
        });
    }, 0);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>VIEW AD</Button>
      </DialogTrigger>
      <DialogTitle className="hidden"></DialogTitle>
      <DialogContent className="max-w-full max-h-full w-screen h-screen p-0 [&>button]:hidden">
        {/* <h2 className="text-2xl font-bold mb-4">Lorem Ipsum - {AdId}</h2> */}
        <div className="flex flex-col h-full">
          {/* Top section */}
          <div className="flex flex-col md:flex-row flex-grow">
            {/* Top left - Image */}
            {/* <div className="w-full md:w-1/2 p-4"> */}
            <div className="w-full h-full flex justify-center items-center">
              {!videoEnded ? (
                /* <div className="relative w-full h-64 md:h-full"> */
                /* <div className="flex"> */
                videoUrl ? (
                  <div className="flex w-full p-0.5 h-full">
                    <ReactPlayer
                      playing={true}
                      url={videoUrl}
                      width={"100%"}
                      height={"100%"}
                      className={"flex-1"}
                      onStart={onVideoStart}
                      onEnded={onVideoEnd}
                    />
                  </div>
                ) : (
                  <Img
                    src={url}
                    alt="Placeholder"
                    className="rounded-lg max-h-[650px]"
                  />
                )
              ) : (
                questions &&
                questions.length > 0 && (
                  <ToastProvider>
                    <AdQuestion
                      questions={questions}
                      closeTheModal={() => {
                        setOpen(false);
                        videoEnded && updateAdsWatched(adId);
                      }}
                    />
                  </ToastProvider>
                )
              )}
            </div>
          </div>
          <div className="bg-gray-100 p-2 flex justify-end gap-4">
            <Button
              onClick={() => {
                setOpen(false);
                videoEnded && updateAdsWatched(adId);
              }}
            >
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
