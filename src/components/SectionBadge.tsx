interface SectionBadgeProps {
  text: string;
}

export default function SectionBadge({ text }: SectionBadgeProps) {
  return (
    <div className="inline-block mb-4">
      <span className="text-primary text-sm font-semibold border-b-2 border-primary pb-1">
        {text}
      </span>
    </div>
  );
}
