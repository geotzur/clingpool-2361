export function GradientBackground() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full opacity-30 blur-[120px] bg-primary" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full opacity-20 blur-[100px] bg-accent" />
      <div className="absolute top-[40%] left-[50%] w-[40%] h-[40%] rounded-full opacity-15 blur-[80px] bg-primary/60" />
    </div>
  );
}
