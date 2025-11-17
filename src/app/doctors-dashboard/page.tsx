'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { ArrowLeft, PlusCircle, QrCode, Trash2, Calendar as CalendarIcon, Pill, Image as ImageIcon } from "lucide-react";
import Link from "next/link";
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

type Medication = {
  name: string;
  type: string;
  pillShape: string;
  dosage: string;
  frequency: string;
  imageUrl: string;
};

export default function DoctorsDashboardPage() {
  const [patientName, setPatientName] = useState('');
  const [gender, setGender] = useState('');
  const [age, setAge] = useState('');
  const [bloodGroup, setBloodGroup] = useState('');
  const [healthIssue, setHealthIssue] = useState('');
  const [doctorName, setDoctorName] = useState('');
  const [hospitalName, setHospitalName] = useState('');
  const [medications, setMedications] = useState<Medication[]>([{ name: '', type: 'Pill', pillShape: 'Circle', dosage: '', frequency: '', imageUrl: '' }]);
  const [nextConsultationDate, setNextConsultationDate] = useState<Date | undefined>();
  const [qrCodeValue, setQrCodeValue] = useState<string | null>(null);

  const handleAddMedication = () => {
    setMedications([...medications, { name: '', type: 'Pill', pillShape: 'Circle', dosage: '', frequency: '', imageUrl: '' }]);
  };

  const handleRemoveMedication = (index: number) => {
    const newMedications = medications.filter((_, i) => i !== index);
    setMedications(newMedications);
  };

  const handleMedicationChange = (index: number, field: keyof Medication, value: string) => {
    const newMedications = [...medications];
    newMedications[index][field] = value;
    setMedications(newMedications);
  };
  
  const handleGenerateQrCode = () => {
    const formData = {
        patientName,
        gender,
        age,
        bloodGroup,
        healthIssue,
        doctorName,
        hospitalName,
        medications,
        nextConsultationDate: nextConsultationDate ? format(nextConsultationDate, 'PPP') : '',
    };
    // For now, we'll just stringify the data. In a real app, you'd likely want a more structured format.
    const qrString = JSON.stringify(formData);
    setQrCodeValue(qrString);
    
    // In a real application, you would use a library to generate a QR code image from `qrString`
    // For this prototype, we'll just display a placeholder icon.
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-full bg-background p-4 sm:p-6 md:p-8">
       <div className="w-full max-w-5xl">
            <div className="mb-4">
                <Button asChild variant="outline">
                    <Link href="/">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Home
                    </Link>
                </Button>
            </div>
            <header className="mb-6">
                <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground">Physician Portal</h1>
                <p className="text-muted-foreground mt-1">Create a new treatment plan for your patient. A QR code will be generated upon submission for the patient to scan.</p>
            </header>

            <Card className="w-full shadow-lg">
                <CardHeader>
                    <CardTitle className="text-2xl font-semibold">New Treatment Plan</CardTitle>
                    <CardDescription>All fields are required to generate the QR code.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                    {/* Patient Details */}
                    <div className="space-y-4">
                        <h3 className="font-medium text-lg text-primary-foreground">Patient Details</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="patient-name">Patient Name</Label>
                                <Input id="patient-name" placeholder="e.g., Jane Doe" value={patientName} onChange={(e) => setPatientName(e.target.value)} />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="gender">Gender</Label>
                                    <Select value={gender} onValueChange={setGender}>
                                        <SelectTrigger id="gender"><SelectValue placeholder="Select..." /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="male">Male</SelectItem>
                                            <SelectItem value="female">Female</SelectItem>
                                            <SelectItem value="other">Other</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="age">Age</Label>
                                    <Input id="age" type="number" placeholder="e.g., 45" value={age} onChange={(e) => setAge(e.target.value)} />
                                </div>
                            </div>
                        </div>
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                             <div className="space-y-2">
                                <Label htmlFor="blood-group">Blood Group</Label>
                                <Input id="blood-group" placeholder="e.g., O+" value={bloodGroup} onChange={(e) => setBloodGroup(e.target.value)} />
                            </div>
                         </div>
                        <div className="space-y-2">
                            <Label htmlFor="health-issue">Health Issue</Label>
                            <Textarea id="health-issue" placeholder="e.g., Hypertension, Type 2 Diabetes" value={healthIssue} onChange={(e) => setHealthIssue(e.target.value)} />
                        </div>
                    </div>

                    {/* Doctor's Details */}
                    <div className="space-y-4">
                        <h3 className="font-medium text-lg text-primary-foreground">Doctor's Details</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="doctor-name">Doctor's Name</Label>
                                <Input id="doctor-name" placeholder="e.g., Dr. John Smith" value={doctorName} onChange={(e) => setDoctorName(e.target.value)} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="hospital-name">Hospital Name</Label>
                                <Input id="hospital-name" placeholder="e.g., General Hospital" value={hospitalName} onChange={(e) => setHospitalName(e.target.value)} />
                            </div>
                        </div>
                    </div>
                    
                    {/* Medications */}
                    <div className="space-y-4">
                        <h3 className="font-medium text-lg text-primary-foreground">Medications</h3>
                        {medications.map((med, index) => (
                            <Card key={index} className="p-4 relative">
                                <CardHeader className="p-2">
                                    <CardTitle className="text-lg">Medication #{index + 1}</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4 p-2">
                                    <Button variant="ghost" size="icon" onClick={() => handleRemoveMedication(index)} className="absolute top-4 right-4" disabled={medications.length === 1}>
                                        <Trash2 className="h-5 w-5 text-destructive" />
                                    </Button>
                                    <div className="space-y-2">
                                        <Label htmlFor={`med-name-${index}`}>Name</Label>
                                        <Input id={`med-name-${index}`} placeholder="e.g., Lisinopril" value={med.name} onChange={(e) => handleMedicationChange(index, 'name', e.target.value)} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor={`med-type-${index}`}>Type</Label>
                                        <Select value={med.type} onValueChange={(value) => handleMedicationChange(index, 'type', value)}>
                                            <SelectTrigger id={`med-type-${index}`}><div className="flex items-center gap-2"><Pill />{med.type}</div></SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="Pill">Pill</SelectItem>
                                                <SelectItem value="Syrup">Syrup</SelectItem>
                                                <SelectItem value="Injection">Injection</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Pill Shape</Label>
                                        <RadioGroup value={med.pillShape} onValueChange={(value) => handleMedicationChange(index, 'pillShape', value)} className="flex gap-4">
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem value="Circle" id={`shape-circle-${index}`} />
                                                <Label htmlFor={`shape-circle-${index}`}>Circle</Label>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem value="Oval" id={`shape-oval-${index}`} />
                                                <Label htmlFor={`shape-oval-${index}`}>Oval</Label>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem value="Diamond" id={`shape-diamond-${index}`} />
                                                <Label htmlFor={`shape-diamond-${index}`}>Diamond</Label>
                                            </div>
                                        </RadioGroup>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor={`med-dosage-${index}`}>Dosage</Label>
                                        <Input id={`med-dosage-${index}`} placeholder="e.g., 10mg Tablet" value={med.dosage} onChange={(e) => handleMedicationChange(index, 'dosage', e.target.value)} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor={`med-frequency-${index}`}>Frequency & Instructions</Label>
                                        <Input id={`med-frequency-${index}`} placeholder="e.g., Once daily with breakfast" value={med.frequency} onChange={(e) => handleMedicationChange(index, 'frequency', e.target.value)} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor={`med-image-${index}`}>Image URL (Optional)</Label>
                                        <div className="flex items-center gap-2">
                                            <Input id={`med-image-${index}`} placeholder="https://example.com/image.png" value={med.imageUrl} onChange={(e) => handleMedicationChange(index, 'imageUrl', e.target.value)} />
                                            <Button variant="outline" size="icon">
                                                <ImageIcon className="h-5 w-5" />
                                                <span className="sr-only">Open Gallery</span>
                                            </Button>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                        <Button variant="outline" onClick={handleAddMedication}><PlusCircle className="mr-2 h-4 w-4" /> Add Medication</Button>
                    </div>

                    {/* Next Consultation Date */}
                    <div className="space-y-2">
                        <Label htmlFor="next-consultation">Next Consultation Date</Label>
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button id="next-consultation" variant={"outline"} className={cn("w-full justify-start text-left font-normal", !nextConsultationDate && "text-muted-foreground")}>
                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                    {nextConsultationDate ? format(nextConsultationDate, "PPP") : <span>Pick a date</span>}
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                                <Calendar mode="single" selected={nextConsultationDate} onSelect={setNextConsultationDate} initialFocus />
                            </PopoverContent>
                        </Popover>
                    </div>

                    <div className="flex flex-col items-center gap-6 pt-4">
                        <Button size="lg" onClick={handleGenerateQrCode}>
                            <QrCode className="mr-2 h-5 w-5" /> Generate QR Code
                        </Button>

                        {qrCodeValue && (
                            <div className="p-4 bg-white rounded-lg shadow-inner">
                                <QrCode className="w-32 h-32 text-black" />
                                {/* In a real app, you would render the QR code image here. 
                                    Example: <Image src={generatedQrCodeUrl} alt="Treatment Plan QR Code" width={128} height={128} /> 
                                */}
                            </div>
                        )}
                    </div>

                </CardContent>
            </Card>
       </div>
    </div>
  );
}

    