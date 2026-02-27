import { z } from 'zod';

export const userSchema = z.object({
  body: z.object({
    name: z.string().min(3, 'Nombre mínimo 3 caracteres'),
    email: z.string().email('Email inválido'),
    password: z.string().min(6, 'Password mínimo 6 caracteres')
  })
});
