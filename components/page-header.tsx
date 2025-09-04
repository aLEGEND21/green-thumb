interface PageHeaderProps {
  title: string;
  description: string;
}

export default function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <div className="w-full h-48 bg-secondary flex px-30">
      <div className="flex items-center gap-6">
        <h1 className="text-8xl font-light text-foreground">{title}</h1>
        <div className="w-px h-16 bg-muted-foreground"></div>
        <p className="text-xl max-w-md pt-8">{description}</p>
      </div>
    </div>
  );
}
