import { Button } from "./ui/button";
import { Logo } from "./Logo";
import { MessageCircleOff, ArrowLeft } from "lucide-react";

interface EmptyStateProps {
  onNavigate: (page: string) => void;
}

export function EmptyState({ onNavigate }: EmptyStateProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-8">
      <div className="max-w-md text-center space-y-8">
        <Button
          variant="ghost"
          onClick={() => onNavigate('welcome')}
          className="absolute top-8 left-8 hover:bg-muted"
        >
          <ArrowLeft size={20} className="mr-2" />
          Back to Home
        </Button>

        <div className="flex flex-col items-center space-y-6">
          <div className="w-32 h-32 bg-muted rounded-full flex items-center justify-center">
            <MessageCircleOff size={48} className="text-muted-foreground" />
          </div>
          
          <div className="space-y-3">
            <h1 className="text-3xl">404 - Page Not Found</h1>
            <p className="text-muted-foreground text-lg">
              Oops! The page you're looking for doesn't exist.
            </p>
          </div>

          <div className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-6 space-y-4">
            <div className="flex justify-center">
              <Logo size="sm" />
            </div>
            <div className="text-center space-y-2">
              <h2 className="text-xl">No chats yet</h2>
              <p className="text-muted-foreground">
                Start a new conversation and connect with your friends!
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <Button 
                className="flex-1 chat-gradient hover:glow-blue transition-all duration-300"
                onClick={() => onNavigate('dashboard')}
              >
                Go to Dashboard
              </Button>
              <Button 
                variant="outline" 
                className="flex-1 border-primary hover:bg-primary/10"
                onClick={() => onNavigate('welcome')}
              >
                Back to Home
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}