import { memo } from "react";

interface SectionHeadingProps {
  id: string;
  level: 1 | 2;
  children: string;
}

export const SectionHeading = memo(function SectionHeading({
  id,
  level,
  children,
}: SectionHeadingProps) {
  const Heading = level === 1 ? "h1" : "h2";

  return <Heading id={id}>{children}</Heading>;
});
