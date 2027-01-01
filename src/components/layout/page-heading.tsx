export function PageHeading({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="border-b border-line px-4 py-4 sm:px-5">
      <h1 className="text-lg font-semibold tracking-tight">{title}</h1>
      {description ? (
        <p className="mt-1 text-sm leading-6 text-muted">{description}</p>
      ) : null}
    </div>
  );
}
