import { z } from 'zod';
import { DEPARTMENTS } from '../config/departments.js';

const matches = (pattern, message) => z.string(message).trim().regex(pattern, message);

export const employeeSchema = z
  .object({
    employeeId: z.string().trim().toUpperCase().pipe(matches(/^EMP\d{3,6}$/, 'Use EMP followed by 3 to 6 digits')),
    fullName: matches(/^[\p{L}\p{M} .'-]{3,100}$/u, 'Enter at least 3 letters, without numbers'),
    email: z.string().trim().toLowerCase().max(100).pipe(z.email('Enter a valid email')),
    phone: matches(/^(\+94|0)\d{9}$/, 'Use 0XXXXXXXXX or +94XXXXXXXXX'),
    nic: z.string().trim().toUpperCase().pipe(matches(/^(\d{9}[VX]|\d{12})$/, 'Use 9 digits + V or X, or 12 digits')),
    department: z.enum(Object.keys(DEPARTMENTS), 'Select a department'),
    designation: z.string('Select a designation'),
  })
  .refine((data) => DEPARTMENTS[data.department]?.includes(data.designation), {
    path: ['designation'],
    message: 'Select a designation from this department',
  });
