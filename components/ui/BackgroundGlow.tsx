export function BackgroundGlow() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Top right subtle ambient glow */}
      <div className="absolute -top-40 -right-40 w-96 md:w-[600px] h-96 md:h-[600px] bg-indigo-600/10 rounded-full blur-[140px] transform-gpu" />
      
      {/* Center left subtle ambient glow */}
      <div className="absolute top-1/3 -left-48 w-80 md:w-[500px] h-80 md:h-[500px] bg-violet-600/8 rounded-full blur-[130px] transform-gpu" />
      
      {/* Bottom right cyan accent glow */}
      <div className="absolute bottom-1/4 -right-20 w-80 md:w-[450px] h-80 md:h-[450px] bg-sky-500/8 rounded-full blur-[130px] transform-gpu" />

      {/* Grid overlay */}
      <div className="absolute inset-0 subtle-grid opacity-30 mask-radial" />
    </div>
  );
}
