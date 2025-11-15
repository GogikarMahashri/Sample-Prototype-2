'use client';

import { useState, useEffect } from "react";
import type { CarouselApi } from "@/components/ui/carousel";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import HomeSlide from "@/components/slides/home-slide";
import PatientProfileSlide from "@/components/slides/patient-profile-slide";
import MedicationScheduleSlide from "@/components/slides/medication-schedule-slide";
import AssistantSlide from "@/components/slides/assistant-slide";

export default function Home() {
  const [api, setApi] = useState<CarouselApi>();

  const handleScanSuccess = () => {
    api?.scrollTo(1);
  };
  
  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-full bg-background relative overflow-hidden">
      <main className="flex-1 w-full flex items-center justify-center p-2 sm:p-4">
        <Carousel setApi={setApi} className="w-full max-w-5xl">
          <CarouselContent>
            <CarouselItem>
              <HomeSlide onScanSuccess={handleScanSuccess} />
            </CarouselItem>
            <CarouselItem>
              <PatientProfileSlide />
            </CarouselItem>
            <CarouselItem>
              <MedicationScheduleSlide />
            </CarouselItem>
            <CarouselItem>
              <AssistantSlide />
            </CarouselItem>
          </CarouselContent>
          <CarouselPrevious className="absolute left-0 -translate-x-1/2 md:-translate-x-full h-10 w-10 md:h-12 md:w-12 text-primary" />
          <CarouselNext className="absolute right-0 translate-x-1/2 md:translate-x-full h-10 w-10 md:h-12 md:w-12 text-primary" />
        </Carousel>
      </main>
    </div>
  );
}
