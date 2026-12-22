type Props = {
  title?: string;
};

const titleFontSize = (title: string) => {
  if (title.length <= 24) return 76;
  if (title.length <= 48) return 60;
  return 46;
};

const OgpComponents = ({ title }: Props) => {
  const isSiteTop = !title || title === "syu-blog";
  const lines = isSiteTop ? ["元ネトゲ廃人の、", "エンジニアブログ"] : [title];

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#DDE7F3",
        display: "flex",
        padding: 48,
        fontFamily: "BIZUDPGothic, sans-serif",
        fontWeight: 700,
        color: "#1C2B45",
      }}
    >
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          background: "#FFFFFF",
          border: "3px solid #35588F",
          borderRadius: "16px 16px 0 0",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            height: 76,
            padding: "0 40px",
            background: "#35588F",
            color: "#FFFFFF",
            fontSize: 32,
          }}
        >
          SYU BLOG
        </div>

        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            padding: "0 56px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              width: "100%",
              fontSize: isSiteTop ? 84 : titleFontSize(title),
              lineHeight: 1.4,
              wordBreak: "break-word",
            }}
          >
            {lines.map((line) => (
              <div key={line} style={{ display: "flex" }}>
                {line}
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            height: 88,
            padding: "0 40px",
            background: "#FFF3C4",
            fontSize: 28,
          }}
        >
          <img
            src="https://github.com/konjikicity.png"
            alt=""
            width="52"
            height="52"
            style={{ marginRight: 16 }}
          />
          @konjikicity
        </div>
      </div>
    </div>
  );
};

export default OgpComponents;
