import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { ScrollArea } from "./ui/scroll-area";
import { Badge } from "./ui/badge";
import { Logo } from "./Logo";
import { Search, Plus, Settings, MessageCircle } from "lucide-react";
import { cn } from "./ui/utils";

interface Contact {
  id: string;
  name: string;
  avatar?: string;
  lastMessage: string;
  timestamp: string;
  isOnline: boolean;
  unreadCount?: number;
}

interface ChatSidebarProps {
  selectedContactId?: string;
  onSelectContact: (contactId: string) => void;
  onOpenProfile: () => void;
}

const mockContacts: Contact[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    lastMessage: 'Hey! How are you doing?',
    timestamp: '2m ago',
    isOnline: true,
    unreadCount: 2
  },
  {
    id: '2',
    name: 'Bob Smith',
    lastMessage: 'Thanks for the files!',
    timestamp: '1h ago',
    isOnline: true
  },
  {
    id: '3',
    name: 'Carol White',
    lastMessage: 'See you tomorrow 👋',
    timestamp: '3h ago',
    isOnline: false
  },
  {
    id: '4',
    name: 'David Brown',
    lastMessage: 'The meeting went well',
    timestamp: '1d ago',
    isOnline: false,
    unreadCount: 1
  },
  {
    id: '5',
    name: 'Emma Davis',
    lastMessage: 'Happy birthday! 🎉',
    timestamp: '2d ago',
    isOnline: true
  }
];

export function ChatSidebar({ selectedContactId, onSelectContact, onOpenProfile }: ChatSidebarProps) {
  return (
    <div className="w-80 bg-card border-r border-border flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <Logo size="sm" />
          <div className="flex gap-2">
            <Button size="icon" variant="ghost" className="hover:bg-muted">
              <Plus size={18} />
            </Button>
            <Button 
              size="icon" 
              variant="ghost" 
              className="hover:bg-muted"
              onClick={onOpenProfile}
            >
              <Settings size={18} />
            </Button>
          </div>
        </div>
        
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={16} />
          <Input
            placeholder="Search conversations..."
            className="pl-10 bg-input border-border"
          />
        </div>
      </div>

      {/* Contacts List */}
      <ScrollArea className="flex-1">
        <div className="p-2">
          {mockContacts.map((contact) => (
            <button
              key={contact.id}
              onClick={() => onSelectContact(contact.id)}
              className={cn(
                "w-full p-3 rounded-xl hover:bg-muted/50 transition-colors duration-200 text-left",
                selectedContactId === contact.id && "bg-muted"
              )}
            >
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={contact.avatar} />
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {contact.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  {contact.isOnline && (
                    <div className="absolute -bottom-1 -right-1 h-4 w-4 bg-green-500 border-2 border-card rounded-full"></div>
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="truncate font-medium">{contact.name}</h3>
                    <span className="text-xs text-muted-foreground">{contact.timestamp}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground truncate pr-2">
                      {contact.lastMessage}
                    </p>
                    {contact.unreadCount && (
                      <Badge className="bg-primary text-primary-foreground min-w-[20px] h-5 text-xs px-1.5">
                        {contact.unreadCount}
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </ScrollArea>

      {/* Bottom user info */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Avatar className="h-10 w-10">
              <AvatarFallback className="bg-primary text-primary-foreground">
                JD
              </AvatarFallback>
            </Avatar>
            <div className="absolute -bottom-1 -right-1 h-3 w-3 bg-green-500 border-2 border-card rounded-full"></div>
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="truncate">John Doe</h4>
            <p className="text-xs text-muted-foreground">Online</p>
          </div>
        </div>
      </div>
    </div>
  );
}