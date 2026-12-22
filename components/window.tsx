type Props = {
  title: React.ReactNode;
  aside?: React.ReactNode;
  as?: "h2" | "p";
  className?: string;
  children: React.ReactNode;
};

const Window = ({ title, aside, as: Title = "h2", className = "", children }: Props) => {
  return (
    <section className={`bg-white border border-brand rounded-t-md ${className}`}>
      <div className="flex items-center justify-between gap-4 bg-brand text-fg-inverse px-4 py-2 rounded-t-[5px]">
        <Title className="text-sm font-bold">{title}</Title>
        {aside && <span className="text-sm shrink-0">{aside}</span>}
      </div>
      {children}
    </section>
  );
};

export default Window;
