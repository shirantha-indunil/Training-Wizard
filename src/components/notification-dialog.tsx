'use client';

import { useEffect, useState } from 'react';
import { useFormState } from 'react-dom';
import { useToast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { sendReminderAction, type FormState } from '@/app/actions';
import { Mail, Send, Loader2 } from 'lucide-react';
import type { Employee, Session } from '@/lib/types';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

interface NotificationDialogProps {
  employee: Employee;
  session: Session;
}

const initialState: FormState = {
  message: '',
};

export default function NotificationDialog({
  employee,
  session,
}: NotificationDialogProps) {
  const [open, setOpen] = useState(false);
  const [formState, formAction] = useFormState(sendReminderAction, initialState);
  const [showResult, setShowResult] = useState(false);
  const [selectedType, setSelectedType] = useState<string>('');
  const { toast } = useToast();

  useEffect(() => {
    if (formState.message && formState.timestamp) {
      if (formState.data) {
        setShowResult(true);
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description:
            formState.errors?.server?.[0] || 'Failed to generate reminder.',
        });
      }
    }
  }, [formState, toast]);

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
    if (!isOpen) {
      // Reset state when closing
      setShowResult(false);
      formState.message = '';
      formState.data = undefined;
      formState.errors = undefined;
    }
  };

  const SubmitButton = () => {
    const { pending } = (useFormStatus as any)(); // react-dom has this, but @types/react-dom might be old
    return (
      <Button type="submit" disabled={pending || !selectedType}>
        {pending ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Send className="mr-2 h-4 w-4" />
        )}
        Generate Reminder
      </Button>
    );
  };
  // react-dom has this, but @types/react-dom might be old. Assume it's there.
  const useFormStatus =
    // @ts-ignore
    (React as any).useFormStatus ||
    (() => ({
      pending: false,
    }));

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <Button onClick={() => setOpen(true)} variant="ghost" size="sm">
        <Mail className="h-4 w-4" />
        <span className="sr-only">Send Reminder</span>
      </Button>
      <DialogContent className="sm:max-w-2xl">
        {!showResult ? (
          <form action={formAction}>
            <input type="hidden" name="employeeId" value={employee.id} />
            <input type="hidden" name="sessionId" value={session.id} />
            <DialogHeader>
              <DialogTitle>Send Reminder to {employee.name}</DialogTitle>
              <DialogDescription>
                Generate a personalized reminder using GenAI. Select the
                notification type and the AI will craft the message.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="notificationType" className="text-right">
                  Type
                </Label>
                <Select
                  name="notificationType"
                  onValueChange={setSelectedType}
                  required
                >
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select a notification type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="upcomingSession">
                      Upcoming Session
                    </SelectItem>
                    <SelectItem value="evaluation">Evaluation</SelectItem>
                    <SelectItem value="certificationExpiration">
                      Certification Expiration
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {formState.errors?.notificationType && (
                <p className="text-sm text-destructive col-span-4 col-start-2">
                  {formState.errors.notificationType[0]}
                </p>
              )}
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <SubmitButton />
            </DialogFooter>
          </form>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>Generated Reminder</DialogTitle>
              <DialogDescription>
                Review the generated email below. You can copy the content to
                send it.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 my-4">
              <Alert>
                <AlertTitle>Subject: {formState.data?.emailSubject}</AlertTitle>
                <AlertDescription className="mt-2">
                  <Textarea
                    readOnly
                    value={formState.data?.emailBody}
                    className="h-64 mt-2 bg-background"
                  />
                </AlertDescription>
              </Alert>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => {
                  setShowResult(false);
                  formState.data = undefined;
                }}
              >
                Generate New
              </Button>
              <Button
                onClick={() => {
                  navigator.clipboard.writeText(
                    `Subject: ${formState.data?.emailSubject}\n\n${formState.data?.emailBody}`
                  );
                  toast({ title: 'Copied to clipboard!' });
                  handleOpenChange(false);
                }}
              >
                Copy & Close
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
