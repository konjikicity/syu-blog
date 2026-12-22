import TagStyle from "./tag-style";
import Window from "./window";

type Props = {
  tags: string[];
};

const TagFilter = ({ tags }: Props) => {
  if (tags.length === 0) return null;

  return (
    <Window title="カテゴリ" className="mt-6">
      <div className="flex flex-wrap gap-2 p-4">
        {tags.map((tag) => (
          <TagStyle key={tag} tag={tag} />
        ))}
      </div>
    </Window>
  );
};

export default TagFilter;
