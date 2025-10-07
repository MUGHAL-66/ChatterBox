import { useState } from "react";
import { ChatSidebar } from "./ChatSidebar";
import { ChatArea } from "./ChatArea";
import { ProfileModal } from "./ProfileModal";

interface ChatDashboardProps {
  onNavigate: (page: string) => void;
}

export function ChatDashboard({ onNavigate }: ChatDashboardProps) {
  const [selectedContactId, setSelectedContactId] = useState<string>('1');
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const handleLogout = () => {
    onNavigate('welcome');
  };

  return (
    <div className="h-screen bg-background flex overflow-hidden">
      <ChatSidebar
        selectedContactId={selectedContactId}
        onSelectContact={setSelectedContactId}
        onOpenProfile={() => setIsProfileOpen(true)}
      />
      <ChatArea contactId={selectedContactId} />
      
      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        onLogout={handleLogout}
      />
    </div>
  );
}