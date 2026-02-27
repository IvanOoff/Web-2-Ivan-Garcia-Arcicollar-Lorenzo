import { z } from 'zod';

export const trackSchema = z.object({
  body: z.object({
    title: z.string().min(3, 'Título mínimo 3 caracteres'),
    artist: z.string().min(2, 'Artista mínimo 2 caracteres'),
    genre: z.string().optional(),
    duration: z.number().positive('Duración debe ser positiva'),
    audioUrl: z.string().url('URL inválida')
  })
});
