/** @format */
"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function MovingBackdrop() {

  const router = useRouter();

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const query = formData.get("q") as string;

    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-black">
      <div className="absolute inset-0 overflow-hidden">
        <div className="flex w-[200%] h-screen animate-marquee">
          <div className="relative w-1/2 h-screen shrink-0">
            <Image
              src="/optic_backdrop.png"
              alt="wallpaper"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="relative w-1/2 h-screen shrink-0">
            <Image
              src="/optic_backdrop.png"
              alt="wallpaper"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>

      <div className="relative z-10 flex h-full flex-col text-white">
        <div className="flex justify-center mt-2 bg-black border border-white/20 rounded-full w-max mx-auto px-6 py-2">
          <h1 className="text-2xl font-black text-white italic">OPTIC</h1>
        </div>

        <div className="flex flex-1 items-center justify-center px-4">
          <form onSubmit={handleSearch} className="w-full max-w-2xl">
            <input
              type="text"
              name="q"
              placeholder="Search Everything Solana"
              className="w-full px-6 py-2 text-lg rounded-full bg-white border border-white/20 text-black placeholder-black focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
            />
          </form>
        </div>
      </div>
    </div>
  );
}
