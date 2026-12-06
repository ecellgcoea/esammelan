import Image from "next/image";
import { BlurText } from "../ui/BlurText";

export default function Speaker() {
  return (
    <section
      id="speakers"
      aria-labelledby="speaker-title"
      className="sm:m-20  rounded-xl relative isolate min-h-[64svh] overflow-hidden bg-black px-4 py-10 text-neutral-100 sm:px-8 sm:py-14"
    >
      <video
        aria-hidden="true"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        className="pointer-events-none absolute inset-0 z-0 size-full object-cover opacity-85 motion-reduce:hidden"
      >
        <source src="/bg/speaker.webm" type="video/webm" />
      </video>
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 bg-linear-to-r from-neutral-950/65 via-neutral-950/40 to-neutral-950/30"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-8 md:grid-cols-[1.05fr_0.95fr] md:gap-10">
        <div className="max-w-2xl text-left">
          <h2
            id="speaker-title"
            className="text-4xl leading-[0.95] font-bold tracking-tight sm:text-5xl md:text-6xl"
          >
            <BlurText text="A Voice Worth" as="span" className="text-neutral-100" />
            <BlurText
              text="Waiting For"
              as="span"
              className="mt-1 bg-linear-to-r from-[#8b0000] via-[#c4503f] to-[#fbb08a] bg-clip-text text-transparent"
            />
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-neutral-200 sm:text-base">
            A special guest is coming to the E-Sammelan&apos;26 stage. Their
            name stays under wraps until the reveal.
          </p>
        </div>
        <div className="relative mx-auto aspect-[4/3] w-full max-w-[27rem] md:aspect-square md:max-w-none">
          <Image
            src="/person.png"
            alt="Silhouette of a mystery speaker with a question mark"
            fill
            sizes="(max-width: 768px) 90vw, 40vw"
            className="object-contain"
            loading="eager"
          />
        </div>
      </div>
    </section>
  );
}
