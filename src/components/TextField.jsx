export default function TextField({
    label,
    name,
    value,
    onChange,
    error,
    placeholder,
    type = "text",
    required = false,
    multiline = false,
  }) {
    const fieldClassName = `w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-purple-500 ${
      error ? "border-red-500" : "border-gray-300"
    }`;
  
    return (
      <div className="mb-5">
        <label htmlFor={name} className="mb-1 block text-sm font-medium">
          {label}
          {required && <span className="text-red-500"> *</span>}
        </label>
  
        {multiline ? (
          <textarea
            id={name}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            rows={4}
            className={fieldClassName}
          />
        ) : (
          <input
            id={name}
            name={name}
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className={fieldClassName}
          />
        )}
  
        {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
      </div>
    );
  }