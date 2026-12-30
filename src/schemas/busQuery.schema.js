import { z } from 'zod'

export const busQuerySchema = z.object({
    status: z.enum(['active', 'inactive']).optional(),
    query_id: z.coerce.number().int().positive().optional(),
    capacity: z.coerce.number().int().positive().optional(),
    sortBy: z.enum(['capacity', 'route_id', 'bus_id']).optional(),
    order: z.enum(['asc', 'desc']).optional(),
    page: z.coerce.number().int().positive().default(1),
    limit: z.coerce.number().int().positive().max(100).default(10)
}).strict()