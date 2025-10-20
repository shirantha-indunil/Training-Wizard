import Link from 'next/link';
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
import { sessions, programs } from '@/lib/data';

export default function SessionsPage() {
  const sortedSessions = [...sessions].sort(
    (a, b) => b.startDateTime.getTime() - a.startDateTime.getTime()
  );

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold font-headline">All Sessions</h1>
      <Card>
        <CardHeader>
          <CardTitle>Session Calendar</CardTitle>
          <CardDescription>
            A complete list of all planned, active, and closed sessions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Program</TableHead>
                <TableHead>Start Date</TableHead>
                <TableHead>Venue</TableHead>
                <TableHead>Trainer</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedSessions.map((session) => {
                const program = programs.find(p => p.id === session.programId);
                return (
                  <TableRow key={session.id}>
                    <TableCell>
                      <Link href={`/sessions/${session.id}`} className="font-medium hover:underline text-primary">
                        {program?.title || 'Unknown Program'}
                      </Link>
                    </TableCell>
                    <TableCell>
                      {session.startDateTime.toLocaleDateString()}
                    </TableCell>
                    <TableCell>{session.venue}</TableCell>
                    <TableCell>{session.trainer}</TableCell>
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
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
