// @/app/actions.ts
'use server';

import {
  generateAndSendReminder,
  type ReminderInput,
  type ReminderOutput,
} from '@/ai/flows/automated-training-notifications';
import { z } from 'zod';
import { employees, programs, sessions } from '@/lib/data';

const sendReminderSchema = z.object({
  employeeId: z.string().min(1, 'Employee ID is required.'),
  sessionId: z.string().min(1, 'Session ID is required.'),
  notificationType: z.enum(
    ['upcomingSession', 'evaluation', 'certificationExpiration'],
    { required_error: 'Notification type is required.' }
  ),
});

export type FormState = {
  message: string;
  data?: ReminderOutput;
  errors?: {
    employeeId?: string[];
    sessionId?: string[];
    notificationType?: string[];
    server?: string[];
  };
  timestamp?: number;
};

export async function sendReminderAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = sendReminderSchema.safeParse({
    employeeId: formData.get('employeeId'),
    sessionId: formData.get('sessionId'),
    notificationType: formData.get('notificationType'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Invalid form data.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { employeeId, sessionId, notificationType } = validatedFields.data;

  const employee = employees.find((e) => e.id === employeeId);
  const session = sessions.find((s) => s.id === sessionId);
  const program = programs.find((p) => p.id === session?.programId);

  if (!employee || !session || !program) {
    return {
      message: 'Could not find required data to generate reminder.',
      errors: {
        server: ['Could not find employee, session, or program details.'],
      },
    };
  }

  const reminderInput: ReminderInput = {
    employeeId: employee.id,
    sessionId: session.id,
    notificationType,
    employeeName: employee.name,
    sessionTitle: program.title,
    sessionDateTime: session.startDateTime.toISOString(),
    venue: session.venue,
    employeeRole: employee.designation,
    joiningInstructions:
      'Please join 5 minutes early. The Zoom link is in the calendar invite.',
    prereads:
      program.category === 'Technical'
        ? 'Review the documentation on React hooks.'
        : 'No pre-reads required.',
  };

  try {
    const result = await generateAndSendReminder(reminderInput);
    return {
      message: 'Reminder generated successfully.',
      data: result,
      timestamp: Date.now(),
    };
  } catch (error) {
    console.error('GenAI Error:', error);
    return {
      message: 'An unexpected error occurred.',
      errors: { server: ['Failed to generate reminder due to a server error.'] },
    };
  }
}
