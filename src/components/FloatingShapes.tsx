export function FloatingShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute top-[15%] left-[10%] w-20 h-20 rounded-full border border-primary/10 animate-float-slow" />
      <div className="absolute top-[60%] right-[15%] w-16 h-16 border border-accent/10 rotate-45 animate-float-medium" />
      <div className="absolute top-[30%] right-[25%] w-3 h-3 rounded-full bg-primary/20 animate-float-fast" />
      <div className="absolute bottom-[20%] left-[20%] w-32 h-32 rounded-full border-2 border-primary/5 animate-float-slow" />
    </div>
  );
}
