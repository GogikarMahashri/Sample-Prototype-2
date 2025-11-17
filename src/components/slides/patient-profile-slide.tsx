'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { format } from "date-fns"
import Image from 'next/image';
import { patientData, type Patient } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { CalendarIcon, Save } from 'lucide-react';
import { Calendar } from "@/components/ui/calendar"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"


const profileFormSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  age: z.coerce.number().int().positive({ message: 'Please enter a valid age.' }),
  gender: z.enum(['Male', 'Female', 'Other']),
  bloodGroup: z.enum(['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']),
  diseases: z.string().min(1, { message: "This field can't be empty." }),
  symptoms: z.string().min(1, { message: "This field can't be empty." }),
  contactNumber: z.string().min(10, { message: 'Please enter a valid contact number.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  doctorName: z.string().min(2, { message: "Doctor's name is required." }),
  hospitalName: z.string().min(2, { message: "Hospital's name is required." }),
  lastConsultation: z.date(),
  nextConsultation: z.date(),
});

type ProfileFormValues = z.infer<typeof profileFormSchema>;

export default function PatientProfileSlide() {
    const { toast } = useToast()

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
        ...patientData
    },
    mode: 'onChange',
  });

  function onSubmit(data: ProfileFormValues) {
    toast({
      title: "Profile Updated",
      description: "Patient details have been saved successfully.",
    })
  }

  return (
    <div className="w-full h-full flex items-center justify-center p-4">
      <Card className="w-full max-w-4xl shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-2xl md:text-3xl text-primary-foreground">Patient Profile</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
                <Avatar className="h-24 w-24 border-2 border-primary">
                  <AvatarImage src={patientData.photoUrl} alt={patientData.name} data-ai-hint="elderly person" />
                  <AvatarFallback>{patientData.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 w-full sm:w-auto">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Patient Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Full Name" {...field} className="text-lg"/>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <FormField control={form.control} name="age" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Age</FormLabel>
                        <FormControl><Input type="number" placeholder="Age" {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                )}/>
                <FormField control={form.control} name="gender" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Gender</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger><SelectValue placeholder="Select gender" /></SelectTrigger></FormControl>
                            <SelectContent>
                                <SelectItem value="Male">Male</SelectItem>
                                <SelectItem value="Female">Female</SelectItem>
                                <SelectItem value="Other">Other</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                )}/>
                <FormField control={form.control} name="bloodGroup" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Blood Group</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger><SelectValue placeholder="Select blood group" /></SelectTrigger></FormControl>
                            <SelectContent>
                                {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(group => (
                                    <SelectItem key={group} value={group}>{group}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                )}/>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField control={form.control} name="diseases" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Health Diseases</FormLabel>
                        <FormControl><Textarea placeholder="e.g., Hypertension, Diabetes" {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                )}/>
                <FormField control={form.control} name="symptoms" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Symptoms</FormLabel>
                        <FormControl><Textarea placeholder="e.g., Headache, fatigue" {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                )}/>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <FormField control={form.control} name="contactNumber" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Contact Number</FormLabel>
                        <FormControl><Input placeholder="+1 (555) 123-4567" {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                )}/>
                <FormField control={form.control} name="email" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Email Address</FormLabel>
                        <FormControl><Input type="email" placeholder="patient@example.com" {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                )}/>
              </div>

              <Card className="bg-primary/10">
                <CardHeader><CardTitle className="text-xl">Other Details</CardTitle></CardHeader>
                <CardContent className="space-y-6">
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField control={form.control} name="doctorName" render={({ field }) => (
                            <FormItem><FormLabel>Doctor's Name</FormLabel><FormControl><Input placeholder="Dr. Smith" {...field} /></FormControl><FormMessage /></FormItem>
                        )}/>
                        <FormField control={form.control} name="hospitalName" render={({ field }) => (
                            <FormItem><FormLabel>Hospital Name</FormLabel><FormControl><Input placeholder="General Hospital" {...field} /></FormControl><FormMessage /></FormItem>
                        )}/>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField control={form.control} name="lastConsultation" render={({ field }) => (
                             <FormItem className="flex flex-col"><FormLabel>Last Consultation</FormLabel><Popover><PopoverTrigger asChild><FormControl>
                                <Button variant={"outline"} className={cn("pl-3 text-left font-normal",!field.value && "text-muted-foreground")}>
                                    {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
                                    <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                </Button>
                             </FormControl></PopoverTrigger><PopoverContent className="w-auto p-0" align="start">
                                <Calendar mode="single" selected={field.value} onSelect={field.onChange} initialFocus/>
                             </PopoverContent></Popover><FormMessage /></FormItem>
                        )}/>
                         <FormField control={form.control} name="nextConsultation" render={({ field }) => (
                             <FormItem className="flex flex-col"><FormLabel>Next Consultation</FormLabel><Popover><PopoverTrigger asChild><FormControl>
                                <Button variant={"outline"} className={cn("pl-3 text-left font-normal",!field.value && "text-muted-foreground")}>
                                    {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
                                    <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                </Button>
                             </FormControl></PopoverTrigger><PopoverContent className="w-auto p-0" align="start">
                                <Calendar mode="single" selected={field.value} onSelect={field.onChange} initialFocus/>
                             </PopoverContent></Popover><FormMessage /></FormItem>
                        )}/>
                    </div>
                </CardContent>
              </Card>
              
              <div className="flex justify-end">
                <Button type="submit" size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                    <Save className="mr-2 h-5 w-5"/>
                    Save Changes
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
