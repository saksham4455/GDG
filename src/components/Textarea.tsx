interface TextareaProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
}

export function Textarea({
  label,
  value,
  onChange,
  placeholder = '',
  rows = 4,
}: TextareaProps) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-semibold text-[#4E4034]">
        {label}
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="w-full px-4 py-3 rounded-lg border-2 border-[#D9D2C6] bg-white text-[#4E4034] placeholder-[#B7A996] focus:outline-none focus:ring-2 focus:ring-[#8C7864] focus:border-[#8C7864] hover:border-[#B7A996] transition-all duration-200 resize-none scrollbar-custom shadow-sm hover:shadow-md"
        aria-label={label}
      />
    </div>
  );
}
