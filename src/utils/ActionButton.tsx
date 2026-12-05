import React from "react";
import type { SectionId } from "@/types/type";
import { Link } from "react-scroll";

type Props = {
  children: React.ReactNode;
  to?: SectionId;
  variant: "link" | "button";
  className?: string;
};

const ActionButton = ({ children, to, variant, className }: Props) => {
  const baseStyle = "animate rounded-md px-10 py-2 cursor-pointer";
  const linkStyle =
    className ||
    `${baseStyle} text-black bg-member-primary hover:bg-member-secondary hover:text-amber-50`;

  const buttonStyle =
    className ||
    `${baseStyle} bg-primary border-3 text-black hover:bg-secondary hover:text-amber-50`;

  return variant === "link" && to ? (
    <Link to={to} className={linkStyle}>
      {children}
    </Link>
  ) : (
    <button className={buttonStyle}>{children}</button>
  );
};

export default ActionButton;
