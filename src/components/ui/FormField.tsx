import React, { useId } from "react";

interface FormFieldProps {
  label: string;
  name: string;
  type?: "text" | "email" | "tel" | "textarea" | "select";
  placeholder?: string;
  required?: boolean;
  error?: string;
  helperText?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  options?: { value: string; label: string }[];
  rows?: number;
  className?: string;
}

export function FormField({
  label,
  name,
  type = "text",
  placeholder,
  required = false,
  error,
  helperText,
  value,
  onChange,
  options = [],
  rows = 4,
  className = "",
}: FormFieldProps) {
  const generatedId = useId();
  const fieldId = `field-${name}-${generatedId}`;
  const errorId = `error-${name}-${generatedId}`;
  const helperId = `helper-${name}-${generatedId}`;

  const baseInputClasses =
    "w-full rounded-[16px] border bg-white/75 px-4 py-2.5 text-[0.9rem] text-[#0d1220] placeholder:text-[#606d85] transition-colors focus:bg-white focus:border-[#0071e3] focus:outline-none focus:ring-2 focus:ring-[#0071e3]/20 disabled:opacity-50 min-h-[44px]";

  const borderClass = error
    ? "border-[#e11d48] focus:border-[#e11d48] focus:ring-[#e11d48]/20"
    : "border-[#0d1220]/10";

  return (
    <div className={`flex flex-col gap-1.5 min-w-0 ${className}`}>
      <label htmlFor={fieldId} className="text-[0.76rem] font-bold text-[#0d1220]">
        {label} {required && <span className="text-[#e11d48]" aria-hidden="true">*</span>}
      </label>

      {type === "textarea" ? (
        <textarea
          id={fieldId}
          name={name}
          rows={rows}
          placeholder={placeholder}
          required={required}
          value={value}
          onChange={onChange}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : helperText ? helperId : undefined}
          className={`${baseInputClasses} ${borderClass} resize-y`}
        />
      ) : type === "select" ? (
        <select
          id={fieldId}
          name={name}
          required={required}
          value={value}
          onChange={onChange}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : helperText ? helperId : undefined}
          className={`${baseInputClasses} ${borderClass}`}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={fieldId}
          name={name}
          type={type}
          placeholder={placeholder}
          required={required}
          value={value}
          onChange={onChange}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : helperText ? helperId : undefined}
          className={`${baseInputClasses} ${borderClass}`}
        />
      )}

      {error ? (
        <p id={errorId} className="text-[0.76rem] font-semibold text-[#e11d48]" role="alert">
          {error}
        </p>
      ) : helperText ? (
        <p id={helperId} className="text-[0.72rem] text-[#606d85]">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
