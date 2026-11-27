import Image from "next/image";

export default function About() {
  return (
    <div className="bg-neutral-950 min-h-screen p-4 ">
      <div className="px-2 py-8">
        <div className="flex flex-col sm:text-center items-center justify-center max-w-4xl mx-auto">
          <h1 className="flex-1 text-5xl sm:text-6xl text-balance font-bold mb-6 sm:mb-6 text-neutral-100 tracking-tight">
            Welcome to <span className="text-red-500 underline font-orbitron">E-sammelan</span>{" "}
          </h1>
          <h1 className="flex-2 text-xl mb-8 text-balance">
            <span className="text-neutral-300 font-semibold">
              Where Ideas Meet Opportunity.{""}
            </span>
            .
            <span className="text-neutral-400">
              Bold ideas, spirited competition, immersive experiences, and
              inspiring voices—all in one unforgettable gathering.
            </span>
          </h1>
        </div>
        <div className="rounded-lg bg-neutral-900 mb-8 text-neutral-300 sm:w-fit px-4 py-2 mx-auto">
          <div className="flex flex-row justify-around items-center gap-6">
            <p className="bg-neutral-800 px-3 py-1 rounded-sm">Complete</p>
            <p>Experience</p>
            <p>Get inspired</p>
          </div>
        </div>
        <div className="flex-row h-full justify-center items-center  flex gap-4 sm:gap-8">
          <div className="w-full max-w-sm sm:max-w-2xl overflow-hidden aspect-video rounded-sm">
            <img
              src="/mainEdited.jpeg"
              alt="Description"
              className="h-auto w-full object-cover "
            />
          </div>
        </div>
      </div>
    </div>
  );
}
