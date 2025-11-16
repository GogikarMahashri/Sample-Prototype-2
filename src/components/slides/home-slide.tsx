'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Camera, QrCode, CheckCircle2, User, Stethoscope } from 'lucide-react';
import { cn } from '@/lib/utils';

type HomeSlideProps = {
  onScanSuccess: () => void;
};

export default function HomeSlide({ onScanSuccess }: HomeSlideProps) {
  const [isScanning, setIsScanning] = useState(false);
  const [isScanned, setIsScanned] = useState(false);

  const handleScanClick = () => {
    if (isScanning || isScanned) return;

    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setIsScanned(true);
      setTimeout(() => {
        onScanSuccess();
        // Reset state for next time
        setTimeout(() => {
            setIsScanned(false);
        }, 1000);
      }, 1000);
    }, 2000);
  };

  return (
    <div className="w-full h-full flex items-center justify-center p-4">
      <Card className="w-full max-w-lg shadow-2xl bg-white/80 backdrop-blur-sm border-primary/20">
        <CardHeader className="text-center">
          <CardTitle className="font-headline text-4xl md:text-5xl font-bold text-primary-foreground bg-primary rounded-t-lg p-6 -m-6 mb-0">
            MedCare QR
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center p-6 md:p-12 gap-8">
          <div className="relative w-48 h-48 md:w-64 md:h-64 flex items-center justify-center">
            {!isScanned && (
              <>
                <QrCode
                  className={cn(
                    'w-full h-full text-gray-300 transition-all duration-300',
                    isScanning && 'text-primary/50'
                  )}
                />
                {isScanning && (
                  <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-accent animate-ping"></div>
                  </div>
                )}
              </>
            )}
            {isScanned && (
              <CheckCircle2 className="w-full h-full text-green-500 fade-in" />
            )}
          </div>

          <Button onClick={handleScanClick} size="lg" className="w-full text-lg h-14 bg-accent hover:bg-accent/90 text-accent-foreground" disabled={isScanning || isScanned}>
            <Camera className="mr-3 h-6 w-6" />
            {isScanning ? 'Scanning...' : isScanned ? 'Success!' : 'Scan Patient QR'}
          </Button>
          
          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
              <Button variant="outline" className="h-12 text-base border-primary/50 text-primary-foreground hover:bg-primary/10">
                  <User className="mr-2"/>
                  Patient Profile
              </Button>
              <Link href="/doctors-dashboard" className='w-full'>
                <Button variant="outline" className="h-12 text-base border-primary/50 text-primary-foreground hover:bg-primary/10 w-full">
                    <Stethoscope className="mr-2"/>
                    Doctor's Dashboard
                </Button>
              </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
