/** @format */

export default function MovingBackdrop() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-black">
      <div className="flex w-[200%] animate-marquee">
        <div
          className="w-1/2 h-screen bg-cover bg-repeat-x"
          style={{
            backgroundImage: "url('/optic_backdrop.png')",
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        />
        <div
          className="w-1/2 h-screen bg-cover bg-repeat-x"
          style={{
            backgroundImage: "url('/optic_backdrop.png')",
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        />
      </div>
    </div>
  );
}
