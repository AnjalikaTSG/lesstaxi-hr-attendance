import { z } from 'zod';

const text = (label) => z.string().trim().min(1, `${label} is required`).max(100);

export const employeeSchema = z.object({
  employeeId: text('Employee ID'),
  fullName: text('Full name'),
  email: z.string().trim().toLowerCase().pipe(z.email('Enter a valid email')),
  phone: z.string().trim().regex(/^\+?[0-9\s-]{7,15}$/, 'Enter a valid phone number'),
  department: text('Department'),
  designation: text('Designation'),
});
