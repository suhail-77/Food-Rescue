import { z } from 'zod'

export const userSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters'),
  email: z.string().trim().toLowerCase().email('Invalid email address'),
  role: z.string().trim().min(2, 'Role is required'),
})

export default userSchema
