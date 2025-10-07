import { useState } from "react";
import { WelcomePage } from "./components/WelcomePage";
import { LoginPage } from "./components/LoginPage";
import { SignupPage } from "./components/SignupPage";
import { ChatDashboard } from "./components/ChatDashboard";
import { EmptyState } from "./components/EmptyState";

type PageType = 'welcome' | 'login' | 'signup' | 'dashboard' | 'empty';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('welcome');

  const navigate = (page: PageType) => {
    setCurrentPage(page);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'welcome':
        return <WelcomePage onNavigate={navigate} />;
      case 'login':
        return <LoginPage onNavigate={navigate} />;
      case 'signup':
        return <SignupPage onNavigate={navigate} />;
      case 'dashboard':
        return <ChatDashboard onNavigate={navigate} />;
      case 'empty':
        return <EmptyState onNavigate={navigate} />;
      default:
        return <WelcomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="size-full">
      {renderPage()}
    </div>
  );
}