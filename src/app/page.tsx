'use client';

import { useState } from "react";
import HomeSlide from "@/components/slides/home-slide";
import PatientProfileSlide from "@/components/slides/patient-profile-slide";
import MedicationScheduleSlide from "@/components/slides/medication-schedule-slide";
import AssistantSlide from "@/components/slides/assistant-slide";
import { User, CalendarClock, Stethoscope, BriefcaseMedical } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const navItems = [
    { name: "Profile", icon: User, content: PatientProfileSlide },
    { name: "Schedule", icon: CalendarClock, content: MedicationScheduleSlide },
    { name: "Checker", icon: Stethoscope, content: AssistantSlide },
];

export default function Home() {
  const [scanned, setScanned] = useState(false);
  const [activeTab, setActiveTab] = useState("Profile");

  const handleScanSuccess = () => {
    setScanned(true);
    setActiveTab("Profile");
  };
  
  const ActiveContent = navItems.find(item => item.name === activeTab)?.content;

  if (!scanned) {
      return <HomeSlide onScanSuccess={handleScanSuccess} />;
  }

  return (
    <div className="flex flex-col h-screen w-full bg-background">
      <main className="flex-1 overflow-y-auto">
        {ActiveContent && <ActiveContent />}
      </main>
      <footer className="w-full bg-card border-t border-border shadow-t-lg">
        <nav className="flex justify-around items-center h-20 p-2">
            {navItems.map((item) => (
                <button 
                    key={item.name} 
                    onClick={() => setActiveTab(item.name)}
                    className={cn(
                        "flex flex-col items-center justify-center gap-1 w-24 h-16 rounded-lg transition-colors",
                        activeTab === item.name ? "bg-primary/20 text-primary-foreground" : "text-muted-foreground hover:bg-primary/10"
                    )}
                >
                    <item.icon className="h-6 w-6" />
                    <span className="text-xs font-medium">{item.name}</span>
                </button>
            ))}
             <Link href="/doctors-dashboard" passHref>
                <Button
                    variant="ghost"
                    className="flex flex-col items-center justify-center gap-1 w-24 h-16 rounded-lg text-muted-foreground hover:bg-primary/10"
                >
                    <BriefcaseMedical className="h-6 w-6" />
                    <span className="text-xs font-medium">Doctor</span>
                </Button>
            </Link>
        </nav>
      </footer>
    </div>
  );
}
