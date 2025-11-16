'use client';

import { useState, useEffect } from 'react';
import { medicationSchedule, Medication } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Bell, Zap, Vibrate, Sun, Sunrise, Moon } from 'lucide-react';
import { TabletOvalIcon } from '@/components/icons/tablet-oval-icon';
import { TabletRoundIcon } from '@/components/icons/tablet-round-icon';
import { TabletDiamondIcon } from '@/components/icons/tablet-diamond-icon';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

const timeIcons = {
  Morning: <Sun className="h-6 w-6 text-yellow-500" />,
  Afternoon: <Sunrise className="h-6 w-6 text-orange-500" />,
  Night: <Moon className="h-6 w-6 text-blue-300" />,
};

const tabletIcons = {
  oval: TabletOvalIcon,
  round: TabletRoundIcon,
  diamond: TabletDiamondIcon,
};

const MedicationCard = ({ med }: { med: Medication }) => {
  const TabletIcon = tabletIcons[med.shape];
  return (
    <Card className="flex items-center p-4 transition-all hover:shadow-md hover:border-primary/50">
        <div className="pr-4">
            <TabletIcon className="h-10 w-10" style={{ color: med.color }}/>
        </div>
        <div className="flex-grow">
            <p className="font-bold text-lg text-primary-foreground">{med.name}</p>
            <p className="text-sm text-muted-foreground">{med.dosage}</p>
        </div>
        <Badge variant="secondary">{med.time}</Badge>
    </Card>
  );
};

export default function MedicationScheduleSlide() {
  const morningMeds = medicationSchedule.filter((m) => m.time === 'Morning');
  const afternoonMeds = medicationSchedule.filter((m) => m.time === 'Afternoon');
  const nightMeds = medicationSchedule.filter((m) => m.time === 'Night');

  const [soundOn, setSoundOn] = useState(true);
  const [flashOn, setFlashOn] = useState(true);
  const [vibrateOn, setVibrateOn] = useState(true);

  const playSound = () => {
    // Check if window is defined (for server-side rendering)
    if (typeof window === 'undefined') return;

    // Use a try-catch block to handle browsers that might block audio context
    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      if (!audioContext) return;

      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime); // C5 note
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.5);

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.5);
    } catch (error) {
      console.error("Could not play sound:", error);
    }
  };

  const handleSoundToggle = (checked: boolean) => {
    setSoundOn(checked);
    if (checked) {
      playSound();
    }
  };


  return (
    <div className="w-full h-full flex items-center justify-center p-4">
      <Card className="w-full max-w-4xl shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-2xl md:text-3xl text-primary-foreground">Today's Medication Schedule</CardTitle>
          <CardDescription className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-2">
            <span className='font-medium'>Reminders:</span>
            <div className="flex items-center space-x-2">
              <Switch id="sound-reminder" checked={soundOn} onCheckedChange={handleSoundToggle} aria-label="Sound reminder" />
              <Label htmlFor="sound-reminder" className="flex items-center gap-2 cursor-pointer"><Bell className="h-4 w-4" /> Sound</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Switch id="flash-reminder" checked={flashOn} onCheckedChange={setFlashOn} aria-label="Flash reminder"/>
              <Label htmlFor="flash-reminder" className="flex items-center gap-2 cursor-pointer"><Zap className="h-4 w-4" /> Flash</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Switch id="vibrate-reminder" checked={vibrateOn} onCheckedChange={setVibrateOn} aria-label="Vibrate reminder"/>
              <Label htmlFor="vibrate-reminder" className="flex items-center gap-2 cursor-pointer"><Vibrate className="h-4 w-4" /> Vibrate</Label>
            </div>
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 max-h-[60vh] overflow-y-auto p-6">
          {morningMeds.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                {timeIcons.Morning}
                <h3 className="font-headline text-xl font-bold text-primary-foreground">Morning</h3>
                <Separator className="flex-1" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {morningMeds.map((med) => <MedicationCard key={med.id} med={med} />)}
              </div>
            </div>
          )}
          {afternoonMeds.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                {timeIcons.Afternoon}
                <h3 className="font-headline text-xl font-bold text-primary-foreground">Afternoon</h3>
                <Separator className="flex-1" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {afternoonMeds.map((med) => <MedicationCard key={med.id} med={med} />)}
              </div>
            </div>
          )}
          {nightMeds.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                {timeIcons.Night}
                <h3 className="font-headline text-xl font-bold text-primary-foreground">Night</h3>
                <Separator className="flex-1" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {nightMeds.map((med) => <MedicationCard key={med.id} med={med} />)}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
