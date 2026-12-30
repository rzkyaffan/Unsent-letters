// Awan tipis yang berjalan pelan di belakang semua konten
// [posisi atas %, lebar px, durasi detik, jeda awal detik, opacity]
const clouds = [[8, 340, 90, -20, 0.22], [24, 240, 120, -85, 0.16], [47, 420, 140, -50, 0.14], [68, 280, 105, -5, 0.18], [84, 380, 130, -100, 0.15]];
const puff = (at, size) => `radial-gradient(${size} at ${at},#fff 0%,rgba(255,255,255,.7) 40%,transparent 70%)`;
const shape = [puff("30% 62%", "26% 38%"), puff("48% 45%", "24% 46%"), puff("66% 58%", "28% 40%"), puff("50% 70%", "50% 28%")].join(",");

export default function Clouds() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {clouds.map(([top, width, time, delay, opacity]) => (
        <div key={top} className="cloud absolute left-0" style={{ top: `${top}%`, width, height: width * 0.45, opacity, background: shape, animationDuration: `${time}s`, animationDelay: `${delay}s` }} />
      ))}
    </div>
  );
}
