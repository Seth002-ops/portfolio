import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  center = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  center?: boolean;
}) {
  return (
    <Reveal className={center ? "text-center" : ""}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="heading mt-2">{title}</h2>
      {description && (
        <p className={`mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 ${center ? "mx-auto" : ""}`}>
          {description}
        </p>
      )}
    </Reveal>
  );
}
