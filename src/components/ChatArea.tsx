import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { ScrollArea } from "./ui/scroll-area";
import { ChatBubble } from "./ChatBubble";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Send, Smile, Phone, Video, MoreVertical } from "lucide-react";

interface Message {
  id: string;
  content: string;
  timestamp: string;
  isOwnMessage: boolean;
  senderName?: string;
  senderAvatar?: string;
}

interface ChatAreaProps {
  contactId?: string;
}

const mockMessages: Message[] = [
  {
    id: '1',
    content: 'Hey! How are you doing?',
    timestamp: '10:30 AM',
    isOwnMessage: false,
    senderName: 'Alice Johnson'
  },
  {
    id: '2',
    content: 'I\'m doing great! Just finished a big project at work. How about you?',
    timestamp: '10:32 AM',
    isOwnMessage: true
  },
  {
    id: '3',
    content: 'That\'s awesome! I\'m good too. Want to grab coffee later?',
    timestamp: '10:33 AM',
    isOwnMessage: false,
    senderName: 'Alice Johnson'
  },
  {
    id: '4',
    content: 'Absolutely! How about 3 PM at the usual place?',
    timestamp: '10:35 AM',
    isOwnMessage: true
  },
  {
    id: '5',
    content: 'Perfect! See you there 😊',
    timestamp: '10:36 AM',
    isOwnMessage: false,
    senderName: 'Alice Johnson'
  }
];

const getContactName = (contactId?: string) => {
  const names: Record<string, string> = {
    '1': 'Alice Johnson',
    '2': 'Bob Smith',
    '3': 'Carol White',
    '4': 'David Brown',
    '5': 'Emma Davis'
  };
  return names[contactId || '1'] || 'Unknown User';
};

export function ChatArea({ contactId }: ChatAreaProps) {
  const [newMessage, setNewMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>(mockMessages);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const message: Message = {
      id: Date.now().toString(),
      content: newMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isOwnMessage: true
    };

    setMessages(prev => [...prev, message]);
    setNewMessage('');
  };

  if (!contactId) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
        <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-6">
          <Send size={32} className="text-muted-foreground" />
        </div>
        <h2 className="text-2xl mb-2">No chats yet</h2>
        <p className="text-muted-foreground max-w-md">
          Start a new conversation by selecting a contact from the sidebar or create a new chat.
        </p>
      </div>
    );
  }

  const contactName = getContactName(contactId);
  
  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Chat Header */}
      <div className="p-4 border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Avatar className="h-10 w-10">
                <AvatarFallback className="bg-primary text-primary-foreground">
                  {contactName.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="absolute -bottom-1 -right-1 h-3 w-3 bg-green-500 border-2 border-card rounded-full"></div>
            </div>
            <div>
              <h3 className="font-medium">{contactName}</h3>
              <p className="text-sm text-green-500">Online</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button size="icon" variant="ghost" className="hover:bg-muted">
              <Phone size={18} />
            </Button>
            <Button size="icon" variant="ghost" className="hover:bg-muted">
              <Video size={18} />
            </Button>
            <Button size="icon" variant="ghost" className="hover:bg-muted">
              <MoreVertical size={18} />
            </Button>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-1">
          {messages.map((message) => (
            <ChatBubble
              key={message.id}
              message={message.content}
              timestamp={message.timestamp}
              isOwnMessage={message.isOwnMessage}
              senderName={message.senderName}
              senderAvatar={message.senderAvatar}
            />
          ))}
        </div>
      </ScrollArea>

      {/* Message Input */}
      <div className="p-4 border-t border-border bg-card/50 backdrop-blur-sm">
        <form onSubmit={handleSendMessage} className="flex items-center gap-3">
          <Button 
            type="button" 
            size="icon" 
            variant="ghost" 
            className="hover:bg-muted flex-shrink-0"
          >
            <Smile size={20} />
          </Button>
          
          <Input
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 bg-input border-border"
          />
          
          <Button 
            type="submit" 
            size="icon" 
            className="chat-gradient hover:glow-blue transition-all duration-300 flex-shrink-0"
            disabled={!newMessage.trim()}
          >
            <Send size={18} />
          </Button>
        </form>
      </div>
    </div>
  );
}