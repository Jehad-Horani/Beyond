import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

interface FieldWrapperProps {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
}

export function FormField({ id, label, required, error, hint, children }: FieldWrapperProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-[#071B46]">
        {label}
        {required && (
          <span className="ml-1 text-[#B45309]" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {hint && !error && <p className="text-xs text-[#4B5563]">{hint}</p>}
      {error && (
        <p role="alert" className="flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

const INPUT_BASE =
  'w-full rounded-sm border bg-white px-4 py-3 text-sm text-[#071B46] placeholder:text-[#4B5563]/60 transition-colors focus:outline-none focus:border-[#071B46] focus:ring-2 focus:ring-[#F9C52B]/60';

export function TextInput({
  hasError,
  className = '',
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { hasError?: boolean }) {
  return (
    <input
      {...props}
      aria-invalid={hasError || undefined}
      className={`${INPUT_BASE} ${
        hasError ? 'border-[#B91C1C]' : 'border-[#071B46]/20 hover:border-[#071B46]/40'
      } ${className}`}
    />
  );
}

export function SelectInput({
  hasError,
  className = '',
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement> & { hasError?: boolean }) {
  return (
    <select
      {...props}
      aria-invalid={hasError || undefined}
      className={`${INPUT_BASE} ${
        hasError ? 'border-[#B91C1C]' : 'border-[#071B46]/20 hover:border-[#071B46]/40'
      } ${className}`}
    >
      {children}
    </select>
  );
}

export function TextArea({
  hasError,
  className = '',
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & { hasError?: boolean }) {
  return (
    <textarea
      {...props}
      aria-invalid={hasError || undefined}
      className={`${INPUT_BASE} min-h-[120px] resize-y ${
        hasError ? 'border-[#B91C1C]' : 'border-[#071B46]/20 hover:border-[#071B46]/40'
      } ${className}`}
    />
  );
}

interface SubmissionFeedbackProps {
  status: 'idle' | 'success' | 'error';
  message: string;
  referenceId?: string;
}

export function SubmissionFeedback({ status, message, referenceId }: SubmissionFeedbackProps) {
  if (status === 'idle' || !message) return null;

  if (status === 'success') {
    return (
      <div
        role="status"
        className="rounded-sm border border-[#071B46]/15 bg-[#F7F7F4] p-5 text-[#071B46]"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#071B46]" aria-hidden="true" />
          <div>
            <p className="font-display text-base font-bold text-[#071B46]">Submission Confirmed</p>
            <p className="mt-1 text-sm text-[#4B5563]">{message}</p>
            {referenceId && (
              <p className="mt-2 text-xs font-semibold text-[#071B46] tabular-nums">
                Reference ID: {referenceId}
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      role="alert"
      className="rounded-sm border border-[#B91C1C]/30 bg-[#FEF2F2] p-4 text-[#991B1B]"
    >
      <div className="flex items-start gap-3">
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
        <p className="text-sm font-medium">{message}</p>
      </div>
    </div>
  );
}
