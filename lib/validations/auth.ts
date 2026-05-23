import { z } from 'zod'

export const loginSchema = z.object({
  email: z.string().email('Masukkan email yang valid.'),
  password: z.string().min(6, 'Password minimal 6 karakter.')
})

export const registerSchema = loginSchema.extend({
  name: z.string().min(2, 'Nama minimal 2 karakter.')
})

export const resetPasswordSchema = z.object({
  email: z.string().email('Masukkan email yang valid.')
})

export type LoginInput = z.infer<typeof loginSchema>
export type RegisterInput = z.infer<typeof registerSchema>
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>
