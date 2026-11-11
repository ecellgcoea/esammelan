import Navbar from "../ui/Navbar";

export default function Hero() {
  return (
    <div className="bg-neutral-950">
      <Navbar />

      <div className="flex h-[calc(100dvh-4rem)] flex-col px-4 sm:px-8">
        {/* Upper div: fills the free space, centers its content */}
        <div className="flex flex-1 items-center justify-center text-center">
        <h1 className="bg-linear-to-r from-[#8b0000] via-[#c4503f] to-[#fbb08a] bg-clip-text text-center text-[10.5dvw] font-black uppercase leading-none tracking-tighter text-transparent font-orbitron">ESAMMELAN'26</h1>
        </div>

        {/* Bottom div: stays at the end of the container */}
        <div className="text-neutral-400 flex items-end justify-between pb-6">
          <p>Radiate The Cascade</p>
          <p>20th December 2026</p>
        </div>
      </div>
    </div>
  );
}
