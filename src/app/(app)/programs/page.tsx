import Link from 'next/link';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { programs } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { PlusCircle, Clock, Users } from 'lucide-react';

export default function ProgramsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold font-headline">Training Programs</h1>
        <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
          <PlusCircle className="mr-2 h-4 w-4" />
          Create Program
        </Button>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {programs.map((program) => (
          <Link href={`/programs/${program.id}`} key={program.id}>
            <Card className="h-full transition-all hover:shadow-lg hover:-translate-y-1">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="font-headline text-xl leading-tight">
                    {program.title}
                  </CardTitle>
                  <Badge variant="outline">{program.category}</Badge>
                </div>
                <CardDescription>{program.objectives}</CardDescription>
              </CardHeader>
              <CardContent className="flex items-center justify-between text-sm text-muted-foreground">
                <div className="flex items-center">
                  <Clock className="mr-1 h-4 w-4" />
                  {program.durationHours} hours
                </div>
                <div className="flex items-center">
                  <Users className="mr-1 h-4 w-4" />
                  {program.targetAudience}
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
