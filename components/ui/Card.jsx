export default function Card({ 
  children, 
  className = '', 
  hover = true 
}) {
  return (
    <div className={`
      bg-white border border-outline-variant rounded-xl p-lg
      ${hover ? 'hover:shadow-md transition-shadow' : 'shadow-sm'}
      ${className}
    `}>
      {children}
    </div>
  );
}