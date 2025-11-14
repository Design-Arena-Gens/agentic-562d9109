import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-amber-100 via-slate-50 to-zinc-200 font-sans">
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-12 px-6 py-16 sm:px-12 sm:py-24">
        <section className="grid gap-10 rounded-3xl bg-white/90 p-10 shadow-xl ring-1 ring-black/5 backdrop-blur md:grid-cols-[1.1fr,0.9fr] md:items-center md:gap-12 lg:gap-16">
          <div className="flex flex-col gap-6">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-amber-100 px-5 py-1 text-sm font-medium text-amber-900">
              Portrait du roi de la savane
            </span>
            <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl">
              Découvrez la majesté d&apos;un lion.
            </h1>
            <p className="text-lg leading-8 text-zinc-600 sm:text-xl">
              Immortisé au cœur de la savane africaine, ce lion incarne la
              puissance tranquille et l&apos;élégance sauvage. Sa crinière
              flamboyante se marie aux teintes dorées du soleil couchant pour
              offrir un moment d&apos;émerveillement.
            </p>
            <div className="flex flex-wrap gap-3 text-sm text-zinc-500">
              <span className="rounded-full bg-zinc-100 px-4 py-2">
                Photographie haute résolution
              </span>
              <span className="rounded-full bg-zinc-100 px-4 py-2">
                Source : Unsplash · Réutilisation libre
              </span>
            </div>
          </div>
          <figure className="group relative aspect-[4/5] overflow-hidden rounded-3xl">
            <div className="absolute inset-0 bg-gradient-to-tr from-black/10 via-transparent to-black/30 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <Image
              src="/lion.jpg"
              alt="Photographie d'un lion majestueux regardant vers l'horizon."
              fill
              priority
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <figcaption className="absolute bottom-4 left-4 rounded-full bg-black/60 px-4 py-1 text-xs uppercase tracking-[0.2em] text-zinc-100">
              Savane africaine
            </figcaption>
          </figure>
        </section>
        <footer className="text-center text-sm text-zinc-500">
          Image mise en lumière pour vous. Capture originale par{" "}
          <a
            href="https://unsplash.com/photos/close-up-photo-of-lion-824e631920d7"
            target="_blank"
            rel="noreferrer"
            className="font-medium text-amber-700 underline-offset-4 transition-colors hover:text-amber-500 hover:underline"
          >
            Sacha Styles
          </a>{" "}
          · Téléchargez librement sur Unsplash.
        </footer>
      </main>
    </div>
  );
}
