import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { sessions, programs, enrollments, employees } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, UserPlus, FileUp } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import NotificationDialog from '@/components/notification-dialog';

export default function SessionDetailPage({
  params,
}: {
  params: { sessionId: string };
}) {
  const session = sessions.find((s) => s.id === params.sessionId);
  if (!session) {
    notFound();
  }

  const program = programs.find((p) => p.id === session.programId);
  const sessionEnrollments = enrollments.filter(
    (e) => e.sessionId === session.id
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" asChild>
          <Link href={`/programs/${program?.id || ''}`}>
            <ArrowLeft className="h-4 w-4" />
            <span className="sr-only">Back</span>
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold font-headline">
            {program?.title || 'Session'}
          </h1>
          <p className="text-muted-foreground">
            {session.startDateTime.toLocaleDateString()} at{' '}
            {session.startDateTime.toLocaleTimeString()}
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Session Details</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-3">
          <div>
            <h3 className="font-semibold">Trainer</h3>
            <p className="text-muted-foreground">{session.trainer}</p>
          </div>
          <div>
            <h3 className="font-semibold">Venue</h3>
            <p className="text-muted-foreground">{session.venue}</p>
          </div>
          <div>
            <h3 className="font-semibold">Status</h3>
            <p className="text-muted-foreground">
              <Badge variant="secondary">{session.status}</Badge>
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Enrollments & Attendance</CardTitle>
            <CardDescription>
              Manage participants and track attendance for this session.
            </CardDescription>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <FileUp className="mr-2 h-4 w-4" />
              Import
            </Button>
            <Button>
              <UserPlus className="mr-2 h-4 w-4" />
              Add Participant
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Participant</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Enrollment Status</TableHead>
                <TableHead>Attendance</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sessionEnrollments.map((enrollment) => {
                const employee = employees.find(
                  (emp) => emp.id === enrollment.employeeId
                );
                if (!employee) return null;

                const avatar = PlaceHolderImages.find(
                  (img) => img.id === employee.avatar
                );

                return (
                  <TableRow key={enrollment.employeeId}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarImage
                            src={avatar?.imageUrl}
                            alt={employee.name}
                            data-ai-hint={avatar?.imageHint}
                          />
                          <AvatarFallback>
                            {employee.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        {employee.name}
                      </div>
                    </TableCell>
                    <TableCell>{employee.email}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          enrollment.status === 'Enrolled'
                            ? 'default'
                            : enrollment.status === 'Completed'
                            ? 'outline'
                            : 'destructive'
                        }
                        className={enrollment.status === 'Completed' ? "border-green-500 text-green-500" : ""}
                      >
                        {enrollment.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Select defaultValue={enrollment.attendance || 'unmarked'}>
                        <SelectTrigger className="w-32">
                          <SelectValue placeholder="Mark..." />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="unmarked">Unmarked</SelectItem>
                          <SelectItem value="Present">Present</SelectItem>
                          <SelectItem value="Absent">Absent</SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell className="text-right">
                      <NotificationDialog employee={employee} session={session} />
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
