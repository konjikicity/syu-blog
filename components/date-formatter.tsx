import moment from "moment";

type Props = {
  dateString: string;
};

const DateFormatter = ({ dateString }: Props) => {
  return (
    <time dateTime={dateString} className="text-sm text-fg-muted tabular-nums whitespace-nowrap">
      {moment(dateString).format("YYYY.MM.DD")}
    </time>
  );
};

export default DateFormatter;
