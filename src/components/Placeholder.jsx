// Si pasas `src` muestra la foto; si no, un hueco marcado para saber qué foto va ahí.
export default function Placeholder({ src, alt = '', label, className = '', children }) {
  return (
    <div className={`relative overflow-hidden border border-line ${src ? '' : 'ph'} ${className}`}>
      {src ? (
        <img src={src} alt={alt} className="h-full w-full object-cover" loading="lazy" />
      ) : (
        <span className="absolute inset-0 flex items-center justify-center p-6 text-center font-mono text-[13px] text-[#5E645C]">
          [{label}]
        </span>
      )}
      {children}
    </div>
  )
}
