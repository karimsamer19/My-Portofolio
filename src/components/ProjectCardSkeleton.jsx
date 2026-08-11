function ProjectCardSkeleton() {
  return (
    <div className="bg-card rounded-lg overflow-hidden shadow-xs animate-pulse">
      <div className="h-48 bg-foreground/10" />
      <div className="p-6">
        <div className="flex gap-2 mb-3">
          <div className="h-5 w-14 rounded-full bg-foreground/10" />
          <div className="h-5 w-14 rounded-full bg-foreground/10" />
          <div className="h-5 w-10 rounded-full bg-foreground/10" />
        </div>
        <div className="h-6 w-3/4 rounded bg-foreground/10 mb-3" />
        <div className="h-4 w-full rounded bg-foreground/10 mb-2" />
        <div className="h-4 w-2/3 rounded bg-foreground/10 mb-4" />
        <div className="flex gap-3">
          <div className="h-5 w-5 rounded bg-foreground/10" />
          <div className="h-5 w-5 rounded bg-foreground/10" />
        </div>
      </div>
    </div>
  );
}

export default ProjectCardSkeleton;
