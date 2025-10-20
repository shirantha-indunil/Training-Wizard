import { notFound } from 'next/navigation';
import Link from 'next/link';
import { programs, sessions } from '@/lib/data';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, CalendarPlus } from 'lucide-react';

export default function ProgramDetailPage({
  params,
}: {
  params: { programId: string };
}) {
  const program = programs.find((p) => p.id === params.programId);
  if (!program) {
    notFound();
  }

  const programSessions = sessions.filter(
    (s) => s.programId === program.id
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" asChild>
          <Link href="/programs">
            <ArrowLeft className="h-4 w-4" />
            <span className="sr-only">Back</span>
          </Link>
        </Button>
        <h1 className="text-3xl font-bold font-headline">{program.title}</h1>
        <Badge variant="secondary" className="ml-auto">{program.category}</Badge>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Program Details</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <div>
            <h3 className="font-semibold">Objectives</h3>
            <p className="text-muted-foreground">{program.objectives}</p>
          </div>
          <div>
            <h3 className="font-semibold">Target Audience</h3>
            <p className="text-muted-foreground">{program.targetAudience}</p>
          </div>
          <div>
            <h3 className="font-semibold">Delivery Type</h3>
            <p className="text-muted-foreground">{program.deliveryType}</p>
          </div>
          <div>
            <h3 className="font-semibold">Duration</h3>
            <p className="text-muted-foreground">{program.durationHours} hours</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Scheduled Sessions</CardTitle>
            <CardDescription>
              Upcoming and past sessions for this program.
            </CardDescription>
          </div>
          <Button>
            <CalendarPlus className="mr-2 h-4 w-4" />
            Schedule Session
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Start Date</TableHead>
                <TableHead>Venue</TableHead>
                <TableHead>Trainer</TableHead>
                <TableHead>Capacity</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {programSessions.map((session) => (
                <TableRow key={session.id}>
                  <TableCell>
                    <Link href={`/sessions/${session.id}`} className="font-medium hover:underline text-primary">
                      {session.startDateTime.toLocaleDateString()}
                    </Link>
                  </TableCell>
                  <TableCell>{session.venue}</TableCell>
                  <TableCell>{session.trainer}</TableCell>
                  <TableCell>{session.capacity}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        session.status === 'Published'
                          ? 'default'
                          : 'secondary'
                      }
                    >
                      {session.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
              {programSessions.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center">
                    No sessions scheduled for this program yet.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
