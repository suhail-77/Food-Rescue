import { z } from 'zod'

export const taskSchema = z.object({
  title: z.string().trim().min(2, 'Title must be at least 2 characters'),
  description: z.string().trim().optional(),
  status: z.enum(['Pending', 'In Progress', 'Completed']),
  userId: z.string().min(1, 'Please select a user'),
})

export default taskSchema
