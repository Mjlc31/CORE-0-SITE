import { InputHTMLAttributes } from 'react';

export const fieldClass =
  'w-full h-14 rounded-[10px] border border-hairline bg-obsidian px-4 text-bone placeholder:text-faint disabled:opacity-50';

// Pelo menos DDD + número; aceita espaços, parênteses e hífen.
export const WHATSAPP_PATTERN = '(\\D*\\d){10,13}\\D*';

export function Field({ label, name, ...props }: { label: string; name: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-ash mb-2">{label}</label>
      <input id={name} name={name} className={fieldClass} {...props} />
    </div>
  );
}
