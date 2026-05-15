"use client";

import { useState, useEffect } from "react";
// import { useSearchParams } from "next/navigation"
import { ChevronLeft, ChevronRight } from "lucide-react";
import LoginForm from "../../../components/auth/LoginForm";
import { Button } from "@/components/ui/button";
import { SignupForm } from "@/components/auth/SignupForm";

const slides = [
  {
    title: "Earn Rewards",
    description:
      "Complete surveys and earn points that can be redeemed for gift cards and more.",
    image: "/placeholder.svg?height=400&width=600",
  },
  {
    title: "Watch Ads",
    description:
      "Watch short video ads and get rewarded instantly for your time.",
    image: "/placeholder.svg?height=400&width=600",
  },
  {
    title: "Daily Bonuses",
    description: "Log in daily to claim bonus points and special rewards.",
    image: "/placeholder.svg?height=400&width=600",
  },
];

export default function LoginPage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isLogin, setIsLogin] = useState(false);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  useEffect(() => {
    // Auto-rotate slides every 5 seconds
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col h-screen w-full md:flex-row">
      {/* Auth section - Left on desktop, Bottom on mobile */}
      <div className="w-full md:w-[30%] h-[30%] md:h-full flex flex-col justify-center order-2 md:order-1 bg-white shadow-lg z-10">
        <div className="p-6 md:p-8 max-w-sm mx-auto w-full">
          <div className="mb-6 text-center">
            <h1 className="text-2xl font-bold">Welcome to Rewards</h1>
            <p className="text-muted-foreground mt-2">
              {isLogin
                ? "Sign in to access your rewards"
                : "Create an account to start earning"}
            </p>
          </div>

          {/* {isLogin ? <LoginForm /> : <SignupForm />} */}
          {/* <LoginForm /> */}
          <SignupForm />

          {/* <div className="mt-6 text-center">
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-sm text-primary hover:underline"
            >
              {isLogin
                ? "Don't have an account? Sign up"
                : "Already have an account? Sign in"}
            </button>
          </div> */}
        </div>
      </div>

      {/* Slider section - Right on desktop, Top on mobile */}
      <div className="w-full md:w-[70%] h-[70%] md:h-full relative overflow-hidden order-1 md:order-2 bg-gradient-to-r from-primary/10 to-primary/30">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-full max-w-3xl px-6 py-12 text-center">
            <div className="relative h-full">
              {slides.map((slide, index) => (
                <div
                  key={index}
                  className={`transition-opacity duration-500 absolute inset-0 flex flex-col items-center justify-center ${currentSlide === index
                      ? "opacity-100 z-10"
                      : "opacity-0 z-0"
                    }`}
                >
                  {/* <img
                    src={slide.image || "/placeholder.svg"}
                    alt={slide.title}
                    className="rounded-lg shadow-lg mb-6 max-h-[200px] md:max-h-[300px] object-cover"
                  /> */}
                  <h2 className="text-2xl md:text-3xl font-bold mb-2">
                    {slide.title}
                  </h2>
                  <p className="text-lg text-muted-foreground max-w-md">
                    {slide.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Slider controls */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-20">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all ${currentSlide === index ? "bg-primary w-6" : "bg-primary/40"
                }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background/90 z-20"
          onClick={prevSlide}
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-6 w-6" />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background/90 z-20"
          onClick={nextSlide}
          aria-label="Next slide"
        >
          <ChevronRight className="h-6 w-6" />
        </Button>
      </div>
    </div>
  );
}
