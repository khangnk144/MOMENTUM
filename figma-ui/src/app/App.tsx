import { useState, useEffect } from 'react';
import { Clock } from './components/Clock';
import { Greeting } from './components/Greeting';
import { FocusTask } from './components/FocusTask';
import { WeatherWidget } from './components/WeatherWidget';
import { QuoteSection } from './components/QuoteSection';
import { TodoList } from './components/TodoList';
import { QuickShortcuts } from './components/QuickShortcuts';
import { MusicPlayer } from './components/MusicPlayer';
import { CalendarWidget } from './components/CalendarWidget';
import { HabitTracker } from './components/HabitTracker';
import { PomodoroTimer } from './components/PomodoroTimer';
import { AISidebar } from './components/AISidebar';
import { ThemeToggle } from './components/ThemeToggle';
import { Onboarding } from './components/Onboarding';
import { WelcomeBack } from './components/WelcomeBack';
import { MobileDashboard } from './components/MobileDashboard';
import { SettingsPanel } from './components/SettingsPanel';
import { BackgroundSelector } from './components/BackgroundSelector';
import { KeyboardShortcuts } from './components/KeyboardShortcuts';
import { ThemeProvider } from './hooks/useTheme';

function DashboardContent() {
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [showWelcomeBack, setShowWelcomeBack] = useState(false);
  const [userName, setUserName] = useState('');
  const [isMobile, setIsMobile] = useState(false);
  const [background, setBackground] = useState(
    'https://images.unsplash.com/photo-1776490131077-66650176062c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxjaW5lbWF0aWMlMjBtb3VudGFpbiUyMGxhbmRzY2FwZSUyMHN1bnJpc2UlMjBwZWFjZWZ1bCUyMG5hdHVyZXxlbnwxfHx8fDE3Nzg4MTA2NzR8MA&ixlib=rb-4.1.0&q=80&w=1080'
  );

  useEffect(() => {
    const savedName = localStorage.getItem('dashboard-user-name');
    const hasCompletedOnboarding = localStorage.getItem('dashboard-onboarding-complete');
    const savedBackground = localStorage.getItem('dashboard-background');
    const lastVisit = localStorage.getItem('dashboard-last-visit');
    const now = Date.now();

    if (savedName && hasCompletedOnboarding) {
      setUserName(savedName);
      setShowOnboarding(false);

      // Show welcome back if last visit was more than 4 hours ago
      if (!lastVisit || now - parseInt(lastVisit) > 4 * 60 * 60 * 1000) {
        setShowWelcomeBack(true);
      }

      localStorage.setItem('dashboard-last-visit', now.toString());
    }

    if (savedBackground) {
      setBackground(savedBackground);
    }

    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleBackgroundChange = (url: string) => {
    setBackground(url);
    localStorage.setItem('dashboard-background', url);
  };

  const handleOnboardingComplete = (name: string) => {
    setUserName(name);
    setShowOnboarding(false);
    localStorage.setItem('dashboard-user-name', name);
    localStorage.setItem('dashboard-onboarding-complete', 'true');
  };

  if (showOnboarding) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  if (showWelcomeBack) {
    return <WelcomeBack userName={userName} onComplete={() => setShowWelcomeBack(false)} />;
  }

  if (isMobile) {
    return <MobileDashboard userName={userName} />;
  }

  return (
    <div className="relative min-h-screen w-full overflow-hidden transition-colors duration-500 bg-slate-900 light:bg-blue-50">
      {/* Background Image with Blur Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-700"
        style={{
          backgroundImage: `url(${background})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/60 via-slate-900/40 to-indigo-900/50 backdrop-blur-sm light:from-blue-100/80 light:via-indigo-100/70 light:to-purple-100/60 transition-colors duration-500" />
      </div>

      {/* Theme Toggle */}
      <ThemeToggle />

      {/* Settings Panel */}
      <SettingsPanel />

      {/* Background Selector */}
      <BackgroundSelector currentBackground={background} onSelect={handleBackgroundChange} />

      {/* Keyboard Shortcuts */}
      <div className="hidden lg:block">
        <KeyboardShortcuts />
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen p-4 md:p-8 flex flex-col">
        {/* Top Section - Weather */}
        <div className="flex justify-end mb-8">
          <WeatherWidget />
        </div>

        {/* Center Hero Section */}
        <div className="flex-1 flex flex-col items-center justify-center max-w-4xl mx-auto w-full -mt-20">
          <Greeting name={userName} />
          <Clock />
          <div className="mt-8 md:mt-12 w-full">
            <FocusTask />
          </div>
        </div>

        {/* Bottom Section - Quote */}
        <div className="hidden lg:flex justify-start">
          <QuoteSection />
        </div>

        {/* Quick Shortcuts Dock - Bottom Center */}
        <div className="hidden lg:flex justify-center mt-8">
          <QuickShortcuts />
        </div>
      </div>

      {/* Right Side Panels - Desktop Only */}
      <div className="hidden xl:flex fixed right-8 top-8 flex-col gap-6 z-20 max-h-[calc(100vh-4rem)] overflow-y-auto pr-2 custom-scrollbar">
        <TodoList />
        <CalendarWidget />
        <HabitTracker />
      </div>

      {/* Left Side Panels - Desktop Only */}
      <div className="hidden xl:flex fixed left-8 top-20 flex-col gap-6 z-20">
        <PomodoroTimer />
        <MusicPlayer />
      </div>

      {/* AI Sidebar Toggle - Desktop Only */}
      <div className="hidden lg:block">
        <AISidebar />
      </div>

      {/* Custom Scrollbar Styles */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.3);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.4);
        }

        /* Light mode text colors */
        .light h1,
        .light h2,
        .light h3,
        .light p,
        .light span,
        .light div {
          color: inherit;
        }
      `}</style>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <DashboardContent />
    </ThemeProvider>
  );
}