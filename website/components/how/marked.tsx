/** Text where words in [square brackets] are highlighted. */
export function Marked({ children }: { children: string }) {
  return children.split(/\[(.+?)\]/).map((part, index) =>
    index % 2 ? (
      <mark key={index} className="mark-words bg-transparent text-inherit">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}
