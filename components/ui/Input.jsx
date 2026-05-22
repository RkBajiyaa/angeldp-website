export default function Input({ 
  label, 
  type = 'text', 
  placeholder, 
  isTextarea = false, 
  rows = 4,
  className = '',
  ...props 
}) {
  const inputStyles = "w-full border border-outline-variant rounded-lg focus:ring-primary focus:border-primary px-md py-sm bg-white text-on-surface outline-none transition-colors";

  return (
    <div className={`flex flex-col gap-xs ${className}`}>
      {label && (
        <label className="text-label-sm text-on-surface-variant">
          {label}
        </label>
      )}
      
      {isTextarea ? (
        <textarea 
          className={inputStyles} 
          placeholder={placeholder} 
          rows={rows}
          {...props}
        />
      ) : (
        <input 
          type={type} 
          className={inputStyles} 
          placeholder={placeholder} 
          {...props}
        />
      )}
    </div>
  );
}