import React from "react";
import Image1 from "../public/jalak-bali.webp";
import { Dictionary } from "@/lib/i18n";

interface Props {
  text: React.ReactNode;
  lang: string;
}

const Header = ({ text, lang }: Props) => {
  return (
    <div
      className="w-screen h-56 relative bg-no-repeat bg-cover bg-center"
      style={{ backgroundImage: `url(/desa-2.webp)` }}
    >
      <div className="overlay absolute inset-0 bg-black/50 z-0" />
      <h1 className="absolute leading-tight z-10 mt-5 text-center px-0 md:px-12 md:text-start text-heading1 text-background top-1/2 -translate-y-1/2 left-1/2 md:left-0 -translate-x-1/2 md:translate-x-0">
        {lang}
      </h1>
    </div>
  );
};
export default Header;
