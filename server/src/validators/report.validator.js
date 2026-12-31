import { z } from 'zod';

export const monthlyReportSchema = z.object({
  employeeId: z.string().regex(/^[a-f0-9]{24}$/i, 'Select an employee'),
  month: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Select a month'),
});
