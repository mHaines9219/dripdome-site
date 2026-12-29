import type { TextLink } from "@/lib/projects";

/**
 * Renders `text`, turning the first occurrence of `link.text` into an
 * external link (new tab). Falls back to plain text when there is no match.
 */
export default function LinkedText({
  text,
  link,
}: {
  text: string;
  link?: TextLink;
}) {
  const i = link ? text.indexOf(link.text) : -1;
  if (!link || i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        style={{ color: "inherit", textDecoration: "underline" }}
      >
        {link.text}
      </a>
      {text.slice(i + link.text.length)}
    </>
  );
}
