import { medicationSchedule, Medication } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Bell, Zap, Vibrate, Sun, Sunrise, Moon } from 'lucide-react';
import { TabletOvalIcon } from '@/components/icons/tablet-oval-icon';
import { TabletRoundIcon } from '@/components/icons/tablet-round-icon';
import { TabletDiamondIcon } from '@/components/icons/tablet-diamond-icon';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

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

  return (
    <div className="w-full h-full flex items-center justify-center p-4">
      <Card className="w-full max-w-4xl shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-2xl md:text-3xl text-primary-foreground">Today's Medication Schedule</CardTitle>
          <CardDescription className="flex items-center gap-4 pt-2">
            Reminders:
            <Badge variant="outline" className="gap-2"><Bell className="h-4 w-4" /> Sound</Badge>
            <Badge variant="outline" className="gap-2"><Zap className="h-4 w-4" /> Flash</Badge>
            <Badge variant="outline" className="gap-2"><Vibrate className="h-4 w-4" /> Vibrate</Badge>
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
