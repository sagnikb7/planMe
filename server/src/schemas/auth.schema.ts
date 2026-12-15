import { z } from 'zod';
import { isStrongPassword, passwordPolicyMessage } from '../utils/password-policy';

export const registerSchema = z.object({
  name: z.string().trim().min(2),
  email: z.string().trim().toLowerCase().email(),
  password: z.string().refine(isStrongPassword, passwordPolicyMessage),
});

export const forgotPasswordSchema = z.object({
  email: z.string().trim().toLowerCase().email(),
});

export const resetPasswordSchema = z.object({
  token: z.string().min(32),
  password: z.string().refine(isStrongPassword, passwordPolicyMessage),
});

export const updateNameSchema = z.object({
  name: z.string().trim().min(2),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1),
  newPassword: z.string().refine(isStrongPassword, passwordPolicyMessage),
});

type RegisterInput = z.infer<typeof registerSchema>;
type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
type UpdateNameInput = z.infer<typeof updateNameSchema>;
type ChangePasswordInput = z.infer<typeof changePasswordSchema>;
