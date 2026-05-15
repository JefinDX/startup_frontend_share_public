import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
// import { GoogleSignIn } from "@/components/google-sign-in";
import {
  ArrowRight,
  CheckCircle,
  Gift,
  DollarSign,
  BarChart,
} from "lucide-react";
// import Image from "next/image"
import Image from "react-image";
// import Link from "next/link"

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Gift className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">Rewardsgram</span>
          </div>
          <nav className="hidden md:flex gap-6">
            {/* <Link href="#how-it-works" className="text-sm font-medium hover:text-primary">
              How It Works
            </Link>
            <Link href="#rewards" className="text-sm font-medium hover:text-primary">
              Rewards
            </Link>
            <Link href="#testimonials" className="text-sm font-medium hover:text-primary">
              Testimonials
            </Link> */}
          </nav>
          <div className="flex items-center gap-4">
            {/* <GoogleSignIn className="hidden sm:flex" /> */}
            <Button variant="outline" size="icon" className="md:hidden">
              <span className="sr-only">Toggle menu</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-6 w-6"
              >
                <line x1="4" x2="20" y1="12" y2="12" />
                <line x1="4" x2="20" y1="6" y2="6" />
                <line x1="4" x2="20" y1="18" y2="18" />
              </svg>
            </Button>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                    Earn Rewards for Your Time and Opinions
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    Watch ads, complete surveys, and earn real rewards. Join
                    thousands of users already cashing out daily.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  {/* <GoogleSignIn className="w-full sm:w-auto" /> */}
                  <Button variant="outline" className="w-full sm:w-auto">
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <div className="flex items-center">
                    <CheckCircle className="mr-1 h-3 w-3" />
                    <span>Free to join</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="mr-1 h-3 w-3" />
                    <span>No credit card</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="mr-1 h-3 w-3" />
                    <span>Instant rewards</span>
                  </div>
                </div>
              </div>
              {/* <Image
                src="/placeholder.svg?height=550&width=550"
                width={550}
                height={550}
                alt="Hero Image"
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last lg:aspect-square"
              /> */}
            </div>
          </div>
        </section>
        <section
          id="how-it-works"
          className="w-full py-12 md:py-24 lg:py-32 bg-muted"
        >
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  How It Works
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Earning rewards is simple. Just follow these easy steps and
                  start earning today.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-3 lg:gap-12">
              <Card className="flex flex-col items-center text-center p-6 space-y-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Gift className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Sign Up</h3>
                <p className="text-muted-foreground">
                  Create your account with a single click using Google Sign-In.
                  No passwords to remember.
                </p>
              </Card>
              <Card className="flex flex-col items-center text-center p-6 space-y-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <BarChart className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Complete Tasks</h3>
                <p className="text-muted-foreground">
                  Watch ads and complete surveys tailored to your interests.
                  Each completed task earns you points.
                </p>
              </Card>
              <Card className="flex flex-col items-center text-center p-6 space-y-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <DollarSign className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Get Rewarded</h3>
                <p className="text-muted-foreground">
                  Redeem your points for gift cards, cash via PayPal, or
                  exclusive merchandise from our partners.
                </p>
              </Card>
            </div>
          </div>
        </section>
        <section id="rewards" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  Rewards You'll Love
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Choose from hundreds of gift cards and rewards from your
                  favorite brands.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-12">
              {[
                "Amazon",
                "Netflix",
                "Spotify",
                "Starbucks",
                "Apple",
                "Target",
              ].map((brand) => (
                <div
                  key={brand}
                  className="flex flex-col items-center justify-center p-4 bg-muted rounded-lg"
                >
                  <div className="w-16 h-16 bg-gray-200 rounded-full mb-2 flex items-center justify-center">
                    <span className="text-xs font-medium">{brand[0]}</span>
                  </div>
                  <span className="text-sm font-medium">{brand}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section
          id="testimonials"
          className="w-full py-12 md:py-24 lg:py-32 bg-muted"
        >
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  What Our Users Say
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Don't just take our word for it. Here's what our community has
                  to say.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl gap-6 py-12 lg:grid-cols-3">
              {[
                {
                  name: "Alex Johnson",
                  quote:
                    "I've earned over $500 in Amazon gift cards in just 3 months. This is my go-to site during my lunch breaks!",
                },
                {
                  name: "Sarah Miller",
                  quote:
                    "The surveys are actually interesting and I love that I can cash out to PayPal as soon as I reach $5. No long waits!",
                },
                {
                  name: "Michael Chen",
                  quote:
                    "As a college student, this has been a game-changer. I've paid for my Spotify and Netflix subscriptions for the entire year!",
                },
              ].map((testimonial, index) => (
                <Card key={index} className="p-6">
                  <div className="flex flex-col space-y-4">
                    <p className="text-muted-foreground italic">
                      "{testimonial.quote}"
                    </p>
                    <div className="flex items-center space-x-4">
                      <div className="rounded-full bg-primary/10 w-10 h-10 flex items-center justify-center">
                        <span className="text-primary font-medium">
                          {testimonial.name[0]}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">
                          Verified User
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
        <section className="w-full py-12 md:py-24 lg:py-32 border-t">
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">
                Ready to start earning rewards?
              </h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Join thousands of users already earning rewards for their time
                and opinions.
              </p>
            </div>
            <div className="mx-auto w-full max-w-sm space-y-2">
              {/* <GoogleSignIn className="w-full" /> */}
              <p className="text-xs text-muted-foreground">
                By signing up, you agree to our{" "}
                {/* <Link href="/terms" className="underline underline-offset-2">
                  Terms & Conditions
                </Link>{" "}
                and{" "}
                <Link href="/privacy" className="underline underline-offset-2">
                  Privacy Policy
                </Link> */}
              </p>
            </div>
          </div>
        </section>
      </main>
      <footer className="w-full border-t py-6 md:py-0">
        <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
          <div className="flex items-center gap-2">
            <Gift className="h-5 w-5 text-primary" />
            <p className="text-sm font-medium">
              Rewardsgram © {new Date().getFullYear()}
            </p>
          </div>
          <nav className="flex gap-4 sm:gap-6">
            {/* <Link href="#" className="text-xs hover:underline underline-offset-4">
              Terms
            </Link>
            <Link href="#" className="text-xs hover:underline underline-offset-4">
              Privacy
            </Link>
            <Link href="#" className="text-xs hover:underline underline-offset-4">
              Contact
            </Link> */}
          </nav>
        </div>
      </footer>
    </div>
  );
}
