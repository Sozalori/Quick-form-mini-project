export default function RadioGroup({
    label,
    name,
    options,
    value,
    onChange,
    error,
    required = false,
  }) {
    return (
      <fieldset className="mb-5">
        <legend className="mb-2 text-sm font-medium">
          {label}
          {required && <span className="text-red-500"> *</span>}
        </legend>
  
        {options.map((option) => (
          <label
            key={option.value}
            className="flex cursor-pointer items-start gap-3 py-2"
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={onChange}
              className="mt-1"
            />
            <span>
              <span className="block text-sm">{option.label}</span>
              <span className="block text-xs text-gray-500">
                {option.description}
              </span>
            </span>
          </label>
        ))}
  
        {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
      </fieldset>
    );
  }