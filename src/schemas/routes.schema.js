import { z } from 'zod';

export const routeRegistrationSchema = z.object({
    routeName: z.string().trim().min(1),
    origin: z.string().trim().min(1),
    destination: z.string().trim().min(1)
});

export const routeUpdateSchema = z.object({
    routeName: z.string().trim().min(1).optional(),
    origin: z.string().trim().min(1).optional(),
    destination: z.string().trim().min(1).optional(),
    status: z.enum(['active', 'inactive']).optional()
}).refine(
    (data) => Object.keys(data).length > 0,
    {
        message: 'At least one property must be provided'
    }
);