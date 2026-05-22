export default function Button({ 
  children, 
  variant = 'primary', 
  className = '', 
  icon, 
  ...props 
}) {
  const baseStyles = "inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-label-md transition-all active:scale-95 cursor-pointer";
  
  const variants = {
    primary: "bg-primary text-on-primary hover:bg-primary-container shadow-sm hover:shadow-md",
    secondary: "bg-secondary-container text-on-secondary-container hover:brightness-95 shadow-sm hover:shadow-md",
    ghost: "border border-outline-variant bg-transparent text-on-surface hover:bg-surface-container-low"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
      {icon && <span className="material-symbols-outlined text-[20px]">{icon}</span>}
    </button>
  );
}