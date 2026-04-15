// A single role-tagged line inside a serialized-context block. Used on slides
// that show what the model literally sees (system / user / tool / assistant
// turns concatenated into one stream).
export function RoleLine({
  role,
  colorClass,
  children,
}: {
  role: string;
  colorClass: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1">
      <div className={`font-mono text-xs ${colorClass}`}>
        &lt;|{role}|&gt;
      </div>
      <div className="pl-4 text-sm leading-relaxed">{children}</div>
    </div>
  );
}
