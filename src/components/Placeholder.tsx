/** Stand-in art for a photo or video that isn't in yet. Server-safe; the thumbnail and the gallery ring share it. */
export default function Placeholder({ i, label }: { i: number; label: string }) {
  return (
    <span className={`ph-tile t${i % 4}`}>
      <i className="fl" aria-hidden />
      <span className="ph-label">{label} · coming soon</span>
    </span>
  );
}
