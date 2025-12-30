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
        className="mt-1 w-5 h-5 rounded border-slate-300 text-slate-700 focus:ring-2 focus:ring-slate-400 focus:ring-offset-0 cursor-pointer"
      />
      <div className="flex-1">
        <div className="text-slate-800 font-medium group-hover:text-slate-900">
          {label}
        </div>
        {description && (
          <div className="text-sm text-slate-600 mt-1">{description}</div>
        )}
      </div>
    </label>
  );
}
