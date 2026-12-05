import Image from "next/image";

export default function Hero() {
  return (
    <section id="top" className="py-24 text-center scroll-mt-20">
      <Image
        src="/Dp.jpg"
        alt="Dhairya Arya"
        width={128}
        height={128}
        priority
        className="mx-auto mb-6 rounded-full border border-ink/10 object-cover"
      />
      <h1 className="text-5xl md:text-6xl font-bold text-ink mb-6">Dhairya Arya</h1>
      <p className="text-xl text-blue-600 dark:text-blue-300 mb-4">Full-Stack Developer</p>
      <p className="text-lg text-ink/50 max-w-2xl mx-auto">
        I build scalable web applications with React, Node.js, PHP, and MongoDB —
        with production support experience keeping enterprise systems reliable
        along the way.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <a
          href="#featured"
          className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 transition-colors"
        >
          See my work
        </a>
        <a
          href="#contact"
          className="rounded-xl border border-ink/20 px-6 py-3 font-semibold text-ink hover:border-blue-600 dark:hover:border-blue-500 transition-colors"
        >
          Get in touch
        </a>
      </div>
    </section>
  );
}
