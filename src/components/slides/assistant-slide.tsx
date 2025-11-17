'use client';

import { useTransition, useState, useRef, useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, Mic, Sparkles, Volume2, AlertTriangle, BookOpen } from 'lucide-react';
import { handleSymptomCheck, handleVoiceInstructions, handleReadSchedule } from '@/app/actions';
import { medicationSchedule } from '@/lib/data';

// Symptom Checker
const symptomCheckerSchema = z.object({
  symptomsDescription: z.string().min(10, 'Please describe your symptoms in more detail.'),
  patientLanguage: z.string().min(2, 'Language is required.'),
});
type SymptomCheckerValues = z.infer<typeof symptomCheckerSchema>;

function SymptomChecker() {
  const [isPending, startTransition] = useTransition();
  const [analysis, setAnalysis] = useState<{ conditionAnalysis: string; disclaimer: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<SymptomCheckerValues>({
    resolver: zodResolver(symptomCheckerSchema),
    defaultValues: { symptomsDescription: '', patientLanguage: 'en-US' },
  });

  const onSubmit = (values: SymptomCheckerValues) => {
    setError(null);
    setAnalysis(null);
    startTransition(async () => {
      const result = await handleSymptomCheck(values);
      if (result.success && result.data) {
        setAnalysis(result.data);
      } else {
        setError(result.error || 'An unknown error occurred.');
      }
    });
  };
  
  return (
    <div className="space-y-6">
       <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField control={form.control} name="symptomsDescription" render={({ field }) => (
            <FormItem>
              <FormLabel>Describe your symptoms</FormLabel>
              <FormControl><Textarea placeholder="e.g., I have a persistent cough and a slight fever..." {...field} rows={5} /></FormControl>
              <FormMessage />
            </FormItem>
          )}/>
           <FormField control={form.control} name="patientLanguage" render={({ field }) => (
            <FormItem>
              <FormLabel>Language</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl><SelectTrigger><SelectValue/></SelectTrigger></FormControl>
                  <SelectContent>
                    <SelectItem value="en-US">English</SelectItem>
                    <SelectItem value="hi-IN">Hindi</SelectItem>
                    <SelectItem value="te-IN">Telugu</SelectItem>
                    <SelectItem value="es-ES">Español</SelectItem>
                  </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}/>
          <Button type="submit" disabled={isPending} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
            {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
            Analyze Symptoms
          </Button>
        </form>
      </Form>
      {analysis && (
        <Alert>
          <Sparkles className="h-4 w-4" />
          <AlertTitle>Condition Analysis</AlertTitle>
          <AlertDescription>
            <p className="mb-4">{analysis.conditionAnalysis}</p>
            <p className="text-xs text-muted-foreground font-bold">{analysis.disclaimer}</p>
          </AlertDescription>
        </Alert>
      )}
       {error && (
        <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
    </div>
  )
}

// Voice Assistant
const voiceAssistantSchema = z.object({
  medicationName: z.string().min(2, 'Medication name is required.'),
  dosage: z.string().min(1, 'Dosage is required.'),
  timing: z.string().min(2, 'Timing is required.'),
  preferredLanguage: z.string().min(2, 'Language is required.'),
});
type VoiceAssistantValues = z.infer<typeof voiceAssistantSchema>;

function VoiceAssistant() {
    const [isPending, startTransition] = useTransition();
    const [audioUri, setAudioUri] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const audioRef = useRef<HTMLAudioElement>(null);

    const form = useForm<VoiceAssistantValues>({
        resolver: zodResolver(voiceAssistantSchema),
        defaultValues: { medicationName: 'Metformin', dosage: '500 mg', timing: 'Once in the morning', preferredLanguage: 'en-US' },
    });

    const onSubmit = (values: VoiceAssistantValues) => {
        setError(null);
        setAudioUri(null);
        startTransition(async () => {
            const result = await handleVoiceInstructions(values);
            if (result.success && result.data) {
                setAudioUri(result.data.audioUri);
            } else {
                setError(result.error || 'An unknown error occurred.');
            }
        });
    };

    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.volume = 1.0;
        }
    }, [audioUri]);

    return (
        <div className="space-y-6">
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField control={form.control} name="medicationName" render={({ field }) => (
                        <FormItem><FormLabel>Medication</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )}/>
                    <FormField control={form.control} name="dosage" render={({ field }) => (
                        <FormItem><FormLabel>Dosage</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )}/>
                    <FormField control={form.control} name="timing" render={({ field }) => (
                        <FormItem><FormLabel>Timing</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )}/>
                     <FormField control={form.control} name="preferredLanguage" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Language</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl><SelectTrigger><SelectValue/></SelectTrigger></FormControl>
                                <SelectContent>
                                    <SelectItem value="en-US">English</SelectItem>
                                    <SelectItem value="hi-IN">Hindi</SelectItem>
                                    <SelectItem value="te-IN">Telugu</SelectItem>
                                    <SelectItem value="es-ES">Español</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )}/>
                    <Button type="submit" disabled={isPending} className="w-full">
                        {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Volume2 className="mr-2 h-4 w-4" />}
                        Read Instructions
                    </Button>
                </form>
            </Form>
            {audioUri && (
                 <Alert className="flex flex-col items-center justify-center text-center">
                    <Volume2 className="h-6 w-6 mb-2" />
                    <AlertTitle>Medication Instructions</AlertTitle>
                    <AlertDescription>
                        <audio ref={audioRef} controls autoPlay src={audioUri} className="w-full mt-4">
                            Your browser does not support the audio element.
                        </audio>
                    </AlertDescription>
                </Alert>
            )}
             {error && (
                <Alert variant="destructive">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}
        </div>
    );
}

const scheduleReaderSchema = z.object({
    preferredLanguage: z.string().min(2, 'Language is required.'),
});
type ScheduleReaderValues = z.infer<typeof scheduleReaderSchema>;

function ScheduleReader() {
    const [isPending, startTransition] = useTransition();
    const [audioUri, setAudioUri] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const audioRef = useRef<HTMLAudioElement>(null);

    const form = useForm<ScheduleReaderValues>({
        resolver: zodResolver(scheduleReaderSchema),
        defaultValues: { preferredLanguage: 'en-US' },
    });

    const onSubmit = (values: ScheduleReaderValues) => {
        setError(null);
        setAudioUri(null);
        startTransition(async () => {
            const result = await handleReadSchedule(values);
            if (result.success && result.data) {
                setAudioUri(result.data.audioUri);
            } else {
                setError(result.error || 'An unknown error occurred.');
            }
        });
    };
    
    useEffect(() => {
        if (audioRef.current && audioUri) {
            audioRef.current.volume = 1.0;
            audioRef.current.play();
        }
    }, [audioUri]);

    return (
        <div className="space-y-6">
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                        control={form.control}
                        name="preferredLanguage"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Language</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                                    <SelectContent>
                                        <SelectItem value="en-US">English</SelectItem>
                                        <SelectItem value="hi-IN">Hindi</SelectItem>
                                        <SelectItem value="te-IN">Telugu</SelectItem>
                                        <SelectItem value="es-ES">Español</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <Button type="submit" disabled={isPending} className="w-full">
                        {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <BookOpen className="mr-2 h-4 w-4" />}
                        Read Full Schedule
                    </Button>
                </form>
            </Form>
            {audioUri && (
                <Alert className="flex flex-col items-center justify-center text-center">
                    <Volume2 className="h-6 w-6 mb-2" />
                    <AlertTitle>Full Medication Schedule</AlertTitle>
                    <AlertDescription>
                        <audio ref={audioRef} controls src={audioUri} className="w-full mt-4">
                            Your browser does not support the audio element.
                        </audio>
                    </AlertDescription>
                </Alert>
            )}
            {error && (
                <Alert variant="destructive">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}
        </div>
    );
}

export default function AssistantSlide() {
  return (
    <div className="w-full h-full flex items-center justify-center p-4">
      <Card className="w-full max-w-4xl shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-2xl md:text-3xl text-primary-foreground">AI Assistant</CardTitle>
          <CardDescription>
            Your personal health assistant for medication and symptom queries.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="symptom-checker">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="symptom-checker" className="gap-2"><Sparkles/>Symptom Checker</TabsTrigger>
              <TabsTrigger value="medication-reader" className="gap-2"><BookOpen/>Medication Reader</TabsTrigger>
              <TabsTrigger value="voice-assistant" className="gap-2"><Mic/>Single Instruction</TabsTrigger>
            </TabsList>
            <TabsContent value="symptom-checker" className="pt-6">
              <SymptomChecker />
            </TabsContent>
            <TabsContent value="medication-reader" className="pt-6">
              <ScheduleReader />
            </TabsContent>
            <TabsContent value="voice-assistant" className="pt-6">
              <VoiceAssistant />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
