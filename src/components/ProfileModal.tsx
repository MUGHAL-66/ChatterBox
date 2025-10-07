import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "./ui/dialog";
import { Badge } from "./ui/badge";
import { LogOut, Edit2, Camera } from "lucide-react";

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogout: () => void;
}

export function ProfileModal({ isOpen, onClose, onLogout }: ProfileModalProps) {
  const [username, setUsername] = useState("John Doe");
  const [email, setEmail] = useState("john.doe@example.com");
  const [status, setStatus] = useState("Available for chat");
  const [isEditingUsername, setIsEditingUsername] = useState(false);

  const handleLogout = () => {
    onLogout();
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-card border-border">
        <DialogHeader>
          <DialogTitle>User Profile</DialogTitle>
          <DialogDescription>
            Manage your profile settings and preferences
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Profile Picture */}
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <Avatar className="h-24 w-24">
                <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
                  JD
                </AvatarFallback>
              </Avatar>
              <Button 
                size="icon" 
                variant="outline"
                className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full border-2 border-background"
              >
                <Camera size={16} />
              </Button>
            </div>
            <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
              Online
            </Badge>
          </div>

          {/* Profile Information */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <div className="flex gap-2">
                <Input
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="bg-input border-border"
                  readOnly={!isEditingUsername}
                />
                <Button 
                  size="icon" 
                  variant="outline"
                  onClick={() => setIsEditingUsername(!isEditingUsername)}
                >
                  <Edit2 size={16} />
                </Button>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-input border-border"
                readOnly
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Input
                id="status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="bg-input border-border"
                placeholder="Set your status..."
              />
            </div>
          </div>

          {/* Theme Selector */}
          <div className="space-y-3">
            <Label>Theme Color</Label>
            <div className="flex gap-3">
              <button className="w-8 h-8 rounded-full bg-primary border-2 border-primary/50 ring-2 ring-primary ring-offset-2 ring-offset-background"></button>
              <button className="w-8 h-8 rounded-full bg-accent border-2 border-accent/50 hover:ring-2 hover:ring-accent hover:ring-offset-2 hover:ring-offset-background transition-all"></button>
              <button className="w-8 h-8 rounded-full bg-green-500 border-2 border-green-500/50 hover:ring-2 hover:ring-green-500 hover:ring-offset-2 hover:ring-offset-background transition-all"></button>
              <button className="w-8 h-8 rounded-full bg-purple-500 border-2 border-purple-500/50 hover:ring-2 hover:ring-purple-500 hover:ring-offset-2 hover:ring-offset-background transition-all"></button>
            </div>
          </div>
        </div>

        <DialogFooter className="flex gap-2">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button>
            Save Changes
          </Button>
          <Button 
            variant="destructive" 
            onClick={handleLogout}
            className="ml-auto"
          >
            <LogOut size={16} className="mr-2" />
            Logout
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}