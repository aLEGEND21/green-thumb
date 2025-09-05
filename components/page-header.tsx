interface PageHeaderProps {
  title: string;
  description: string;
}

export default function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <div className="bg-secondary flex h-32 w-full px-4 py-6 md:h-48 md:px-30 md:py-0">
      <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:gap-6">
        <h1 className="text-foreground text-4xl font-light md:text-8xl">
          {title}
        </h1>
        <div className="bg-muted-foreground hidden h-16 w-px md:block"></div>
        <p className="md:pt-8 md:text-xl">{description}</p>
      </div>
    </div>
  );
}
