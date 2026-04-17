export default function BgOrbs() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      <div
        className="orb w-[500px] h-[500px] -top-32 -left-32"
        style={{ background: "#7c3aed", animationDelay: "0s" }}
      />
      <div
        className="orb w-[400px] h-[400px] -bottom-20 -right-20"
        style={{ background: "#db2777", animationDelay: "3s" }}
      />
      <div
        className="orb w-[300px] h-[300px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ background: "#0ea5e9", animationDelay: "1.5s", opacity: 0.06 }}
      />
    </div>
  );
}
