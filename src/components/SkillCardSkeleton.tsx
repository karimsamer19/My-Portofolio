function SkillCardSkeleton() {
  return (
    <div className="bg-card flex items-center p-6 rounded-lg shadow-xs animate-pulse">
      <div className="text-left flex gap-3 items-center w-full">
        <div className="h-10 w-10 rounded-md bg-foreground/10 shrink-0" />
        <div className="h-5 w-24 rounded bg-foreground/10" />
      </div>
    </div>
  );
}

export default SkillCardSkeleton;
