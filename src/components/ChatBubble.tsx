import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { cn } from "./ui/utils";

interface ChatBubbleProps {
  message: string;
  timestamp: string;
  isOwnMessage: boolean;
  senderName?: string;
  senderAvatar?: string;
}

export function ChatBubble({ 
  message, 
  timestamp, 
  isOwnMessage, 
  senderName,
  senderAvatar 
}: ChatBubbleProps) {
  return (
    <div className={cn(
      "flex gap-3 mb-4",
      isOwnMessage ? "flex-row-reverse" : "flex-row"
    )}>
      {!isOwnMessage && (
        <Avatar className="h-8 w-8 flex-shrink-0">
          <AvatarImage src={senderAvatar} />
          <AvatarFallback className="bg-primary text-primary-foreground text-xs">
            {senderName?.charAt(0) || 'U'}
          </AvatarFallback>
        </Avatar>
      )}
      
      <div className={cn(
        "flex flex-col max-w-[70%]",
        isOwnMessage ? "items-end" : "items-start"
      )}>
        {!isOwnMessage && senderName && (
          <span className="text-xs text-muted-foreground mb-1 px-3">
            {senderName}
          </span>
        )}
        
        <div className={cn(
          "px-4 py-2 rounded-xl shadow-sm",
          isOwnMessage 
            ? "message-bubble-sender text-foreground" 
            : "message-bubble-receiver text-foreground"
        )}>
          <p className="text-sm leading-relaxed">{message}</p>
        </div>
        
        <span className="text-xs text-muted-foreground mt-1 px-3">
          {timestamp}
        </span>
      </div>
    </div>
  );
}