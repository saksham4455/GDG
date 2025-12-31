interface CheckboxProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  description?: string;
}

export function Checkbox({ label, checked, onChange, description }: CheckboxProps) {
  return (
    <label className="flex items-start gap-3 cursor-pointer group">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-1 w-5 h-5 rounded border-[#B7A996] text-[#8C7864] focus:ring-2 focus:ring-[#B7A996] focus:ring-offset-0 cursor-pointer"
        aria-label={label}
        aria-checked={checked}
      />
      <div className="flex-1">
        <div className="text-[#4E4034] font-medium group-hover:text-[#8C7864]">
          {label}
        </div>
        {description && (
          <div className="text-sm text-[#8C7864] mt-1">{description}</div>
        )}
      </div>
    </label>
  );
}
