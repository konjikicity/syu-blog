import DateFormatter from "./date-formatter";
import TagStyle from "./tag-style";

type Props = {
  title: string;
  date: string;
  tags: string[];
};

const PostHeader = ({ title, tags, date }: Props) => {
  return (
    <div className="mb-10">
      <DateFormatter dateString={date} />
      <h1 className="mt-2 text-2xl sm:text-[1.75rem] font-bold leading-normal sm:leading-normal [overflow-wrap:anywhere]">
        {title}
      </h1>
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-4">
          {tags.map((tag) => (
            <TagStyle key={tag} tag={tag} />
          ))}
        </div>
      )}
    </div>
  );
};

export default PostHeader;
