import { MessageCircle } from "lucide-react";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
}

export function Logo({ size = "md", showText = true }: LogoProps) {
  const sizes = {
    sm: { icon: 20, text: "text-lg" },
    md: { icon: 32, text: "text-2xl" },
    lg: { icon: 48, text: "text-4xl" }
  };

  return (
    <div className="flex items-center gap-3">
      <div className="p-2 rounded-xl bg-gradient-to-br from-primary to-accent glow-blue">
        <MessageCircle 
          size={sizes[size].icon} 
          className="text-background"
        />
      </div>
      {showText && (
        <span className={`${sizes[size].text} tracking-tight`}>
          ChatterBox
        </span>
      )}
    </div>
  );
}