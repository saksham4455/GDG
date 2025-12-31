interface InputProps {
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
}

export function Input({
  label,
  type = 'text',
  value,
  onChange,
  placeholder = '',
  required = false,
}: InputProps) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-semibold text-[#4E4034]">
        {label}
        {required && <span className="text-red-600 ml-1">*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="w-full px-4 py-3 rounded-lg border-2 border-[#D9D2C6] bg-white text-[#4E4034] placeholder-[#B7A996] focus:outline-none focus:ring-2 focus:ring-[#8C7864] focus:border-[#8C7864] hover:border-[#B7A996] transition-all duration-200 shadow-sm hover:shadow-md"
        aria-required={required}
        aria-label={label}
      />
    </div>
  );
}
