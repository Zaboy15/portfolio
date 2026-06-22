interface SkillBadgeProps {
  name: string;
}

export default function SkillBadge({ name }: SkillBadgeProps) {
  return (
    <span className="px-3 py-1.5 text-sm rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 whitespace-nowrap">
      {name}
    </span>
  );
}
