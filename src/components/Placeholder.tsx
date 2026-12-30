/** Stand-in art for a photo or video that isn't in yet: one big cropped flower on colour. Server-safe; shared by the thumbnail, the wheel and the viewer. */
export default function Placeholder({ i, label }: { i: number; label?: string }) {
  return (
    <span className={`ph-tile t${i % 5}`}>
      <i className="fl" aria-hidden />
      <span className="ph-label">{label ? `${label} · coming soon` : "coming soon"}</span>
    </span>
  );
}
