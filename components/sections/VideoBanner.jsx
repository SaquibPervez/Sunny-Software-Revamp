'use client';

export function VideoBanner() {
  return (
    <section
      aria-label="Sunny Software showreel"
      className="px-4 sm:px-6 lg:px-20 my-10 sm:my-16 md:my-24"
    >
      <div className="max-w-6xl relative w-full aspect-video md:aspect-auto md:h-[550px] overflow-hidden mx-auto rounded-2xl sm:rounded-3xl md:rounded-4xl bg-[#0B0F19] shadow-xl">
        <video
          src="/banner-video.mp4"
          poster="/images/capabilities/custom-software.jpg"
          autoPlay
          muted
          loop
          playsInline
          aria-label="Sunny Software digital engineering motion showcase"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
}
