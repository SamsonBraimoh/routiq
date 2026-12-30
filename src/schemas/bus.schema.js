import { z } from 'zod'

const busRegistrationSchema = z.object({
plateNumber: z.string().min(1),
capacity: z.number().positive(),
route: z.string(),
status: z.enum(['active', 'inactive'])
})

export default busRegistrationSchema

export const updateSchema = busRegistrationSchema.partial().refine(data => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update'
});