'use server';

/**
 * @fileOverview Automated training notification flow to generate and send personalized email reminders.
 *
 * - generateAndSendReminder - A function that generates and sends personalized email reminders.
 * - ReminderInput - The input type for the generateAndSendReminder function.
 * - ReminderOutput - The return type for the generateAndSendReminder function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ReminderInputSchema = z.object({
  employeeId: z.string().describe('The ID of the employee receiving the reminder.'),
  sessionId: z.string().describe('The ID of the training session.'),
  notificationType: z.enum(['upcomingSession', 'evaluation', 'certificationExpiration']).describe('The type of notification to send.'),
  employeeName: z.string().describe('The name of the employee.'),
  sessionTitle: z.string().describe('The title of the training session.'),
  sessionDateTime: z.string().describe('The date and time of the training session (ISO format).'),
  venue: z.string().optional().describe('The venue of the training session.'),
  evaluationType: z.string().optional().describe('Type of evaluation (e.g., Level 1, Level 3).'),
  expirationDate: z.string().optional().describe('The expiration date of the certification (ISO format).'),
  joiningInstructions: z.string().optional().describe('Joining instructions for the session.'),
  prereads: z.string().optional().describe('Required pre-reads for the session.'),
  employeeRole: z.string().describe('The role of the employee.'),
});

export type ReminderInput = z.infer<typeof ReminderInputSchema>;

const ReminderOutputSchema = z.object({
  emailSubject: z.string().describe('The subject of the email reminder.'),
  emailBody: z.string().describe('The body of the email reminder.'),
});

export type ReminderOutput = z.infer<typeof ReminderOutputSchema>;

export async function generateAndSendReminder(input: ReminderInput): Promise<ReminderOutput> {
  return generateAndSendReminderFlow(input);
}

const prompt = ai.definePrompt({
  name: 'automatedTrainingNotificationsPrompt',
  input: {schema: ReminderInputSchema},
  output: {schema: ReminderOutputSchema},
  prompt: `You are an AI assistant specialized in generating personalized email reminders for training sessions, evaluations, and certification expirations.

  Based on the information provided, generate an email subject and body that is clear, concise, and professional.

  Include relevant details such as session title, date, time, venue (if available), and any specific instructions or links.

  Tailor the content to the notification type (upcoming session, evaluation, or certification expiration) and the employee's role.

  Here's the information:
  Employee ID: {{{employeeId}}}
  Session ID: {{{sessionId}}}
  Notification Type: {{{notificationType}}}
  Employee Name: {{{employeeName}}}
  Session Title: {{{sessionTitle}}}
  Session Date/Time: {{{sessionDateTime}}}
  Venue: {{{venue}}}
  Evaluation Type: {{{evaluationType}}}
  Expiration Date: {{{expirationDate}}}
  Employee Role: {{{employeeRole}}}

  Based on the employee role and training type include the following information if available:
  Joining Instructions: {{{joiningInstructions}}}
  Pre-reads: {{{prereads}}}

  Ensure that the email is engaging and motivates the employee to take the necessary action (attend the session, complete the evaluation, or renew the certification).

  Subject: (Generated email subject)
  Body: (Generated email body)
  `,
});

const generateAndSendReminderFlow = ai.defineFlow(
  {
    name: 'generateAndSendReminderFlow',
    inputSchema: ReminderInputSchema,
    outputSchema: ReminderOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
