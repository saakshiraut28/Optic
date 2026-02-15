/** @format */

export default function MovingBackdrop() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-black">
      <div className="fixed inset-0 -z-10 overflow-hidden bg-black">
        <div className="flex w-[200%] animate-marquee">
          <img
            src="/optic_backdrop.png"
            alt="wallpaper"
            className="w-1/2 object-cover shrink-0"
          />

          <img
            src="/optic_backdrop.png"
            alt="wallpaper"
            className="w-1/2 object-cover shrink-0"
          />
        </div>
      </div>
    </div>
  );
}
