import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function DoctorsDashboardPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-full bg-background p-4">
       <div className="absolute top-4 left-4">
          <Button asChild variant="outline">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>
        </div>
      <Card className="w-full max-w-4xl shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-2xl md:text-3xl text-primary-foreground">Doctor's Dashboard</CardTitle>
          <CardDescription>
            Welcome, Doctor. Here's an overview of your patients.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-16">
            <p className="text-muted-foreground">Dashboard content coming soon.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
