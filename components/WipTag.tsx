export default function WipTag({ label }: { label: string }) {
  return <span className="wip mono shrink-0"><span className="wip-dot" aria-hidden />{label}</span>;
}
