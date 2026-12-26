import SiteImage from "@/components/SiteImage";

const ABOUT_PHOTOS = [
  "Hosting a session at Ghana Digital and Innovation Week.jpg",
  "Interacting with participants of Cursor Hackathon KNUST.jpg",
  "Me at Flat6Labs & Ghana Venture Capital Trust Fund bootcamp supported by World Bank's IFC.jpeg",
  "On the touchline on a Black Stars game for Citi Sports.jpg",
  "Some dance moves wouldn't kill us!.jpg",
] as const;

function photoSrc(filename: string): string {
  return `/images/${encodeURIComponent(filename)}`;
}

function photoCaption(filename: string): string {
  return filename.replace(/\.(jpe?g|png|webp|gif)$/i, "").toLowerCase();
}

export default function AboutPolaroidRow() {
  return (
    <div
      className="about-polaroids relative left-1/2 w-[min(100vw-2rem,56rem)] -translate-x-1/2"
      aria-label="Photos from events, community sessions, and earlier work"
    >
      <div className="flex flex-wrap items-stretch justify-center gap-3 px-1 py-4 sm:flex-nowrap sm:gap-2.5 md:gap-3">
        {ABOUT_PHOTOS.map((filename) => {
          const caption = photoCaption(filename);

          return (
            <figure
              key={filename}
              className="m-0 flex w-[calc(50%-0.4rem)] sm:w-0 sm:min-w-0 sm:flex-1"
            >
              <div className="flex h-full w-full flex-col border border-neutral-200/90 bg-white p-2 pb-2 shadow-[0_10px_40px_-6px_rgba(0,0,0,0.18)] sm:p-2 sm:pb-2 md:p-2.5 md:pb-2.5">
                <div className="relative aspect-[4/5] overflow-hidden bg-neutral-100">
                  <SiteImage
                    src={photoSrc(filename)}
                    alt={caption}
                    fill
                    priority
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-1.5 px-0.5 text-center font-mono text-[0.45rem] leading-tight tracking-tight text-neutral-600 sm:mt-2 sm:text-[0.5rem]">
                  {caption}
                </figcaption>
              </div>
            </figure>
          );
        })}
      </div>
    </div>
  );
}
