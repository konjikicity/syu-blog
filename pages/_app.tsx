import { AppProps } from "next/app";
import { BIZ_UDPGothic } from "next/font/google";
import "zenn-content-css";
import "../styles/index.css";
import { useEffect } from "react";

const uiFont = BIZ_UDPGothic({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-ui",
  display: "swap",
  preload: false,
});

export default function MyApp({ Component, pageProps }: AppProps) {
  useEffect(() => {
    import("zenn-embed-elements");
  }, []);

  return (
    <div className={`${uiFont.variable} font-sans`}>
      <Component {...pageProps} />
    </div>
  );
}
