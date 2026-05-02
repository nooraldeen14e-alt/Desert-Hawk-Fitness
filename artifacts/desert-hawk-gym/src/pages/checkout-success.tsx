import { Link } from "wouter";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";

export default function CheckoutSuccess() {
  return (
    <div className="min-h-screen bg-background text-white flex flex-col">
      <SiteNav />
      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center py-32">
        <CheckCircle className="w-20 h-20 text-primary mb-6" />
        <h1 className="text-5xl md:text-7xl font-display uppercase text-white mb-4">
          Welcome to the <span className="text-primary">Flock</span>
        </h1>
        <p className="text-gray-400 font-sans text-lg max-w-md mb-10">
          Your payment was successful. You're now a member of Desert Hawk Gym. We'll be in touch shortly.
        </p>
        <Link href="/">
          <Button className="bg-primary text-black hover:bg-primary/90 uppercase font-bold tracking-widest px-10 py-6 rounded-none text-base">
            Back to Home
          </Button>
        </Link>
      </div>
      <SiteFooter />
    </div>
  );
}
