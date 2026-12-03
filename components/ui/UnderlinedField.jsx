'use client';

import { cn } from '@/lib/cn';

/**
 * Accessible underlined form control supporting input, select, and textarea.
 */
export function UnderlinedField({
  id,
  name,
  label,
  as = 'input',
  type = 'text',
  placeholder,
  autoComplete,
  spellCheck,
  required = false,
  rows = 3,
  options = [],
  value,
  onChange,
  error,
  className,
}) {
  const baseControlClasses = cn(
    'w-full bg-transparent text-white pt-1.5 pb-1 text-base focus:outline-none placeholder:text-white/35',
    as === 'textarea' && 'resize-none',
    as === 'select' && 'cursor-pointer [color-scheme:dark] bg-[#10141C]/80 rounded-md px-2 py-2',
    className,
  );

  return (
    <div className="relative border-b border-white/15 pb-2 group">
      <label
        htmlFor={id}
        className="block text-xs uppercase tracking-widest text-[#7CC4FA] font-bold mb-1"
      >
        {label}
        {required && <span className="text-sky-300 ml-1" aria-hidden="true">*</span>}
      </label>

      {as === 'textarea' ? (
        <textarea
          id={id}
          name={name}
          rows={rows}
          placeholder={placeholder}
          required={required}
          value={value}
          onChange={onChange}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={baseControlClasses}
        />
      ) : as === 'select' ? (
        <select
          id={id}
          name={name}
          required={required}
          value={value}
          onChange={onChange}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={baseControlClasses}
        >
          <option value="" disabled className="bg-[#111827] text-slate-400">
            {placeholder || 'Select an option…'}
          </option>
          {options.map((opt) => (
            <option key={opt} value={opt} className="bg-[#111827] text-white">
              {opt}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          placeholder={placeholder}
          autoComplete={autoComplete}
          spellCheck={spellCheck}
          required={required}
          value={value}
          onChange={onChange}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={baseControlClasses}
        />
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[2px] bg-[#5CAEE0] w-0 group-focus-within:w-full transition-[width] duration-300"
      />

      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-rose-300">
          {error}
        </p>
      )}
    </div>
  );
}
