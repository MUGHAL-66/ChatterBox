import { Button } from "./ui/button";
import { Logo } from "./Logo";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface WelcomePageProps {
  onNavigate: (page: string) => void;
}

export function WelcomePage({ onNavigate }: WelcomePageProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col lg:flex-row">
      {/* Left side - Content */}
      <div className="flex-1 flex flex-col justify-center items-center p-8 lg:p-16">
        <div className="max-w-md text-center space-y-8">
          <Logo size="lg" />
          
          <div className="space-y-4">
            <h1 className="text-4xl lg:text-5xl tracking-tight">
              Chat instantly, anywhere.
            </h1>
            <p className="text-muted-foreground text-lg">
              Connect with your friends and family in real-time with our modern, 
              secure messaging platform.
            </p>
          </div>

          <div className="space-y-4 w-full">
            <Button 
              className="w-full h-12 chat-gradient hover:glow-blue transition-all duration-300"
              onClick={() => onNavigate('login')}
            >
              Login
            </Button>
            <Button 
              variant="outline" 
              className="w-full h-12 border-primary hover:bg-primary/10 hover:glow-blue transition-all duration-300"
              onClick={() => onNavigate('signup')}
            >
              Sign Up
            </Button>
          </div>
        </div>
      </div>

      {/* Right side - Illustration */}
      <div className="flex-1 flex items-center justify-center p-8 lg:p-16">
        <div className="relative max-w-lg w-full">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-3xl blur-3xl"></div>
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1725798451557-fc60db3eb6a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjaGF0JTIwbWVzc2FnaW5nJTIwaWxsdXN0cmF0aW9ufGVufDF8fHx8MTc1OTgxOTA0NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Modern chat illustration"
            className="relative z-10 w-full h-auto rounded-3xl shadow-2xl"
          />
        </div>
      </div>
    </div>
  );
}