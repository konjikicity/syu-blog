type Props = {
  title: React.ReactNode;
  description?: string;
};

const PageHeading = ({ title, description }: Props) => {
  return (
    <div className="pt-10 pb-6 sm:pt-14 sm:pb-8">
      <h1 className="text-2xl sm:text-[1.75rem] font-bold leading-snug">{title}</h1>
      {description && <p className="mt-2 text-fg-muted leading-relaxed">{description}</p>}
    </div>
  );
};

export default PageHeading;
